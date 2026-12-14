# BambuLab Virtual Printer

[简体中文](README.md) | [English](README.en.md) | Deutsch

Ein lokaler MQTT-Simulator für Bambu-Drucker und AMS mit webbasierten Konfigurationen, virtueller Steuerung, Fehlerinjektion und Kommunikationsüberwachung. Verwendbar mit [xTouch-CN](https://github.com/tbc0309/xTouch-CN) oder anderen Clients, ganz ohne physischen Drucker, Bambu-Konto oder externen MQTT-Broker.

Im Kopfbereich lässt sich zwischen Deutsch, 简体中文 und English wechseln; Deutsch ist voreingestellt und die Auswahl bleibt nach dem Neuladen erhalten. Erfolgsmeldungen werden 10 Sekunden angezeigt, Fehlermeldungen 20 Sekunden. Solange die Maus darauf liegt oder sie den Fokus haben, pausiert der Countdown; Meldungen lassen sich auch manuell schließen. Dienst- und Verbindungsstatus bleiben sichtbar.

![Übersicht: Dienste und virtuelle Drucker](docs/images/overview.en.png)

## Inhalt

- [Schnellstart](#schnellstart)
- [xTouch-CN verbinden](#xtouch-cn-verbinden)
- [Kamera- und Videotests](#kamera--und-videotests)
- [Konfigurationen anlegen](#konfigurationen-anlegen-und-kommunikation-prüfen)
- [Funktionen und Tests](#funktionen-und-tests)
- [Protokolle und Diagnose](#protokolle-und-diagnose)
- [Fehlerbehebung](#fehlerbehebung-und-einschränkungen)
- [Entwicklung und Lizenz](#entwicklung-und-lizenz)

## Schnellstart

Benötigt Python 3.10+. Unter Windows `start.cmd` ausführen. Unter Linux:

```sh
sh start.sh
```

Die Startskripte prüfen Python 3.10+, TLS, die mitgelieferten Ressourcen und cryptography. Eine virtuelle Umgebung wird nur angelegt und Abhängigkeiten werden nur installiert, wenn sie fehlen oder inkompatibel sind; eine fertige Umgebung startet auch offline. Bei Installationsfehlern erscheint ein Hinweis zur Netzwerk-/pip-Behebung. `python bootstrap.py` führt dieselben Prüfungen in einer vorhandenen Umgebung aus. Danach die [Verwaltungsseite](http://127.0.0.1:8894/) öffnen; ein Passwort ist nicht nötig. Die Startskripte lauschen auf allen Netzwerkschnittstellen. Nur in einem vertrauenswürdigen LAN verwenden und den Dienst nicht öffentlich erreichbar machen.

Manueller Start:

```sh
python -m pip install -r requirements.txt
python bootstrap.py
# LAN-Clients zulassen und Ports sowie Datenverzeichnis überschreiben
python bootstrap.py --bind 0.0.0.0 --http-port 8894 --mqtt-port 8883 --data-dir ./data
```

| Einstellung                          | Standardwert                                                                        |
| ------------------------------------ | ----------------------------------------------------------------------------------- |
| Webverwaltung                        | HTTP 8894                                                                           |
| Druckerverbindung                    | TLS MQTT 8883                                                                       |
| Bind-Adresse beim direkten Aufruf    | 127.0.0.1, nur lokal                                                                |
| Lokale Daten                         | `data/`: Konfigurationen, TLS-Zertifikat und privater Schlüssel; von Git ignoriert |

Computer und Steuerdisplay müssen sich im LAN erreichen können. Die TCP-Ports in der Firewall freigeben. Gespeicherte Konfigurationen bleiben nach einem Neustart erhalten.

## xTouch-CN verbinden

### LAN-Gerät hinzufügen

In der Webverwaltung von xTouch-CN ein LAN-Gerät hinzufügen: LAN-IP des Computers, Zugangscode `12345678` und die virtuelle Seriennummer `XTSIM…`, die auf der Simulatorseite angezeigt wird. Standardmäßig wird TLS MQTT auf Port 8883 verwendet.

## Datei-Upload und Druckstart (FTPS)

Wie ein echter Drucker nimmt der Simulator Dateien per **implizitem FTPS auf Port 990** an (Benutzer `bblp`, Zugangscode `12345678`, passiver Modus). Der Dienst startet standardmäßig; `--ftp-port` ändert den Port, `--ftp-port 0` schaltet ihn ab. Die Dateien liegen unter `data/sdcard/` und werden von allen virtuellen Druckern gemeinsam genutzt, weil FTP keine Seriennummer kennt. Grenzen: 512 MiB je Datei, 2 GiB insgesamt, 200 Dateien.

```python
import bambulabs_api as bl

printer = bl.Printer("IP-DES-SIMULATORS", "12345678", "XTSIMP1S")
printer.connect()
# warten, bis printer.mqtt_client_ready() wahr ist
with open("teil.gcode.3mf", "rb") as datei:
    printer.upload_file(datei, "teil.gcode.3mf")
printer.start_print("teil.gcode.3mf", 1)
```

Die MQTT-Befehle `project_file` und `gcode_file` starten einen simulierten Druck: etwa 6 Sekunden `PREPARE`, danach `RUNNING`. Fehlt die Datei oder läuft bereits ein Druck, wird der Befehl mit `9001` abgelehnt. Der Dateiinhalt wird nicht ausgewertet: Temperaturen, Schichtzahl und Dauer stammen nicht aus der Datei.

Unter Linux erfordert Port 990 meist zusätzliche Berechtigungen (z. B. `sudo sysctl net.ipv4.ip_unprivileged_port_start=990`).

### Aus Docker-Containern verbinden

Läuft die Client-App in Docker und der Simulator auf dem Host, `host.docker.internal` oder die IPv4-LAN-IP des Hosts verwenden (unter Linux in Compose zusätzlich `extra_hosts: ["host.docker.internal:host-gateway"]`). Den Simulator dafür mit `--bind 0.0.0.0` starten.

`OSError: [Errno 101] Network is unreachable` kann hier irreführen: `host.docker.internal` hat neben der IPv4- auch eine IPv6-Adresse, die im Container oft nicht erreichbar ist. Schlägt die IPv4-Verbindung ebenfalls fehl (z. B. „Connection refused“, weil der Dienst nicht läuft), meldet Python nur den IPv6-Fehler. Also zuerst prüfen, ob der Dienst läuft und die Firewall TCP 990 und 8883 freigibt.

## Kamera- und Videotests

Kamerastreams und Druckvorschaubilder sind getrennte Funktionen. Der Simulator bietet weder den Auftragsverlauf der Bambu Cloud noch das offizielle Thumbnail-CDN; Vorschaubilder von Cloud-Aufträgen setzen einen echten Druckauftrag voraus. Lokale Videotests hängen nicht von Cloud-Bildern ab. xTouch-CN kann eine lokale Kameraverbindung automatisch über die Seriennummer verknüpfen; bei mehreren passenden lokalen Kandidaten ist eine ausdrückliche Auswahl nötig.

![Dienstverwaltung](docs/images/services.en.png)

![Kameraszenarien](docs/images/camera.en.png)

Projekt starten und unter **Dienste und Laufzeitumgebung** MQTT, RTSPS und JPEG starten bzw. stoppen und deren Ports festlegen. Ein separater Kameraprozess ist nicht nötig. MQTT, FTPS und die JPEG-Kamera starten standardmäßig; RTSPS ist nach jedem Start deaktiviert. Die Einstellungen der Kameraszenarien werden separat gespeichert. Vor dem Ändern eines Ports den Dienst stoppen. Die Seite zeigt Versionen von Laufzeit und Abhängigkeiten, die Verfügbarkeit der Medien, aktuelle Dienst- und Kameraereignisse sowie eine zentrale Dateiliste zum Ansehen und Herunterladen der Diagnosedaten. Bei Portkonflikten oder fehlenden Berechtigungen bleibt die Verwaltungsseite erreichbar.

Dienstkarten haben einen grünen Rand, wenn der Dienst lauscht, einen roten, wenn er deaktiviert ist oder nicht gestartet werden konnte, und einen gelben während des Umschaltens, jeweils mit passender Textbeschriftung. Ist die Verwaltung nicht erreichbar, zeigen die Karten einen unbekannten Zustand und ihre Bedienelemente sind gesperrt, bis die Verbindung wiederhergestellt ist. Ports dürfen zwischen 1 und 65535 liegen; nach einem Startfehler den Portkonflikt beheben und erneut versuchen. Doppelte Aktionen werden während des Umschaltens blockiert. Die Bereichsnavigation führt zu Diensten, Druckern, Kameras und Protokollen. Felder für Verzögerung und Bildanzahl sind nur beim jeweiligen Szenario aktiv; Fehler, die nur JPEG betreffen, sind entsprechend gekennzeichnet.

Die Kameradienste verwenden dieselbe Bind-Adresse und dasselbe lokale TLS-Zertifikat wie MQTT. Alternativ lassen sie sich weiterhin per Kommandozeile starten:

```sh
python bootstrap.py --bind 0.0.0.0 --camera-port 322 --jpeg-port 6000
```

Die JPEG-Kamera auf Port 6000 startet standardmäßig (`--jpeg-port 0` schaltet sie ab); RTSPS ist standardmäßig deaktiviert. Der Kamerabereich zeigt Listen-Ports, Clients und Bildzähler und steuert Szenarien, Authentifizierung, TCP-Fragmentierung und Quelldateien. Beim Anwenden der Einstellungen werden bestehende Kameraverbindungen geschlossen; neu verbundene Clients verwenden die neue Konfiguration.

| Schnittstelle        | Verbindung                                                                              |
| -------------------- | --------------------------------------------------------------------------------------- |
| RTSPS / H.264        | `rtsps://HOST:322/streaming/live/1`; RTP über TLS/TCP, verschachtelte Kanäle 0/1        |
| JPEG/TLS wie P1/A1   | HOST, TCP 6000; 80-Byte-Authentifizierung und 16-Byte-Bildheader                        |
| Test-Zugangsdaten    | `bblp` / `12345678`; ausschließlich feste synthetische Testwerte                        |

Die mitgelieferten Farbmuster in 320×240 benötigen weder FFmpeg noch eine echte Kamera. RTSPS unterstützt Basic/Digest, einzelne NAL-Units, FU-A, SPS/PPS-STAP-A, Sequenznummern-Überlauf, RTCP und Keepalive-Anfragen. Die Szenarien umfassen feste Zeitstempel, ein verzögertes erstes Bild, absichtliche Verbindungsabbrüche, Verbindung ohne Video und falsche Zugangscodes. JPEG unterstützt zusätzlich übergroße Header, abgebrochene Header und abgebrochene Bilddaten, um unterbrochene Lesevorgänge und Neuverbindungen zu testen; die RTSPS-Optionen für Authentifizierung, Zeitstempel und Bündelung gelten nicht für JPEG.

Diese Szenarien eignen sich für die RTSPS-Client-Abläufe von X1/X1C/X1E, X2D, P2S und der H2-Familie. Unterschiede bei Auflösung, Encoding-Profil und Authentifizierung werden über Quelldateien und Optionen gewählt und nicht aus dem Modellnamen abgeleitet.

Eigene H.264-Dateien im Annex-B-Format (`.h264`) mit SPS/PPS oder vollständige `.jpg`-Bilder unter `data/camera/` ablegen (bis 16 MiB je Datei), die Seite neu laden und die Quelle auswählen. Die Quellen werden ohne Transkodierung oder Verkleinerung übertragen. Mit Beispielen in 720p, 1080p oder Main Profile lassen sich die Grenzen eines Clients ausreizen; ein erfolgreicher synthetischer Test belegt keine Kompatibilität mit physischen Modellen. Verbindungen enden nach 900 Bildern oder fünf Minuten, sodass sich auch die Neuverbindung des Clients testen lässt.

Ports unter 1024 können unter Linux zusätzliche Berechtigungen erfordern. Reine Softwaretests können `--camera-port 1322` verwenden; physische Clients mit festen Ports brauchen die entsprechenden Standardports.

### API zur Dienststeuerung

`GET /api/services` liefert den Listener-Status, die Ports, die Umgebungsprüfungen und die letzten 100 Dienstereignisse. Mit einem JSON-`POST /api/services` vom selben Ursprung (same origin) wird ein Dienst gestartet oder gestoppt:

```json
{ "service": "rtsps", "enabled": true, "port": 322 }
```

`service` ist `mqtt`, `ftps`, `rtsps` oder `jpeg`. Beim Stoppen werden die Clients dieses Dienstes getrennt; die anderen Dienste bleiben verfügbar. Ports liegen zwischen 1 und 65535. Der Aktivierungsstatus wird nicht gespeichert.

### Kamera-API

`GET /api/camera` liefert Optionen, Ports, Zähler, aktuelle Ereignisse und verfügbare Quellen. `POST /api/camera` nimmt eine Teiländerung der Optionen entgegen und speichert sie automatisch, mit denselben Same-Origin-Prüfungen wie bei anderen Schreibzugriffen. Beispiel für den Request-Body:

```json
{
  "mode": "drop",
  "auth": "digest",
  "fps": 3,
  "dropAfter": 10,
  "fragmentBytes": 7,
  "aggregateParameterSets": true
}
```

`mode`: `normal`, `fixed-timestamps`, `delayed`, `drop`, `stall`, `wrong-code`, `oversize`, `truncated-header`, `truncated-frame` (die letzten drei nur für JPEG). `delaySeconds` legt eine Verzögerung des ersten Bilds von 0–30 Sekunden fest. `h264Source` / `jpegSource` akzeptieren `fixture` oder einen Dateinamen aus dem Kameradatenverzeichnis, keinen Pfad. Die Optionen werden in `data/camera/settings.json` gespeichert; echte Konten oder Tokens sind nicht nötig. Ungültige gespeicherte Einstellungen oder fehlende eigene Medien fallen beim Start auf die Standardbeispiele zurück und erzeugen ein `settings-reset`-Ereignis. Die ursprüngliche Datei bleibt erhalten, bis gültige Einstellungen angewendet werden.

## Konfigurationen anlegen und Kommunikation prüfen

![Druckersteuerung](docs/images/printer-controls.en.png)

Modell wählen, AMS-Einheiten mit Extruder-Bindung hinzufügen, optional externe Spulen einstellen und speichern. Vorlagen erzeugen Beispiele für alle Modelle oder eine Belastungskombination mit maximaler Adressbelegung. Jede virtuelle Seriennummer hat eigenen Status, eigene Abonnements, Ereignisse und Befehlszähler.

| Kombination                | Simulierter Umfang                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| AMS / Lite / AMS 2 Pro     | Vier Slots; Einheiten-IDs 0–3                                                                   |
| AMS HT                     | Ein Slot; Einheiten-IDs 128–135                                                                 |
| Lite Mixed                 | ID 16; Protokoll-Grenzfalltest                                                                  |
| Maximale Belastung         | Vier Vierfach-Einheiten plus acht HT-Einheiten, optional Mixed; keine Begrenzung auf 16 Slots  |
| Doppeldüse / H2C           | Zwei beheizte Düsen mit getrennten Bindungen; das 6er-Magazin des H2C ist davon getrennt       |
| Externe Spulen             | Werden nur gemeldet, wenn konfiguriert, unabhängig von AMS-Einheiten                           |

Nicht standardmäßige Kombinationen zeigen Warnungen an und bedeuten keine physische Kompatibilität. Den Funktionskatalog in der Oberfläche öffnen, um die Unterstützung von Modellen und AMS zu prüfen.

Nach einer Aktion am Steuerdisplay dessen MQTT-Verbindungszahl sowie die RX- und CHECK-Ereignisse prüfen. RX zeichnet Anfragen auf und unterscheidet MQTT von WEB; CHECK zeichnet Prüfung und Antwort auf. TX zählt die für Abonnenten eingereihten Meldungen, nicht die bestätigte Verarbeitung im Client. Jede Konfiguration behält 200 Ereignisse; die Seite zeigt die letzten 40. Vollständige Aufzeichnungen landen im gemeinsamen Protokollverzeichnis; der aktuelle Status lässt sich separat als Abbild herunterladen.

Zum Prüfen einer LAN-Verbindung mit `bblp` und dem Zugangscode anmelden und dann `device/…/report` für die passende Seriennummer abonnieren. Ein erfolgreiches Abonnement liefert sofort den Status, ohne Steuerbefehle. Falsche Zugangscodes führen zur Ablehnung der Verbindung, unbekannte Seriennummern zur Ablehnung des Abonnements.

Eingehende Anfragen vom Steuerdisplay heben die betroffenen Buttons und Felder acht Sekunden lang hervor, ohne eine laufende Eingabe zu überschreiben. Änderungen an Kameraverbindungen heben ebenfalls deren Status hervor. Bei aktivierter reduzierter Bewegung wird statt des Pulsierens ein statischer Rahmen verwendet.

## Funktionen und Tests

| Funktion                                     | Simuliertes Verhalten                                                                                      |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Drucken                                      | Bereitschaft, Vorbereitung, Druck, Pause, Abschluss und Fehler; Fortschritt und Schichten laufen weiter    |
| Temperatur, Licht, Geschwindigkeit, Lüfter   | Alte und neue Temperaturfelder, virtuelles Heizen/Kühlen und Funktionsprüfungen                            |
| AMS                                          | Material, Farbe, Restmenge, Luftfeuchtigkeit, Laden/Entladen, RFID und Extruder-Bindungen                  |
| Trocknung                                    | Pro 45–65°C, HT 45–85°C; 1–24 Stunden, in der Telemetrie mit Minuten                                       |
| Mehrere Düsen und Magazin                    | T0/T1-Temperaturen, Düsenwechsel, Ablehnung kalter Extrusion und Antworten auf Magazinbefehle             |
| Fehlerinjektion                              | Ablehnungscodes, fehlende Befehls-ACKs, Verzögerungen, ausbleibende Meldungen, verstecktes Modell, HMS- und Druckfehler |

Der Code `9001` bedeutet einen ungültigen Simulatorparameter oder einen nicht unterstützten Befehl; es ist kein offizieller Bambu-Code. Nicht unterstützte Befehle melden keinen falschen Erfolg. Injizierte Ablehnungen wenden die zugehörige Statusänderung nicht an.

### Deltas und Status-Patches

- **Status-Patch** aktualisiert den Laufzeitstatus und sendet einen vollständigen Bericht. Der Laufzeitstatus wird nicht in der Neustart-Konfiguration gespeichert.
- **Einmaliges Delta** sendet nur die übergebene Nutzlast, ohne den Laufzeitstatus zu ändern oder unmittelbar einen vollständigen Bericht anzuhängen.
- **Automatische Meldungen pausieren** verhindert, dass die Vollberichte im Zwei-Sekunden-Takt Tests mit fehlenden Feldern oder ungültigen Werten überdecken. Virtuelle Zeit, Befehle und manuelle Pushes laufen weiter; Befehle können weiterhin Statusantworten erzeugen. Nach dem Test die automatischen Meldungen wieder fortsetzen.

Unterstützt werden bis zu 100 virtuelle Konfigurationen, 24 MQTT-Verbindungen und acht gleichzeitige Verbindungen je Kameradienst. Jeder MQTT-Client hat eine begrenzte Ausgangswarteschlange. Läuft sie über oder dauert ein Schreibvorgang länger als fünf Sekunden, wird der Client getrennt. Der CONNECT-Keepalive wird beachtet; `0` deaktiviert das Keepalive-Timeout.

### Regressionstests

```sh
python -m unittest -v selftest camera_test diagnostics_test ftps_test
```

Die Tests decken Modell-/AMS-Status, Temperatur- und Trocknungsgrenzen, Bindungen, externe Spulen, kalte Extrusion, TLS-Authentifizierung, QoS 0/1, Topic-Isolation, Keepalive, langsame Clients, Deltas und den Schutz vor Cross-Origin-Schreibzugriffen ab.

Der rein lesende P1S-Vergleich sendet nur `get_version` und `pushall`, keine Aktionsbefehle:

```sh
python compare_p1s.py --config /private/xtouch-backup.json --output /private/p1s-summary.json
```

Sicherungen mit Zugangsdaten außerhalb des Repositorys aufbewahren. Die Ausgabe enthält weder Zugangsdaten noch echte Seriennummern, Topics oder Dateinamen von Drucken.

## Protokolle und Diagnose

![Protokolldateien und ihr Zweck](docs/images/log-files.en.png)

Der Bereich **Protokolldateien** listet Zweck, Dateiname, Lauf/Sitzung, Änderungszeit und Größe jeder Datei auf. Nach aktuellem oder früheren Läufen filtern, die letzten 100 Einträge ansehen oder die Originaldatei herunterladen.

| Ausgabe                  | Oberfläche                                                                                            | Gespeicherte Aufzeichnungen                                                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Laufzeit/Dienste         | Listener-Status, Ports, aktuelle Fehlerzusammenfassungen und die letzten 10 Dienstereignisse          | Startprüfungen, Installation von Abhängigkeiten, Konfigurationsaktionen, Browser-Fehlerzusammenfassungen sowie Backend-Ausnahmen mit Stacktraces        |
| Druckerkommunikation     | Verbindungen, Zähler und die letzten 40 Befehle/Prüfergebnisse; Nutzlasten bei Bedarf aufklappen      | Befehle, Prüfungen, Verbindungen und an Abonnenten gesendete Meldungen; vollständiger Status höchstens einmal je Gerät alle 2 Sekunden                 |
| Kamera                   | Aktive Clients, Zähler für Bilder/Authentifizierung/Trennungen und die letzten 10 wichtigen Ereignisse | Protokoll-, Authentifizierungs- und Trennungsereignisse; Bildstatistik höchstens einmal je Transport pro Sekunde                                        |
| Verwaltungs-HTTP         | Ergebnisse und Fehler von Aktionen                                                                    | Methode, Pfad, Status und Dauer; erfolgreiche Abfragen (Polling) stehen nur in der Datei                                                                |

Die Protokolle liegen unter `data/logs/` bzw. unter `logs/` in einem eigenen `--data-dir`. Die Dateien sind UTF-8-JSONL: ein JSON-Datensatz pro Zeile. Die Namen verwenden UTC:

```text
<YYYYMMDD>T<HHMMSSmmm>Z-<PID>-<sessionID>--<channel>.jsonl
20261020T063012123Z-1234-a1b2c3d4--mqtt.jsonl
```

| Kanal        | Zweck                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------- |
| `runtime`    | Start, Dienste, Konfiguration und Ausnahmen                                               |
| `mqtt`       | Kommunikation von Drucker und AMS                                                         |
| `ftps`       | FTPS-Dateiübertragungen |
| `camera`     | RTSPS-/JPEG-Kameraübertragung                                                             |
| `http`       | Anfragen an Verwaltungsseite und API                                                      |
| `comparison` | Zusammenfassungen des Nur-Lese-Vergleichs; entstehen nur beim manuellen Start des Tools   |

`index.json` ist der Dateikatalog mit Beschreibungen. Er wird beim Start, beim Anlegen/Rotieren von Dateien, beim Aktualisieren der Liste und beim regulären Beenden aktualisiert. `.1`, `.2`, `.3` sind rotierte Dateien, die neueste zuerst. Grenzen: 2 MiB je Datei, drei Sicherungen je Kanal und Sitzung, sieben Tage, 128 Dateien und insgesamt 64 MiB. Aufgeräumt wird beim Start, beim Anlegen und beim Rotieren. Speicherfehler erzeugen eine Warnung in der Oberfläche, ohne die Simulation anzuhalten.

Passwörter, Tokens, Zugangscodes und Autorisierungsfelder werden geschwärzt. HTTP-Header, Request-Bodies und Query-Werte werden nicht protokolliert; Videobilder werden nie gespeichert. Ansehen und Herunterladen ist nur für reguläre Dateien im Protokollverzeichnis möglich. **Statusabbild herunterladen** lädt bei Bedarf den Status eines virtuellen Geräts herunter; das ist unabhängig von den Diagnoseprotokollen.

`GET /api/logs` listet die Dateien auf; `GET /api/logs/tail?name=filename` zeigt die letzten Einträge; `GET /api/logs/file?name=filename` lädt eine Datei herunter. Unbehandelte Browserfehler senden eine Zusammenfassung und die Position im Skript an `POST /api/logs/client`, ohne Formulare, DOM oder Browserspeicher zu erfassen. Diese Endpunkte nutzen die Host-Prüfung der Verwaltungs-API.

## Fehlerbehebung und Einschränkungen

| Problem                                                       | Prüfen                                                                                                                  |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Seite funktioniert lokal, das Display kann nicht verbinden    | LAN-IP des Computers verwenden, an `0.0.0.0` binden, Firewallregeln und Ports prüfen                                    |
| Port bereits belegt                                           | Alte Instanz beenden oder `--http-port` / `--mqtt-port` überschreiben und den Client anpassen                           |
| Delta wird sofort überschrieben                               | Automatische Meldungen pausieren; auf Steuerbefehle oder manuelle Vollberichte prüfen                                   |
| RFID oder Trocknung abgelehnt                                 | AMS-Typ, Slot, Bindung, Temperatur, Dauer und Belegtstatus prüfen; Lite hat weder RFID noch Trocknung                   |

Der Simulator leitet niemals Befehle an echte Drucker weiter. Echte Cloud-Authentifizierung, vollständige Mechanik- und Magazinabläufe sowie die Physik der Trocknung werden nicht nachgebildet. MQTT ist eine Testteilmenge ohne QoS 2, Wildcard-Abonnements, Retained Messages, persistente Sessions und Last Will. Protokolltests für neuere Modelle sind keine Validierung am physischen Drucker.

## Entwicklung und Lizenz

Die Regressionstests mit `python -m unittest -v selftest camera_test diagnostics_test ftps_test` ausführen. Die Oberfläche verwendet natives JavaScript und braucht keinen Frontend-Build. `model.py` implementiert Druckerstatus und Befehle; MQTT, Kameras, Dienstverwaltung und Diagnose sind eigene Module. `catalog.json` enthält Momentaufnahmen der Funktionen und die Upstream-Quellen. Die deutschen Oberflächentexte stehen in `web/locales.de.js`; die Schlüssel entsprechen denen in `web/locales.js`.

Der Quellcode steht unter der GPLv3. Hinweise zu Bildern, Funktionsdaten und Abhängigkeiten siehe [Lizenz und Quellenangaben](LICENSE.md).

Thumbnail-Testdaten: `thumbnail_fixture.py` erzeugt ausdrückliche Fälle für Druckplatten, PNGs (stored/deflate), ZIP-Data-Descriptor und spät liegende Cover. Ausführen mit `python -m unittest -v thumbnail_test`. Diese synthetischen Dateien fügen keine FTPS-Unterstützung hinzu und belegen keine physische Validierung über Modelle hinweg. Für FTPS-Regressionstests des Steuerdisplays den separaten, rein lesenden Dienst `boards/tests/thumbnail_server.py` in xTouch-CN verwenden.

`fixtures/thumbnail-subtask-only.json` als Nutzlast für die Status-Injektion verwenden, um numerische IDs, Delta-Updates nur mit Subtask und fehlende Dateinamen zu prüfen. Diese Testdatei bildet weder die echte Cloud-Task-API noch das Bild-CDN nach; das Herunterladen von Cloud-Covern muss separat geprüft werden.
