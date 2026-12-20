# Tennis for Two · 1958

Eine spielbare Rekonstruktion des Brookhavener Tennisspiels für den Browser. Das Spielfeld besteht aus einem horizontalen Strich, dem Netz und einem Leuchtpunkt. Die Bewegung entsteht in einem Modell des analogen Rechners. Die grafische Hauptansicht folgt der Bildvorlage des späteren T42-Nachbaus mit Hameg HM 207.

## Sprache und Bedienung

Die Oberfläche startet auf Englisch. Über das Globussymbol oder **L** stehen 15 Sprachen zur Verfügung. Die Auswahl wird lokal gespeichert. Das Spiel pausiert während der Auswahl und läuft danach mit demselben Spielstand weiter. Auch Archiv, Gesamtanalyse, Bedienhilfen und Schaltungstexte sind lokal in allen 15 Sprachen verfügbar. Für die längeren Fachtexte und zahlreiche Beschriftungen wurden maschinelle Übersetzungen mit Argos-Translate-Modellen und CTranslate2 erstellt. Fachbegriffe und Zahlen bitte bei Bedarf mit der deutschen Fassung vergleichen. Über die Sprachmarkierung im Archiv lässt sie sich direkt aufrufen. Eigennamen, technische Kürzel und die aufgedruckten Originallegenden des Oszilloskops bleiben erhalten.

Auf dem Touchscreen auf der linken Hälfte des Handgeräts nach oben oder rechts ziehen, um den Winkel zu erhöhen. Kurzes Antippen links oder rechts vom Knopf korrigiert um ein Grad. Die rechte Hälfte löst den Schlag beim Berühren aus. Drehen und Schlagen funktionieren gleichzeitig.

## Start

