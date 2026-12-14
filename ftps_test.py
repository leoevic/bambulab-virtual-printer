"""FTPS storage and print-start tests with a client like bambulabs_api."""

import ftplib
import io
import pathlib
import ssl
import tempfile
import unittest
from unittest.mock import patch

import ftps
import lab
import mqtt


class ImplicitFTPTLS(ftplib.FTP_TLS):
    """Same socket handling as bambulabs_api: implicit TLS and session reuse."""

    def __init__(self):
        context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
        context.check_hostname = False
        context.verify_mode = ssl.CERT_NONE
        self._sock = None
        super().__init__(context=context, timeout=10)

    @property
    def sock(self):
        return self._sock

    @sock.setter
    def sock(self, value):
        if value is not None and not isinstance(value, ssl.SSLSocket):
            value = self.context.wrap_socket(value)
        self._sock = value

    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(
                conn, server_hostname=self.host, session=self.sock.session
            )
        return conn, size

    def upload_without_unwrap(self, name, data):
        """bambulabs_api closes the data channel without a TLS shutdown."""
        self.voidcmd("TYPE I")
        with self.transfercmd("STOR " + name) as connection:
            connection.sendall(data)
        return self.voidresp()


class FTPSTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        data = pathlib.Path(cls.temp.name)
        cls.lab = lab.Lab(data)
        cls.server = ftps.start_server(
            cls.lab.sdcard,
            cls.lab.logs,
            "127.0.0.1",
            0,
            *mqtt.certificate(data),
        )
        cls.port = cls.server.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.temp.cleanup()

    def client(self, password="12345678"):
        client = ImplicitFTPTLS()
        self.addCleanup(client.close)
        client.connect("127.0.0.1", self.port)
        client.login("bblp", password)
        client.prot_p()
        return client

    def test_wrong_access_code(self):
        with self.assertRaisesRegex(ftplib.error_perm, "^530"):
            self.client("wrong")

    def test_requires_login(self):
        client = ImplicitFTPTLS()
        self.addCleanup(client.close)
        client.connect("127.0.0.1", self.port)
        with self.assertRaisesRegex(ftplib.error_perm, "^530"):
            client.sendcmd("PWD")

    def test_round_trip(self):
        client = self.client()
        data = bytes(range(256)) * 4096
        client.upload_without_unwrap("round trip.gcode", data)
        self.assertEqual(client.size("round trip.gcode"), len(data))
        lines = []
        client.retrlines("LIST ", lines.append)
        self.assertTrue(any(line.endswith("round trip.gcode") for line in lines))
        received = io.BytesIO()
        client.retrbinary("RETR round trip.gcode", received.write)
        self.assertEqual(received.getvalue(), data)
        client.storbinary("STOR cache/second.gcode", io.BytesIO(b"G28\n"))
        self.assertIn("second.gcode", client.nlst("cache"))
        client.delete("round trip.gcode")
        client.delete("cache/second.gcode")
        with self.assertRaisesRegex(ftplib.error_perm, "^550"):
            client.size("round trip.gcode")

    def test_path_traversal(self):
        client = self.client()
        for name in ("../escape", "cache/../../escape", "a\\..\\escape", "C:escape"):
            with self.assertRaisesRegex(ftplib.error_perm, "^553"):
                client.storbinary("STOR " + name, io.BytesIO(b"x"))
        self.assertFalse((self.lab.data_dir / "escape").exists())
        client.voidcmd("NOOP")

    def test_size_limit(self):
        client = self.client()
        with patch.object(ftps.SDCard, "MAX_FILE", 1024):
            with self.assertRaisesRegex(ftplib.all_errors, "552"):
                client.storbinary("STOR big.gcode", io.BytesIO(b"x" * 2048))
        self.assertFalse(self.lab.sdcard.is_file("big.gcode"))
        self.assertEqual(list(self.lab.sdcard.root.rglob("*.part")), [])

    def test_start_print(self):
        self.client().storbinary("STOR part.gcode.3mf", io.BytesIO(b"demo"))
        printer = self.lab.printers["XTSIMP1S"]
        printer.p = printer.initial()

        def start(command, **fields):
            reply = printer.command({"print": {"command": command, **fields}})
            return reply["print"]

        missing = start("project_file", url="ftp:///absent.3mf")
        self.assertEqual((missing["result"], missing["err_code"]), ("fail", 9001))
        self.assertEqual(printer.p["gcode_state"], "IDLE")

        reply = start(
            "project_file",
            url="ftp:///part.gcode.3mf",
            param="Metadata/plate_1.gcode",
        )
        self.assertEqual(reply["result"], "success")
        self.assertEqual(printer.p["gcode_state"], "PREPARE")
        self.assertEqual(printer.p["subtask_name"], "part")
        self.assertEqual(start("project_file", file="part.gcode.3mf")["result"], "fail")
        printer.tick(3)
        self.assertEqual(printer.p["gcode_file_prepare_percent"], 50)
        printer.tick(3)
        self.assertEqual(printer.p["gcode_state"], "RUNNING")
        printer.tick(12)
        self.assertGreater(printer.p["mc_percent"], 0)

        start("stop")
        self.assertEqual(
            start("gcode_file", param="/sdcard/part.gcode.3mf")["result"], "success"
        )


if __name__ == "__main__":
    unittest.main()
