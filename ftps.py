"""Implicit FTPS file storage emulating the SD card of a Bambu printer."""

import os
import pathlib
import posixpath
import re
import secrets
import socket
import socketserver
import ssl
import threading
import time

ACCOUNT = ("bblp", "12345678")
FOLDERS = ("cache", "image", "logger", "timelapse")
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
RESERVED = re.compile(r"(CON|PRN|AUX|NUL|COM\d|LPT\d)(\..*)?", re.I)


class SDCard:
    """Bounded file storage below <data>/sdcard, shared by all virtual printers."""

    MAX_FILE = 512 * 1024 * 1024
    MAX_TOTAL = 2 * 1024 * 1024 * 1024
    MAX_FILES = 200

    def __init__(self, data_dir):
        self.root = pathlib.Path(data_dir).resolve() / "sdcard"
        for name in FOLDERS:
            (self.root / name).mkdir(parents=True, exist_ok=True)
        for partial in self.root.rglob("*.part"):
            partial.unlink(missing_ok=True)  # Left behind by an interrupted run.

    def virtual(self, name, cwd="/"):
        """Normalize a client path; reject anything that could leave the card."""
        parts = []
        for part in posixpath.join(cwd, name).split("/"):
            if part in ("", "."):
                continue
            if (
                part == ".."
                or len(part) > 200
                or any(ord(c) < 32 or c in '\\:*?"<>|' for c in part)
                or part.endswith((".", " ", ".part"))
                or RESERVED.fullmatch(part)
            ):
                raise ValueError("Invalid path")
            parts.append(part)
        return "/" + "/".join(parts)

    def path(self, name, cwd="/"):
        file = (self.root / self.virtual(name, cwd).lstrip("/")).resolve()
        if not file.is_relative_to(self.root):
            raise ValueError("Invalid path")
        return file

    def is_file(self, name):
        try:
            return self.path(name).is_file()
        except (OSError, ValueError):
            return False

    def files(self):
        return [
            f for f in self.root.rglob("*") if f.is_file() and f.suffix != ".part"
        ]

    def status(self):
        sizes = []
        for file in self.files():
            try:
                sizes.append(file.stat().st_size)
            except OSError:
                pass
        return {"files": len(sizes), "bytes": sum(sizes)}

    def allowance(self, target):
        """Bytes a new upload to target may occupy."""
        used, count = 0, 0
        for file in self.files():
            if file != target:
                used += file.stat().st_size
                count += 1
        if count >= self.MAX_FILES:
            return -1
        return min(self.MAX_FILE, self.MAX_TOTAL - used)


class FTPSServer(socketserver.ThreadingTCPServer):
    # POSIX needs this to restart while old connections are in TIME_WAIT.
    # On Windows it would allow two listeners on the same port.
    allow_reuse_address = os.name != "nt"
    daemon_threads = False

    def __init__(self, card, logs, bind, port, context):
        self.card, self.logs, self.context = card, logs, context
        self.slots = threading.BoundedSemaphore(8)
        self.lock = threading.Lock()
        self.sockets = set()
        self.stopped = False
        super().__init__((bind, port), FTPSHandler)

    def track(self, sock):
        with self.lock:
            if self.stopped:
                sock.close()
                raise OSError("Service stopped")
            self.sockets.add(sock)

    def forget(self, sock):
        with self.lock:
            self.sockets.discard(sock)

    def server_close(self):
        with self.lock:
            self.stopped = True
            sockets = tuple(self.sockets)
        for sock in sockets:
            for stop in (lambda: sock.shutdown(socket.SHUT_RDWR), sock.close):
                try:
                    stop()
                except OSError:
                    pass
        super().server_close()