Das [Projekt als ZIP herunterladen](https://github.com/enzocage/tennis-for-two-1958/archive/refs/heads/main.zip), vollständig entpacken und **index.html** in einem aktuellen Browser öffnen. Die Anwendung läuft offline ohne Installation oder Build-Schritt. Erst eine Eingabe erlaubt dem Browser, die Tonspur abzuspielen.

In der Vorführung startet ein Druck auf einen der beiden roten Taster einen eigenen Ballwechsel. Alternativ **Selbst spielen** wählen. Bei reduzierten Bewegungen im Betriebssystem beginnt das Spiel direkt in Aufschlagstellung.

| Eingabe | Spieler 1 | Spieler 2 |
|---|---|---|
| Winkel kleiner und größer | A und D | ← und → |
| Aufschlag oder Rückschlag | S | ↓ |

Den Drehknopf mit Maus oder Finger nach rechts oder oben ziehen, um den nächsten Schlag steiler zu stellen. Der Schlag ist freigegeben, sobald der Ball das Netz überquert. Die genaue Position in der eigenen Hälfte bestimmt ihr durch den Zeitpunkt des Tastendrucks. Ein Volley ist möglich. Im freien Spiel zu zweit zählt ihr die Punkte selbst.

- **Gegen KI** startet das Einzel links gegen den Computer rechts. Im freien Einzel werden gewonnene Ballwechsel gezählt. Unter **Einstellungen** stehen drei Spielstärken zur Wahl.
- **Drehtempo** regelt die Tastatur für beide Seiten von 10 bis 180 °/s. Der Standard ist 53 °/s. Der Browser merkt sich Tempo, KI-Stärke, Filmkorn und Strahlunruhe, wenn lokaler Speicher verfügbar ist.
- **Strahlunruhe** simuliert die 36-Hz-Umschaltung, den Netzbrumm und kleine Schwankungen der Ablenkung. Für ein ruhiges Bild „Stabiles Bild“ wählen und das Filmkorn auf „Statisch“ oder „Aus“ stellen.
- **Laborabgleich und Spielregeln** verändert Platzlänge, Netzhöhe und Schlagkraft. Die manuelle Variante hält nach dem zweiten Bodenkontakt, einem Netzfehler oder dem Aus an. Mit **R** geht es weiter.

- **F** schaltet Vollbild ein und aus. **Z** oder ein Klick auf das Glas vergrößert die Röhre.
- **R** legt einen neuen Ball bereit. **Aufschlag wechseln** tauscht die Seite.
- **Retro Sound** ist voreingestellt und mischt Sinustöne mit 5 % Originalton. **B** wechselt zum reinen Originalton und zurück. Die Taste mit der Sinuswelle leuchtet bei aktivem Modus rotorange. Die Auswahl wird lokal gespeichert.
- **M** schaltet den Spielton um. **H** öffnet die Hilfe.
- **Einstellungen** bietet Spiel zu zweit, einen Computergegner und eine Vorführung. Dort finden sich auch die Geräteansicht, Schwerkraft, Leuchtfarbe, Nachleuchten, Zeitlupe und der X-Y-Abgleich.
- **Schaltung** zeigt sieben Relaisgruppen, zehn Verstärkerausgänge und deren Verlauf. Eine Spule oder einen Messpunkt wählen, pausieren und die Schaltung in 10-ms-Schritten untersuchen. Die Zeichnung lässt sich verschieben und vergrößern.
- **Archiv** enthält die Gesamtanalyse aus der Word-Datei mit sechs Kapiteln und vier Tabellen, Quellen, Ausschnitte der Zeichnung, sechs offline abspielbare Hörproben und Links zum Film sowie eine interaktive Grafik mit den gemessenen Ballpositionen aus 45 Einzelbildern.

## Turnier mit Schiedsrichter

Mit **Turnier** oder **T** wechselt ihr zwischen freiem Spiel und einem Match über zwei Gewinnsätze. Wer allein spielt, wählt zusätzlich **Gegen KI**. Beim Wechsel des Gegners beginnt ein neues Match. Mit **T** endet das Turnier.

Die Zähltafel zeigt Punkte, Spiele, Sätze und das Aufschlagrecht. Auf 15, 30 und 40 folgen bei Gleichstand Einstand und Vorteil. Bei 6 : 6 entscheidet ein Tiebreak auf sieben mit zwei Punkten Abstand. Nach dem ersten Aufschlagfehler gibt es einen zweiten Versuch. Der Aufschlag muss zwischen Netz und Aufschlaglinie aufspringen. Beim ersten Rückschlag wartet ihr diesen Aufprall ab, danach sind Volleys erlaubt. Wer den Ball zweimal aufspringen lässt, verliert den Punkt.

Der Schiedsrichter pfeift, zeigt die letzte Flugbahn und erklärt seine Entscheidung. Den nächsten Ball legt er automatisch auf. Die Aufschlagseite startet mit dem roten Knopf. Auf die Zähltafel oder den Schiedsrichter tippen, um die Entscheidung in Ruhe anzusehen. Nach Matchende startet **Revanche** ein neues Spiel.

## FTP-Upload

[tennis-for-two-ftp.zip herunterladen](https://github.com/enzocage/tennis-for-two-1958/raw/refs/heads/main/tennis-for-two-ftp.zip) und entpacken. Dieses Paket entspricht dem Inhalt von `dist/`.

Den **Inhalt von [dist/](dist/)** in das gewünschte Webverzeichnis übertragen. Dort liegen `index.html` und die übrigen Dateien direkt nebeneinander. Die relativen Pfade funktionieren auch in einem Unterverzeichnis. Der Webserver braucht nur statische Dateien auszuliefern.

Nach Änderungen im Projektverzeichnis mit `python tools/build_dist.py` den Ordner aktualisieren. Das Skript erzeugt außerdem `tennis-for-two-ftp.zip` mit der Startseite direkt auf der obersten Ebene und vergleicht den Inhalt mit den Quelldateien.

## Gerät bedienen

Die Drehknöpfe reagieren auf Ziehen, Mausrad und Pfeiltasten nach Auswahl mit Tab. Beim Ziehen mit Umschalt wird die Verstellung feiner. Doppelklick setzt einen Regler zurück. Das Antippen der Buchsen verbindet oder trennt die jeweilige Leitung. Ein Klick auf INTENS. schaltet den Schirm aus oder ein. Der Rechner läuft dabei weiter.

Die Aufnahme des T42 mit dem Hameg dient als Vorlage für Gehäuse, Regler, Klemmen und Kabel. Unleserliche und doppelte Skalenangaben sind nach der [Anleitung des HM 207](https://www.manualslib.de/manual/765828/Hameg-Hm-207.html?page=6) korrigiert. Für das Spiel steht HOR. FREQ. auf EXT. In dieser Stellung übernehmen die zwei Ausgänge des Rechners die Ablenkung. Der Zeitbasis-Feinregler und die Synchronisierung wirken erst in einem internen Frequenzbereich. Falls die Spur verschwunden ist, unter **Einstellungen** das Oszilloskop neu abgleichen.

Als zweite Ansicht ist das obere Bedienfeld des DuMont 304-A aus der Archivaufnahme wählbar. Seine vier Regler steuern X- und Y-Position, Intensität und Fokus. Die untere Gerätehälfte ist in diesem Bildausschnitt nicht enthalten.

## Historische und technische Einordnung

Das Spiel wurde am 18. Oktober 1958 in Brookhaven vorgeführt. Die Mond- und Jupitervarianten kamen 1959 hinzu. Die heute verfügbaren Filme zeigen spätere Aufbauten. Der [Bericht von The Strong](https://www.museumofplay.org/blog/following-the-bouncing-ball-tennis-for-two-at-the-strong/) und [Higinbothams Aussage von 1976](https://www.bnl.gov/about/docs/higinbotham_deposition.pdf) dokumentieren nicht nachgetragene Änderungen am Schaltplan.

[TECHNIK.md](TECHNIK.md) erklärt das elektrische Ersatzmodell, den Abgleich am Filmbild, die Rechenverfahren und ihre Grenzen. Das Modell verwendet RC-Glieder, Ladungsteilung, Sättigung und Kontakte. Unbekannte Abgleichwerte und Schaltzeiten sind ausgewiesen. Die Gerätesymbole sind vollständig als SVG gezeichnet. Die Originalaufnahmen lassen sich im Archiv beim jeweiligen Anbieter aufrufen.

## Material und Medien

[QUELLEN.md](QUELLEN.md) dokumentiert Herkunft, Links und Rechtehinweise. Die Installation enthält selbst gezeichnete Vektorgrafiken, Messwerte, den aufbereiteten Text der bereitgestellten Gesamtanalyse und 13 eingebettete Tonaufnahmen des Brookhaven-Nachbaus aus William Hunters Film. [TON.md](TON.md) enthält Lizenz, Schnittliste und Bearbeitung. Die Pfiffe und die kurze Fanfare sind Teil des heutigen Turniermodus. Originalfotos, Zeichnungen, Filme und Hörstellen sind über das Archiv direkt bei den veröffentlichenden Stellen erreichbar. Online lässt sich auf Wunsch der externe YouTube-Player laden. Bei lokalem Start über `file://` führen direkte Links zum Anbieter.

## Entwicklung

HTML, CSS und JavaScript liegen getrennt. Es werden keine Bibliotheken oder Schriften aus dem Netz geladen. Erst die bewusste Auswahl einer externen Quelle oder des Videoplayers nimmt Verbindung zum Anbieter auf. Für die automatisierten Rechentests wird Node.js benötigt.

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
| sound.js, referee-audio.js | Geräteaufnahmen und separat erzeugte Schiedsrichtersignale |
| scoring.js, referee.js, referee-panel.js, referee.css, umpire.svg | Zählung, Entscheidungen und grafische Erklärung |
| archive.html, archive.css, archive.js | Ausstellung, Messbildvergleich, Abbildungen und Belege |
| analyse.html, analyse.css | Gesamtanalyse und redaktioneller Quellenvergleich |
| tools/build_dist.py | FTP-Verzeichnis und ZIP mit Inhaltsprüfung |
