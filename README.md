# Tennis for Two · 1958

Eine spielbare Rekonstruktion des Brookhavener Tennisspiels für den Browser. Das Spielfeld besteht aus einem horizontalen Strich, dem Netz und einem Leuchtpunkt. Die Bewegung entsteht in einem Modell des analogen Rechners. Die grafische Hauptansicht folgt der Bildvorlage des späteren T42-Nachbaus mit Hameg HM 207.

## Start

Das [Projekt als ZIP herunterladen](https://github.com/enzocage/tennis-for-two-1958/archive/refs/heads/main.zip), vollständig entpacken und **index.html** in einem aktuellen Browser öffnen. Die Anwendung läuft offline ohne Installation oder Build-Schritt. Erst eine Eingabe erlaubt dem Browser, die Tonspur abzuspielen.

In der Vorführung startet ein Druck auf einen der beiden roten Taster einen eigenen Ballwechsel. Alternativ **Selbst spielen** wählen. Bei reduzierten Bewegungen im Betriebssystem beginnt das Spiel direkt in Aufschlagstellung.

| Eingabe | Spieler 1 | Spieler 2 |
|---|---|---|
| Winkel kleiner und größer | A und D | ← und → |
| Aufschlag oder Rückschlag | S | ↓ |

Den Drehknopf mit Maus oder Finger nach rechts oder oben ziehen, um den nächsten Schlag steiler zu stellen. Der Schlag ist freigegeben, sobald der Ball das Netz überquert. Die genaue Position in der eigenen Hälfte bestimmt ihr durch den Zeitpunkt des Tastendrucks. Ein Volley ist möglich. Zu zweit zählt ihr die Punkte selbst.

- **Gegen KI** startet das Einzel links gegen den Computer rechts. Nur hier werden gewonnene Ballwechsel gezählt. Unter **Einstellungen** stehen drei Spielstärken zur Wahl.
- **Drehtempo** regelt die Tastatur für beide Seiten von 10 bis 180 °/s. Der Standard ist 53 °/s. Der Browser merkt sich Tempo, KI-Stärke, Filmkorn und Strahlunruhe, wenn lokaler Speicher verfügbar ist.
- **Strahlunruhe** simuliert die 36-Hz-Umschaltung, den Netzbrumm und kleine Schwankungen der Ablenkung. Für ein ruhiges Bild „Stabiles Bild“ wählen und das Filmkorn auf „Statisch“ oder „Aus“ stellen.
- **Laborabgleich und Spielregeln** verändert Platzlänge, Netzhöhe und Schlagkraft. Die manuelle Variante hält nach dem zweiten Bodenkontakt, einem Netzfehler oder dem Aus an. Mit **R** geht es weiter.

- **F** schaltet Vollbild ein und aus. **Z** oder ein Klick auf das Glas vergrößert die Röhre.
- **R** legt einen neuen Ball bereit. **Aufschlag wechseln** tauscht die Seite.
- **M** schaltet den Spielton um. **H** öffnet die Hilfe.
- **Einstellungen** bietet Spiel zu zweit, einen Computergegner und eine Vorführung. Dort finden sich auch die Geräteansicht, Schwerkraft, Leuchtfarbe, Nachleuchten, Zeitlupe und der X-Y-Abgleich.
- **Schaltung** zeigt sieben Relaisgruppen, zehn Verstärkerausgänge und deren Verlauf. Eine Spule oder einen Messpunkt wählen, pausieren und die Schaltung in 10-ms-Schritten untersuchen. Die Zeichnung lässt sich verschieben und vergrößern.
- **Archiv** enthält die Gesamtanalyse aus der Word-Datei mit sechs Kapiteln und vier Tabellen, Quellen, Ausschnitte der Zeichnung, Bilder aus drei Filmen, sechs Hörproben und einen interaktiven Vergleich mit 45 Einzelbildern einer Flugbahn.

## FTP-Upload

Den **Inhalt von [dist/](dist/)** in das gewünschte Webverzeichnis übertragen. Dort müssen `index.html`, die übrigen Webseiten und die Unterordner `archive/` und `audio/` nebeneinander liegen. Die relativen Pfade funktionieren auch in einem Unterverzeichnis. Der Webserver braucht nur statische Dateien auszuliefern.

Nach Änderungen im Projektverzeichnis mit `python tools/build_dist.py` den Ordner aktualisieren. Das Skript erzeugt außerdem `tennis-for-two-ftp.zip` mit der Startseite direkt auf der obersten Ebene und vergleicht den Inhalt mit den Quelldateien.

## Gerät bedienen

Die Drehknöpfe reagieren auf Ziehen, Mausrad und Pfeiltasten nach Auswahl mit Tab. Beim Ziehen mit Umschalt wird die Verstellung feiner. Doppelklick setzt einen Regler zurück. Das Antippen der Buchsen verbindet oder trennt die jeweilige Leitung. Ein Klick auf INTENS. schaltet den Schirm aus oder ein. Der Rechner läuft dabei weiter.

Die Aufnahme des T42 mit dem Hameg dient als Vorlage für Gehäuse, Regler, Klemmen und Kabel. Unleserliche und doppelte Skalenangaben sind nach der [Anleitung des HM 207](https://www.manualslib.de/manual/765828/Hameg-Hm-207.html?page=6) korrigiert. Für das Spiel steht HOR. FREQ. auf EXT. In dieser Stellung übernehmen die zwei Ausgänge des Rechners die Ablenkung. Der Zeitbasis-Feinregler und die Synchronisierung wirken erst in einem internen Frequenzbereich. Falls die Spur verschwunden ist, unter **Einstellungen** das Oszilloskop neu abgleichen.

Als zweite Ansicht ist das obere Bedienfeld des DuMont 304-A aus der Archivaufnahme wählbar. Seine vier Regler steuern X- und Y-Position, Intensität und Fokus. Die untere Gerätehälfte ist in diesem Bildausschnitt nicht enthalten.

## Historische und technische Einordnung

Das Spiel wurde am 18. Oktober 1958 in Brookhaven vorgeführt. Die Mond- und Jupitervarianten kamen 1959 hinzu. Die heute verfügbaren Filme zeigen spätere Aufbauten. Der [Bericht von The Strong](https://www.museumofplay.org/blog/following-the-bouncing-ball-tennis-for-two-at-the-strong/) und [Higinbothams Aussage von 1976](https://www.bnl.gov/about/docs/higinbotham_deposition.pdf) dokumentieren nicht nachgetragene Änderungen am Schaltplan.

[TECHNIK.md](TECHNIK.md) erklärt das elektrische Ersatzmodell, den Abgleich am Filmbild, die Rechenverfahren und ihre Grenzen. Das Modell verwendet RC-Glieder, Ladungsteilung, Sättigung und Kontakte. Unbekannte Abgleichwerte und Schaltzeiten sind ausgewiesen. Die Gerätesymbole sind vollständig als SVG gezeichnet. Die Bilder im Archiv sind historische Belege und Vergleichsmaterial.

## Material

- William Hunter, [Tennis for Two – The Original Video Game](https://www.youtube.com/watch?v=6PG2mdU_i8k), 2007. [Quellen- und Lizenznachweis](https://commons.wikimedia.org/wiki/File:Tennis_for_Two_-_The_Original_Video_Game.webm), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Aus dem Film stammen die ausgeschnittenen Einzelbilder und die für Web Audio bearbeiteten Tonproben. [Schnittliste und Bearbeitung](audio/README.md).
- [Brookhaven National Laboratory](https://www.bnl.gov/about/history/firstvideo.php), Schaltzeichnung EH1-900-1-3 und [DuMont-Aufnahme](https://commons.wikimedia.org/wiki/File:Tennis_For_Two_on_a_DuMont_Lab_Oscilloscope_Type_304-A.jpg).
- [MEGA – Museum of Electronic Games & Art](https://www.m-e-g-a.org/research-education/research/t42-tennis-for-two/), T42, 2011. Gerätefoto und gekennzeichnete Standbilder aus den beiden Dokumentationen des Nachbaus. Die vollständigen Filme sind im Archiv verlinkt.
- Der Nachweis der Quellen und Bearbeitungen gilt für die jeweils genannten Inhalte. Für die historischen Fotos und Pläne wird hier keine pauschale freie Lizenz vergeben.

## Entwicklung

HTML, CSS und JavaScript liegen getrennt. Es werden keine Bibliotheken oder Schriften aus dem Netz geladen. Die einzigen Netzwerkziele sind manuell aufgerufene Quellenlinks. Für die automatisierten Rechentests wird Node.js benötigt.

~~~sh
node --test tests/*.test.cjs
~~~

| Datei | Aufgabe |
|---|---|
| index.html, style.css, finish.css, app.js | Oberfläche, Eingaben, Zeitschritt und Spielmodi |
| bench.svg, texture.svg | Holzmaserung und Oberflächentextur |
| physics.js | Spannungsgleichungen, Kondensatoren und Relais |
| ai.js | Reaktionszeit, Flugbahnprognose und Schlagwahl |
| instrument.js, controls.js, display.js | SVG-Geräte, Bedienelemente, Signalkopplung und Röhre |
| circuit.js, circuit.css | Messplatz und Schaltzeichnung |
| sound.js, audio/ | Überlappende Aufnahmen, eingebettete MP3-Daten und Einzeldateien |
| archive.html, archive.css, archive.js, archive/ | Ausstellung, Messbildvergleich, Abbildungen und Belege |
| analyse.html, analyse.css | Gesamtanalyse und redaktioneller Quellenvergleich |
| tools/build_dist.py | FTP-Verzeichnis und ZIP mit Inhaltsprüfung |
| tools/extract_audio.py | Reproduzierbarer Tonschnitt aus einer lokalen Kopie des Films |
