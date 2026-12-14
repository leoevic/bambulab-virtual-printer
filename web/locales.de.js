// German UI vocabulary. Keys mirror locales.js; protocol identifiers stay unchanged.
export const messages = {
  "控制屏操作：": "Anfrage vom Steuerdisplay: ",
  "模拟器拒绝命令，错误码": "Simulator hat den Befehl abgelehnt; Fehlercode ",
  报文编辑器: "Paketeditor",
  关闭提示: "Benachrichtigung schließen",
  热床: "Heizbett",
  状态: "Status",
  界面语言: "Sprache",
  "连接中…": "Verbinde…",
  "本地 MQTT、AMS 与摄像头联调": "Lokale MQTT-, AMS- und Kameratests",
  "机型 / AMS 能力": "Drucker- / AMS-Funktionen",
  搭建你的虚拟打印机组合: "Stelle deine virtuelle Druckerkonfiguration zusammen",
  "控制屏直连 TLS MQTT。虚拟状态、控制回复、故障注入和收发分析独立记录。":
    "Ein Steuerdisplay verbindet sich direkt per TLS-MQTT. Druckerstatus, Befehlsantworten, Fehlerinjektion und Datenverkehrsanalyse werden getrennt aufgezeichnet.",
  "仅模拟；不会连接或控制真实打印机。免密码管理，请只在可信局域网开放。":
    "Nur Simulation: Es wird kein echter Drucker verbunden oder gesteuert. Die Verwaltung ist nicht passwortgeschützt; nur in einem vertrauenswürdigen LAN verwenden.",
  管理功能: "Verwaltungsbereiche",
  服务状态: "Dienststatus",
  打印机组合: "Druckerkonfigurationen",
  摄像头测试: "Kameratests",
  日志诊断: "Protokolle und Diagnose",
  服务与运行环境: "Dienste und Laufzeitumgebung",
  "检查中…": "Prüfe…",
  运行环境: "Laufzeitumgebung",
  最近服务事件: "Letzte Dienstereignisse",
  组合编辑: "Konfigurationseditor",
  关闭: "Schließen",
  协议机型: "Druckermodell",
  "名称（英文 / 数字）": "Name (ASCII-Zeichen)",
  虚拟序列号: "Virtuelle Seriennummer",
  外置耗材: "Externe Spule",
  无: "Keine",
  "1 路": "1 Spule",
  "2 路（双喷嘴）": "2 Spulen (Doppeldüse)",
  "AMS 单元": "AMS-Einheiten",
  "AMS 类型": "AMS-Typ",
  "AMS 一代": "AMS (1. Generation)",
  "Lite Mixed · 边界测试": "Lite Mixed · Grenzfalltest",
  添加: "Hinzufügen",
  "支持协议地址：四槽单元 0–3、HT 128–135、Lite Mixed 16。非标准组合会标注，不冒充硬件兼容。":
    "Protokolladressen: Vierfach-Einheiten 0–3, HT 128–135, Lite Mixed 16. Nicht standardmäßige Kombinationen werden als Protokolltests gekennzeichnet und gelten nicht als Hardwarekompatibilität.",
  保存组合: "Konfiguration speichern",
  "＋ 新建组合": "+ Neue Konfiguration",
  生成全部机型样例: "Beispiele für alle Modelle erzeugen",
  "生成最大 AMS 压力组合": "Maximalen AMS-Belastungstest erzeugen",
  编辑组合: "Konfiguration bearbeiten",
  重置状态: "Status zurücksetzen",
  删除组合: "Konfiguration löschen",
  打印机控制: "Druckersteuerung",
  状态显示与注入: "Statusanzeige und Injektion",
  状态注入: "Status injizieren",
  打印控制与灯光: "Drucksteuerung und Beleuchtung",
  温度与喷嘴: "Temperatur und Düse",
  喷嘴: "Düse",
  "目标温度 °C": "Zieltemperatur °C",
  设置喷嘴温度: "Düsentemperatur setzen",
  切换喷嘴: "Düse wechseln",
  "热床 60°C": "Heizbett 60°C",
  "腔体温度 55°C": "Bauraum 55°C",
  风扇控制: "Lüftersteuerung",
  风扇: "Lüfter",
  模型风扇: "Bauteillüfter",
  辅助风扇: "Zusatz-Bauteillüfter",
  排风风扇: "Gehäuselüfter",
  "风量 0–255": "Lüfterdrehzahl 0–255",
  设置风量: "Lüfterdrehzahl setzen",
  运动测试: "Bewegungstests",
  "仅修改虚拟位置，不会驱动真实打印机。":
    "Ändert nur virtuelle Koordinaten; kein echter Drucker bewegt sich.",
  轴回零: "Achsen referenzieren",
  "挤出 10 mm": "10 mm extrudieren",
  "回抽 10 mm": "10 mm zurückziehen",
  耗材选择与操作: "Filamentauswahl und -bedienung",
  操作单元: "Filamentquelle",
  槽位: "Slot",
  "重读 RFID": "RFID neu lesen",
  进料: "Filament laden",
  退料: "Filament entladen",
  编辑耗材属性: "Filamenteigenschaften bearbeiten",
  "先选择耗材单元和槽位；编辑器会载入该槽当前值，点击“应用耗材属性”后生效。":
    "Zuerst Filamentquelle und Slot wählen. Der Editor lädt die aktuellen Werte dieses Slots; Änderungen werden erst mit „Filamenteigenschaften übernehmen“ wirksam.",
  耗材颜色: "Filamentfarbe",
  "剩余 %": "Restmenge %",
  材料: "Filamenttyp",
  应用耗材属性: "Filamenteigenschaften übernehmen",
  "AMS 烘干": "AMS-Filamenttrocknung",
  "烘干 °C": "Trocknungstemperatur °C",
  "时长 h": "Dauer h",
  开始烘干: "Trocknung starten",
  停止烘干: "Trocknung stoppen",
  热端仓: "Hotend-Magazin",
  重读全部热端: "Alle Hotends neu lesen",
  通信与调试: "Kommunikation und Debugging",
  "MQTT 统计与分析": "MQTT-Statistik und -Analyse",
  "RX：虚拟机收到的命令，日志标明 MQTT / WEB 来源；CHECK：参数检查和回复；TX：发给订阅者的报文数。":
    "RX: vom Simulator empfangene Befehle, im Protokoll als MQTT / WEB gekennzeichnet. CHECK: Parameterprüfung und Antworten. TX: an Abonnenten gesendete Nachrichten.",
  发送完整状态: "Vollständigen Status senden",
  下载状态快照: "Statusabbild herunterladen",
  故障注入: "Fehlerinjektion",
  回复错误码: "Fehlercode der Antwort",
  "回复延迟 s": "Antwortverzögerung s",
  "不回命令 ACK": "Befehls-ACK unterdrücken",
  停止推送: "Statusmeldungen stoppen",
  "隐藏机型版本（测试默认 Logo）": "Modellversion ausblenden (Standardlogo testen)",
  应用异常: "Fehlereinstellungen anwenden",
  高级报文注入: "Erweiterte Paketinjektion",
  "仅发送到 XTSIM 虚拟主题。状态补丁会保留；单次增量用于缺失字段 / 畸形数据测试。":
    "Wird nur an virtuelle XTSIM-Topics gesendet. Status-Patches bleiben erhalten; einmalige Deltas dienen zum Testen fehlender Felder oder fehlerhafter Daten.",
  报文模板: "Paketvorlage",
  "打印错误 + HMS": "Druckfehler + HMS",
  清除错误: "Fehler löschen",
  "P1S 腔体温度占位值 5": "P1S-Bauraumtemperatur: Platzhalterwert 5",
  无效温度: "Ungültige Temperatur",
  外置耗材缺失: "Externe Spule fehlt",
  双喷嘴忙碌: "Doppeldüse beschäftigt",
  载入模板: "Vorlage laden",
  "JSON 调试报文": "JSON-Testpaket",
  合并状态补丁: "Status-Patch zusammenführen",
  暂停自动上报: "Automatische Meldungen pausieren",
  恢复自动上报: "Automatische Meldungen fortsetzen",
  发送单次增量: "Einmaliges Delta senden",
  虚拟控制命令: "Virtueller Steuerbefehl",
  收发记录: "Datenverkehrsprotokoll",
  暂停刷新日志: "Protokollaktualisierung pausieren",
  摄像头传输测试: "Kameraübertragungstests",
  "合成彩图；在上方直接开启 RTSPS 或 JPEG 服务，JPEG 默认开启，RTSPS 默认关闭。测试凭据 bblp / 12345678。修改场景后客户端会重连。":
    "Synthetisches Farbbild. RTSPS oder JPEG oben aktivieren; JPEG ist standardmäßig an, RTSPS aus. Test-Zugangsdaten: bblp / 12345678. Beim Ändern des Szenarios verbinden sich Kamera-Clients neu.",
  场景与时序: "Szenario und Timing",
  场景: "Szenario",
  正常视频: "Normales Video",
  "固定 RTP 时间戳": "Feste RTP-Zeitstempel",
  延迟首帧: "Verzögertes erstes Bild",
  主动断流: "Stream nach Bildern trennen",
  连接但不发送画面: "Verbinden ohne Bilder",
  认证失败: "Authentifizierung fehlgeschlagen",
  "JPEG 帧超限": "JPEG-Bild zu groß",
  "JPEG 帧头中断": "Abgebrochener JPEG-Header",
  "JPEG 帧数据中断": "Abgebrochenes JPEG-Bild",
  帧率: "Bildrate",
  "首帧延迟（秒）": "Verzögerung des ersten Bilds (s)",
  断流前帧数: "Bilder bis zur Trennung",
  "RTSPS 认证": "RTSPS-Authentifizierung",
  "TCP 分片字节（0 为默认）": "TCP-Fragmentgröße in Bytes (0: Standard)",
  "H.264 来源": "H.264-Quelle",
  "SPS/PPS STAP-A 聚合": "SPS/PPS per STAP-A bündeln",
  "JPEG 素材": "JPEG-Quelldatei",
  "JPEG 来源": "JPEG-Quelle",
  "帧超限、帧头中断与帧数据中断仅作用于 JPEG。素材与 RTSPS 分别选择，共用场景和帧率。":
    "Übergröße sowie abgebrochene Header und Bilder wirken nur auf JPEG. JPEG und RTSPS nutzen getrennte Quelldateien, aber dasselbe Szenario und dieselbe Bildrate.",
  应用摄像头配置: "Kameraeinstellungen anwenden",
  最近摄像头事件: "Letzte Kameraereignisse",
  日志文件: "Protokolldateien",
  刷新列表: "Liste aktualisieren",
  "页面保留状态、异常和最近命令；完整诊断统一保存在数据目录的 logs/。文件用途见列表，视频画面及认证凭据不写入日志。":
    "Die Seite zeigt Status, Fehler und letzte Befehle. Die vollständige Diagnose liegt im Datenverzeichnis unter logs/. Der Zweck jeder Datei steht in der Liste; Videobilder und Zugangsdaten werden nicht protokolliert.",
  日志类型: "Protokollkategorie",
  全部类型: "Alle Kategorien",
  运行与服务: "Laufzeit und Dienste",
  打印机通信: "Druckerkommunikation",
  摄像头传输: "Kameraübertragung",
  管理页请求: "Anfragen der Verwaltungsseite",
  只读对照: "Nur-Lese-Vergleich",
  仅本次运行: "Nur aktuelle Sitzung",
  功能与文件说明: "Funktion und Dateibeschreibung",
  更新时间: "Aktualisiert",
  大小: "Größe",
  操作: "Aktionen",
  "查看文件后显示最近 100 条记录":
    "Datei auswählen, um die letzten 100 Einträge anzuzeigen",
  "连接：电脑局域网 IP · TLS MQTT":
    "Verbindung: LAN-IP deines Computers · TLS MQTT",
  "；LAN 用户 bblp / 12345678；测试账号 xtouch-lab / xtouch-lab。":
    "; LAN-Zugangsdaten bblp / 12345678; Testkonto xtouch-lab / xtouch-lab.",
  "机型能力基准与测试边界见 README.md。模拟成功不等同实机动作成功。":
    "Funktionsumfang und Testgrenzen stehen in der README.md. Eine erfolgreiche Simulation belegt nicht, dass es am echten Gerät funktioniert.",
  返回管理页: "Zurück zur Verwaltung",
  机型能力与模拟范围: "Druckerfunktionen und Simulationsumfang",
  "按 BambuStudio 型号配置和 ha-bambulab 交叉核对。新型号以协议验证为主，不能替代硬件验证。":
    "Abgeglichen mit den Modellkonfigurationen von BambuStudio und ha-bambulab. Bei neuen Modellen steht die Protokollprüfung im Vordergrund; sie ersetzt keine Hardwareprüfung.",
  "AMS 能力": "AMS-Funktionen",
  "部分机型或特性依赖固件版本、选配件及运行时遥测。展开型号可查看完整上游能力字段；模拟器仅模拟控制屏使用的 MQTT 子集。":
    "Manche Funktionen hängen von Firmware, Zubehör und Laufzeit-Telemetrie ab. Ein Modell aufklappen, um alle Upstream-Funktionsfelder zu sehen. Simuliert wird nur die von Steuerdisplays genutzte MQTT-Teilmenge.",
  "完整上游能力字段 / 固件版本":
    "Vollständige Upstream-Funktionsfelder / Firmwareversionen",
  "已模拟：状态、温度、灯、风扇、进度、错误、进退料；按能力提供喷嘴切换 / 烘干 / 热端仓。可在管理页启用合成 RTSPS / JPEG 摄像流；文件传输及完整运动学未模拟。":
    "Simuliert werden Status, Temperatur, Licht, Lüfter, Fortschritt, Fehler sowie Laden und Entladen von Filament. Düsenwechsel, Trocknung und Hotend-Magazin hängen vom Modell ab. Synthetische RTSPS-/JPEG-Streams lassen sich optional aktivieren; Dateiübertragung und vollständige Kinematik werden nicht simuliert.",
  "能力目录加载失败，请刷新重试。":
    "Der Funktionskatalog konnte nicht geladen werden. Bitte neu laden.",
  "尚未添加 AMS 单元；可选择类型后添加，也可仅使用外置耗材。":
    "Keine AMS-Einheit hinzugefügt. Typ wählen und hinzufügen oder nur externe Spulen verwenden.",
  已生成全部机型样例: "Beispiele für alle Modelle erzeugt",
  "最大 AMS 压力组合已生成": "Konfiguration für den maximalen AMS-Test erzeugt",
  "该类型协议地址已用完，请选择其它类型或移除已有单元":
    "Keine freien Protokolladressen für diesen Typ. Anderen Typ wählen oder eine Einheit entfernen.",
  组合已保存: "Konfiguration gespeichert",
  组合已删除: "Konfiguration gelöscht",
  "删除此虚拟组合？": "Diese virtuelle Druckerkonfiguration löschen?",
  已发送虚拟操作: "Virtuelle Aktion gesendet",
  "暂无打印机组合。点击“新建组合”或生成样例后开始测试。":
    "Keine Druckerkonfigurationen. Zum Testen eine Konfiguration anlegen oder Beispiele erzeugen.",
  "MQTT 已连接": "MQTT verbunden",
  等待控制屏: "Warte auf Steuerdisplay",
  无热端仓: "Kein Hotend-Magazin",
  主动腔体温度: "Aktive Bauraumheizung",
  无腔体温度加热: "Keine Bauraumheizung",
  无辅助风扇: "Kein Zusatz-Bauteillüfter",
  订阅连接: "Abonnenten",
  接收命令: "Empfangene Befehle",
  状态发送: "Gesendete Statusmeldungen",
  "拒绝 / 无效": "Abgelehnt / ungültig",
  "控制屏未订阅：核对电脑 IP、8883 端口、防火墙及虚拟序列号。":
    "Kein Steuerdisplay abonniert. IP des Computers, Port 8883, Firewall und virtuelle Seriennummer prüfen.",
  "正在模拟命令回复超时。": "Zeitüberschreitung bei Befehlsantworten wird simuliert.",
  "P1S 腔体温度上报 5 为不可用占位；固件应隐藏。":
    "Der P1S-Bauraumwert 5 ist ein Platzhalter für „nicht verfügbar“; Clients sollten ihn ausblenden.",
  "双喷嘴按 AMS 绑定 T0/T1 校验；热端仓不等于独立加热喷嘴。":
    "Bei Doppeldüsen wird die AMS-Bindung an T0/T1 geprüft. Magazinplätze sind keine unabhängig beheizten Düsen.",
  "此组合未配置 AMS 或外置耗材。":
    "Diese Konfiguration hat weder AMS noch externe Spulen.",
  "暂无收发记录。连接控制屏或发送虚拟命令后可在此查看。":
    "Noch kein Datenverkehr. Ein Steuerdisplay verbinden oder einen virtuellen Befehl senden, um hier Einträge zu sehen.",
  "灯开 / 关": "Licht an / aus",
  静音模式: "Leisemodus",
  暂停: "Pause",
  继续: "Fortsetzen",
  停止: "Stopp",
  未配置可编辑耗材: "Keine bearbeitbare Filamentquelle",
  "请选择有效槽位，剩余量应为 0–100 的整数":
    "Gültigen Slot wählen und eine Restmenge als ganze Zahl von 0 bis 100 eingeben.",
  "JSON 格式无效：": "Ungültiges JSON: ",
  "服务在线，状态数据异常": "Dienst online; Statusdaten fehlerhaft",
  "模拟器离线，请检查服务是否运行":
    "Simulator offline; bitte prüfen, ob der Dienst läuft",
  已发送帧: "Gesendete Bilder",
  已连接: "Verbunden",
  已断开: "Getrennt",
  连接异常: "Verbindungsfehler",
  认证协商: "Authentifizierungsaushandlung",
  协议请求: "Protokollanfragen",
  模拟断流: "Simulierte Trennungen",
  场景已更新: "Szenario aktualisiert",
  配置已回退: "Konfiguration auf Standard zurückgesetzt",
  暂无摄像头事件: "Keine Kameraereignisse",
  未启用: "Aus",
  "摄像头配置已应用，客户端将重新连接":
    "Kameraeinstellungen angewendet; Clients verbinden sich neu",
  "此异常仅适用于 JPEG；RTSPS 视频仍按正常场景传输。":
    "Dieser Fehler gilt nur für JPEG; RTSPS läuft normal weiter.",
  "认证方式、RTP 时间戳与 STAP-A 仅适用于 RTSPS。首帧延迟和断流帧数仅用于对应场景。":
    "Authentifizierungsart, RTP-Zeitstempel und STAP-A gelten nur für RTSPS. Verzögerung und Bildanzahl bis zur Trennung gelten nur für das jeweilige Szenario.",
  "MQTT 打印机": "MQTT-Drucker",
  "RTSPS 视频": "RTSPS-Video",
  "JPEG 摄像头": "JPEG-Kamera",
  "TLS MQTT · 状态、控制回复与 AMS 联调":
    "TLS MQTT · Status, Antworten und AMS-Tests",
  "TLS / H.264 · 视频、认证与断流测试":
    "TLS / H.264 · Video-, Authentifizierungs- und Trennungstests",
  "TLS / JPEG · 图像传输与异常边界测试":
    "TLS / JPEG · Bildübertragung und Grenzfalltests",
  监听端口: "Listen-Port",
  "已关闭，连接已断开": " gestoppt; Clients getrennt",
  已开启: " gestartet",
  运行中: "Läuft",
  未开启: "Aus",
  启动失败: "Start fehlgeschlagen",
  "切换中…": "Wird umgeschaltet…",
  状态未知: "Status unbekannt",
  "正在监听；关闭服务会断开现有连接。":
    "Lauscht. Beim Stoppen des Dienstes werden Clients getrennt.",
  "未监听；开启前可修改端口。":
    "Lauscht nicht. Der Port kann vor dem Start geändert werden.",
  "请稍候…": "Bitte warten…",
  关闭服务: "Dienst stoppen",
  开启服务: "Dienst starten",
  "管理连接中断，请等待恢复。":
    "Verbindung zur Verwaltung unterbrochen; warte auf Wiederherstellung.",
  暂无服务事件: "Keine Dienstereignisse",
  查看: "Anzeigen ",
  下载: "Herunterladen ",
  本次运行: "Aktuelle Sitzung",
  历史运行: "Frühere Sitzung",
  日志已读取: "Protokoll geladen",
  "当前筛选没有日志文件。": "Keine Protokolldateien für diese Filter.",
  "启动检查、服务启停、配置操作和异常；异常堆栈仅写入文件。":
    "Startprüfungen, Starten und Stoppen von Diensten, Konfigurationsänderungen und Fehler. Stacktraces stehen nur in den Dateien.",
  "虚拟设备命令、参数校验、回复和发送到订阅者的状态报文。":
    "Befehle des virtuellen Geräts, Parameterprüfung, Antworten und an Abonnenten gesendete Statusmeldungen.",
  "认证、协议请求、连接、断流和每秒最多一次的帧统计；不保存视频。":
    "Authentifizierung, Protokollanfragen, Verbindungen, Trennungen und höchstens einmal pro Sekunde erfasste Bildstatistik. Videos werden nicht gespeichert.",
  "请求路径、状态码及耗时；不保存请求头、查询参数或请求正文。":
    "Anfragepfade, Statuscodes und Dauer. Header, Query-Parameter und Anfrageinhalte werden nicht gespeichert.",
  "手动运行 P1S 只读对照工具的状态摘要，不包含真实账号或设备身份。":
    "Statuszusammenfassungen des manuell ausgeführten P1S-Nur-Lese-Vergleichstools, ohne echte Konto- oder Gerätedaten.",
  "非标准 AMS 组合：仅用于协议边界测试，未声明硬件兼容。":
    "Nicht standardmäßige AMS-Kombination: nur für Protokoll-Grenzfalltests, keine Zusage zur Hardwarekompatibilität.",
  "多 Lite / Lite 与其他 AMS 混合：协议压力场景，未声明硬件兼容。":
    "Mehrere AMS lite oder gemischte AMS-Typen: Protokoll-Belastungstest, keine Zusage zur Hardwarekompatibilität.",
  "Lite Mixed 为协议边界场景，型号/固件支持需实机确认。":
    "Lite Mixed ist ein Protokoll-Grenzfall. Die Unterstützung durch Modell und Firmware muss am echten Gerät bestätigt werden.",
  fixture: "Integriertes Beispiel",
  Unknown: "Unbekannt",
  就绪: "Bereit",
  缺失: "Fehlt",
  暂无: "Noch nichts",
  待机: "Bereitschaft",
  支持: "Unterstützt",
  不支持: "Nicht unterstützt",
  新协议: "Neues Protokoll",
  传统协议: "Altes Protokoll",
  腔体温度显示: "Anzeige der Bauraumtemperatur",
  腔体温度不显示: "Keine Anzeige der Bauraumtemperatur",
  腔体温度加热: "Bauraumheizung",
  "Lite 系列": "AMS-lite-Familie",
  "标准 AMS 系列": "Standard-AMS-Familie",
  "H2C 热端仓": "H2C-Hotend-Magazin",
  槽: "Slot",
  烘干: "Trocknung",
  湿度: "Luftfeuchtigkeit",
  "6 位热端仓": "Hotend-Magazin mit 6 Plätzen",
  个加热喷嘴: "beheizte Düse(n)",
  外置: "Externe Spule",
  "（独立固定区）": "(separater fester Bereich)",
  "当前操作目标：": "Aktuelles Ziel: ",
  "分析：停止推送": "Analyse: Statusmeldungen gestoppt",
  "分析：命令无回复": "Analyse: keine Antwort auf Befehle",
  "分析：注入错误": "Analyse: injizierter Fehler ",
  "分析：有命令被拒绝，请查看记录":
    "Analyse: Befehle abgelehnt; Datenverkehrsprotokoll prüfen",
  "分析：MQTT 通道正常": "Analyse: MQTT-Verbindung in Ordnung",
  "分析：等待控制屏连接": "Analyse: warte auf ein Steuerdisplay",
  "虚拟位置：": "Virtuelle Position: ",
  已注入拒绝错误码: "Injizierter Ablehnungscode ",
  "最近 RX：": "Letztes RX: ",
  已覆盖: "Abgedeckt: ",
  种命令: " Befehlstypen",
  绑定喷嘴: "Düsenbindung",
  绑定: "Binden an ",
  移除: "Entfernen",
  选择: "Auswählen: ",
  连接: "Verbindungen",
  监听地址: "Bind-Adresse ",
  内置媒体: "Integrierte Medien: ",
  "无法获取服务状态：": "Dienststatus kann nicht abgerufen werden: ",
  "日志写入已恢复，累计失败":
    "Protokollierung wiederhergestellt; Fehlschläge insgesamt: ",
  次: "",
  "数据目录 /": "Datenverzeichnis /",
  "个文件 · 保留 7 天、总量最多 64 MiB · UTC 会话命名":
    "Dateien · 7 Tage aufbewahrt, insgesamt max. 64 MiB · Sitzungsnamen in UTC",
  "加载中…": "Wird geladen…",
  "文件传输":
    "Dateiübertragung",
  "FTPS 登录、上传、下载、删除和传输错误；不记录访问码与文件内容。":
    "FTPS-Anmeldungen, Uploads, Downloads, Löschvorgänge und Übertragungsfehler. Zugangscodes und Dateiinhalte werden nicht aufgezeichnet.",
  "FTPS 文件存储":
    "FTPS-Dateispeicher",
  "TLS / FTPS · 文件上传、下载与打印启动":
    "TLS / FTPS · Upload, Download und Druckstart",
  "BambuLab Virtual Printer · 机型 / AMS 能力":
    "BambuLab Virtual Printer · Drucker- / AMS-Funktionen",
};