class FTPSHandler(socketserver.BaseRequestHandler):
    PUBLIC = ("USER", "PASS", "QUIT", "FEAT", "SYST", "PBSZ", "PROT", "NOOP")

    def handle(self):
        if not self.server.slots.acquire(blocking=False):
            return
        self.listener = None
        try:
            self.request.settimeout(10)
            with self.server.context.wrap_socket(
                self.request, server_side=True
            ) as self.stream:
                self.server.track(self.stream)
                try:
                    self.stream.settimeout(60)
                    self.session()
                finally:
                    self.server.forget(self.stream)
        except (OSError, EOFError, UnicodeError) as exc:
            self.log("closed", {"error": type(exc).__name__})
        finally:
            self.close_listener()
            self.server.slots.release()

    def log(self, event, details, level="info"):
        if self.server.logs:
            self.server.logs.record(
                "ftps",
                event,
                {"peer": self.client_address[0], **details},
                level=level,
            )

    def reply(self, text):
        self.stream.sendall((text + "\r\n").encode())

    def session(self):
        self.card = self.server.card
        self.cwd, self.user, self.authorized = "/", "", False
        self.protected, attempts = False, 0
        self.reply("220 BambuLab Virtual Printer FTPS")
        with self.stream.makefile("rb") as lines:
            while True:
                line = lines.readline(4096)
                if not line.endswith(b"\n"):
                    return
                command, _, argument = line.decode().rstrip("\r\n").partition(" ")
                command = command.upper()
                if command == "QUIT":
                    self.reply("221 Goodbye")
                    return
                if command == "USER":
                    self.user, self.authorized = argument, False
                    self.reply("331 Password required")
                elif command == "PASS":
                    self.authorized = (self.user, argument) == ACCOUNT
                    if self.authorized:
                        self.log("login", {"user": self.user})
                        self.reply("230 Logged in")
                        continue
                    attempts += 1
                    self.log("login-failed", {"user": self.user}, "warning")
                    self.reply("530 Login incorrect")
                    if attempts >= 3:
                        return
                elif not self.authorized and command not in self.PUBLIC:
                    self.reply("530 Please log in")
                else:
                    self.dispatch(command, argument)

    def dispatch(self, command, argument):
        try:
            if command == "SYST":
                self.reply("215 UNIX Type: L8")
            elif command == "FEAT":
                self.reply(
                    "211-Features:\r\n PBSZ\r\n PROT\r\n EPSV\r\n SIZE\r\n"
                    " MDTM\r\n UTF8\r\n211 End"
                )
            elif command in ("PBSZ", "NOOP", "OPTS", "TYPE"):
                self.reply("200 OK")
            elif command == "PROT":
                if argument.upper() not in ("P", "C"):
                    self.reply("504 Unsupported protection level")
                    return
                self.protected = argument.upper() == "P"
                self.reply("200 OK")
            elif command == "PWD":
                self.reply(f'257 "{self.cwd}" is the current directory')
            elif command in ("CWD", "CDUP"):
                target = (
                    posixpath.dirname(self.cwd)
                    if command == "CDUP" or argument == ".."
                    else self.card.virtual(argument, self.cwd)
                )
                if not self.card.path(target).is_dir():
                    raise FileNotFoundError
                self.cwd = target
                self.reply("250 Directory changed")
            elif command in ("SIZE", "MDTM"):
                file = self.card.path(argument, self.cwd)
                if not file.is_file():
                    raise FileNotFoundError
                info = file.stat()
                value = (
                    info.st_size
                    if command == "SIZE"
                    else time.strftime("%Y%m%d%H%M%S", time.gmtime(info.st_mtime))
                )
                self.reply(f"213 {value}")
            elif command in ("PASV", "EPSV"):
                self.passive(command)
            elif command in ("LIST", "NLST"):
                self.list(argument, command == "NLST")
            elif command == "STOR":
                self.store(argument)
            elif command == "RETR":
                self.retrieve(argument)
            elif command == "DELE":
                file = self.card.path(argument, self.cwd)
                if not file.is_file():
                    raise FileNotFoundError
                file.unlink()
                self.log("deleted", {"file": self.card.virtual(argument, self.cwd)})
                self.reply("250 Deleted")
            elif command == "MKD":
                target = self.card.path(argument, self.cwd)
                if len(target.relative_to(self.card.root).parts) > 4:
                    raise ValueError("Invalid path")
                target.mkdir()
                self.reply(f'257 "{self.card.virtual(argument, self.cwd)}" created')
            elif command == "RMD":
                target = self.card.path(argument, self.cwd)
                if target == self.card.root:
                    raise ValueError("Invalid path")
                target.rmdir()
                self.reply("250 Removed")
            else:
                self.reply("502 Command not implemented")
        except ValueError:
            self.close_listener()
            self.reply("553 Invalid path")
        except FileNotFoundError:
            self.close_listener()
            self.reply("550 Not found")
        except (FileExistsError, IsADirectoryError, NotADirectoryError):
            self.close_listener()
            self.reply("550 Path conflict")

    def passive(self, command):
        self.close_listener()
        host = self.stream.getsockname()[0]
        self.listener = socket.socket()
        self.listener.bind((host, 0))
        self.listener.listen(1)
        self.listener.settimeout(10)
        self.server.track(self.listener)
        port = self.listener.getsockname()[1]
        if command == "EPSV":
            self.reply(f"229 Entering Extended Passive Mode (|||{port}|)")
        else:
            address = ",".join([*host.split("."), str(port >> 8), str(port & 255)])
            self.reply(f"227 Entering Passive Mode ({address})")

    def close_listener(self):
        if self.listener:
            self.server.forget(self.listener)
            self.listener.close()
            self.listener = None

    def transfer(self, action):
        """Accept the data connection, run action(connection) and report it."""
        if not self.listener:
            self.reply("425 Use PASV first")
            return False
        try:
            connection, peer = self.listener.accept()
        except OSError:
            self.reply("425 No data connection")
            return False
        finally:
            self.close_listener()
        try:
            if peer[0] != self.client_address[0]:
                self.reply("425 Data connection from another host")
                return False
            connection.settimeout(30)
            # Clients start the data TLS handshake only after this reply.
            self.reply("150 Opening data connection")
            if self.protected:
                connection = self.server.context.wrap_socket(
                    connection, server_side=True
                )
            self.server.track(connection)
            try:
                action(connection)
                if self.protected:
                    try:
                        connection.unwrap().close()
                    except (OSError, ValueError):
                        pass  # The client may close without close_notify.
            finally:
                self.server.forget(connection)
        except OSError as exc:
            self.log("transfer-failed", {"error": type(exc).__name__}, "warning")
            self.reply("426 Transfer aborted")
            return False
        finally:
            connection.close()
        return True

    def list(self, argument, names_only):
        options = [a for a in argument.split(" ") if not a.startswith("-")]
        target = self.card.path(" ".join(options), self.cwd)
        if not target.exists():
            raise FileNotFoundError
        rows = []
        for entry in sorted(target.iterdir()) if target.is_dir() else [target]:
            if entry.suffix == ".part":
                continue
            if names_only:
                rows.append(entry.name)
                continue
            info = entry.stat()
            when = time.localtime(info.st_mtime)
            kind = "drwxr-xr-x" if entry.is_dir() else "-rw-r--r--"
            rows.append(
                f"{kind} 1 bblp bblp {info.st_size:>12} {MONTHS[when.tm_mon - 1]} "
                f"{when.tm_mday:02} {when.tm_hour:02}:{when.tm_min:02} {entry.name}"
            )
        data = "".join(row + "\r\n" for row in rows).encode()
        if self.transfer(lambda connection: connection.sendall(data)):
            self.reply("226 Listing sent")

    def store(self, argument):
        target = self.card.path(argument, self.cwd)
        name = self.card.virtual(argument, self.cwd)
        if target == self.card.root or target.is_dir():
            raise IsADirectoryError
        if not target.parent.is_dir():
            raise FileNotFoundError
        allowed = self.card.allowance(target)
        if allowed < 0:
            self.close_listener()
            self.reply("552 Too many files")
            return
        partial = target.with_name(f".{secrets.token_hex(8)}.part")
        started, size = time.monotonic(), 0

        def receive(connection):
            nonlocal size
            with partial.open("wb") as file:
                while block := connection.recv(65536):
                    size += len(block)
                    # Keep draining so the client can read the 552 reply
                    # instead of seeing a connection reset.
                    if size <= allowed:
                        file.write(block)

        try:
            if not self.transfer(receive):
                return
            if size > allowed:
                self.log("storage-full", {"file": name}, "warning")
                self.reply("552 Storage limit exceeded")
            else:
                partial.replace(target)
                self.log(
                    "uploaded",
                    {
                        "file": name,
                        "bytes": size,
                        "seconds": round(time.monotonic() - started, 2),
                    },
                )
                self.reply("226 Transfer complete")
        finally:
            partial.unlink(missing_ok=True)

    def retrieve(self, argument):
        file = self.card.path(argument, self.cwd)
        if not file.is_file():
            raise FileNotFoundError

        def send(connection):
            with file.open("rb") as source:
                while block := source.read(65536):
                    connection.sendall(block)

        if self.transfer(send):
            self.log("downloaded", {"file": self.card.virtual(argument, self.cwd)})
            self.reply("226 Transfer complete")


def start_server(card, logs, bind, port, cert, key):
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.minimum_version = ssl.TLSVersion.TLSv1_2
    # TLS 1.3 sends session tickets after the handshake. Upload clients such as
    # bambulabs_api close without reading them, which can reset the connection
    # and truncate the file.
    context.maximum_version = ssl.TLSVersion.TLSv1_2
    context.load_cert_chain(cert, key)
    server = FTPSServer(card, logs, bind, port, context)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server