export const templates = [
  ["存储文件 {0} 个 · {1} MiB", "Gespeicherte Dateien: {0} · {1} MiB"],
  [
    "模拟器在线 · {0} 个 MQTT 连接 · {1} min",
    "Simulator online · {0} MQTT-Verbindungen · {1} min",
  ],
  ["RTSPS {0} · JPEG {1} · {2} 连接", "RTSPS {0} · JPEG {1} · {2} Verbindungen"],
  ["{0}°C 喷嘴", "Düse {0}°C"],
  ["热床 ≤{0}°C", "Heizbett ≤{0}°C"],
  ["{0} 喷嘴 · {1}", "{0} Düse(n) · {1}"],
  ["{0} 槽 · RFID {1} · 烘干 {2}", "{0} Slots · RFID: {1} · Trocknung: {2}"],
  ["{0} 个加热喷嘴", "{0} beheizte Düse(n)"],
  ["槽 {0}", "Slot {0}"],
  ["绑定 T{0}", "An T{0} binden"],
  ["{0} · RX {1} / TX {2} · 拒绝 {3}", "{0} · RX {1} / TX {2} · Abgelehnt {3}"],
];

export const errors = {
  "Expected service, enabled and port":
    "Dienst, Aktivierungsstatus und Port erforderlich",
  "enabled must be boolean; port must be 1..65535":
    "„enabled“ muss ein Wahrheitswert sein; Port muss zwischen 1 und 65535 liegen",
  "aggregateParameterSets must be boolean":
    "Die SPS/PPS-Bündelung muss ein Wahrheitswert sein",
  "Body must be 1..65536 bytes": "Anfrageinhalt muss 1–65536 Bytes groß sein",
  "JSON required": "Anfrage muss im JSON-Format sein",
  "Object required": "Anfrage muss ein JSON-Objekt sein",
  "Unknown action": "Unbekannte Aktion",
  "Unknown fault option": "Unbekannte Fehleroption",
  "Fault switches must be boolean": "Fehlerschalter müssen Wahrheitswerte sein",
  "Patch must be object": "Status-Patch muss ein JSON-Objekt sein",
  "Delta must be object": "Delta-Paket muss ein JSON-Objekt sein",
  "Invalid command name": "Ungültiger Befehlsname",
  "Legacy printer expects G-code temperature command":
    "Dieses Modell erwartet einen G-code-Temperaturbefehl",
  "Unknown AMS action": "Unbekannte AMS-Aktion",

  "Name must be 1..63 ASCII characters":
    "Der Name muss 1–63 ASCII-Zeichen lang sein",
  "Unknown model": "Unbekanntes Modell; bitte neu wählen",
  "Unknown AMS kind": "Unbekannter AMS-Typ; bitte neu wählen",
  "Duplicate/invalid AMS address": "Doppelte oder ungültige AMS-Adresse",
  "At most 13 protocol-addressable units":
    "Höchstens 13 protokolladressierbare Einheiten",
  "Stop the service before changing its port":
    "Vor dem Ändern des Ports den Dienst stoppen",
  "Port already used by another simulator service":
    "Port wird bereits von einem anderen Simulatordienst verwendet",
  "Log file unavailable; refresh the list":
    "Protokolldatei nicht verfügbar; Liste aktualisieren",
  "Unknown camera option": "Unbekannte Kameraoption",
  "Unknown camera scenario/authentication":
    "Unbekanntes Kameraszenario oder Authentifizierungsverfahren",
  "Use a camera data filename, not a path":
    "Bitte einen Dateinamen aus dem Kameradatenverzeichnis angeben, keinen Pfad",
  "Camera source must be a nonempty local file up to 16 MiB":
    "Die Kameraquelle muss eine nicht leere lokale Datei bis 16 MiB sein",
  "H.264 Annex B with SPS and PPS required":
    "H.264 im Annex-B-Format mit SPS und PPS erforderlich",
  "H.264 stream contains no video frames":
    "Der H.264-Stream enthält keine Videobilder",
  "JPEG source required": "Eine gültige JPEG-Quelle ist erforderlich",
  "No tool switching on single nozzle":
    "Bei Einzeldüsen ist kein Düsenwechsel möglich",
  "Nozzle below 170C": "Düse unter 170 °C; Aktion nicht möglich",
  "Chamber has no active heater":
    "Dieses Modell hat keine aktive Bauraumheizung",
  "AMS/external source does not exist":
    "Die gewählte AMS- oder externe Quelle existiert nicht",
  "This AMS cannot dry filament": "Dieses AMS kann kein Filament trocknen",
  "Dry start blocked during active print":
    "Trocknung kann während eines Drucks nicht gestartet werden",
  "Slot outside source": "Slot gehört nicht zur gewählten Filamentquelle",
  "RFID unavailable for external/AMS Lite":
    "RFID ist bei externen Spulen und AMS lite nicht verfügbar",
  "AMS is bound to another extruder":
    "Dieses AMS ist an einen anderen Extruder gebunden",
  "Target does not match physical AMS/slot":
    "Ziel passt nicht zu AMS-Einheit oder Slot",
  "No H2C hotend rack": "Dieses Modell hat kein H2C-Hotend-Magazin",
  "Unknown rack position": "Ungültige Position im Hotend-Magazin",
  "Unsupported light mode": "Nicht unterstützter Lichtmodus",
  "Not printing": "Es läuft gerade kein Druck",
  "Not paused": "Der Druck ist nicht pausiert",
  "Fan unavailable": "Dieses Modell hat den gewählten Lüfter nicht",
  "Motion blocked": "Bewegung ist im aktuellen Zustand gesperrt",
  "Motion blocked while printing/preparing/paused":
    "Keine Bewegung während Druck, Vorbereitung oder Pause",
  "Virtual move outside test bounds":
    "Virtuelle Bewegung liegt außerhalb der Testgrenzen",
  "Command not implemented; no false success":
    "Befehl wird nicht simuliert; es wird kein falscher Erfolg gemeldet",
  "Print file not found on virtual SD card":
    "Druckdatei nicht auf der virtuellen SD-Karte gefunden",
  "Printer busy":
    "Drucker ist beschäftigt",
  "Failed to fetch":
    "Verwaltungsdienst nicht erreichbar; bitte prüfen, ob er läuft",
  "The operation was aborted due to timeout":
    "Zeitüberschreitung; Ergebnis unbestätigt, bitte Dienststatus prüfen",
};
