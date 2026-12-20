# Tennis for Two · Der Analogrechner im Modell

Bei einem Aufschlag von links mit der Einstellung 37 erreicht der Ball in der Erdvariante nach 1,077 Sekunden das Netz. Er steht dann 0,230 Feldhälften über dem Boden, die Netzkante liegt bei 0,140. Nach 1,420 Sekunden trifft er den Boden. Ohne Rückschlag erreicht er bei 2,493 Sekunden die rechte Feldgrenze. Diese Zahlen sind Ergebnisse der Simulation. Sie erlauben, die Umsetzung nachzuprüfen.

## Welche Unterlagen den Ausschlag geben

1. [Brookhaven, Tennis Programming, EH1-900-1-3](https://www.bnl.gov/about/docs/videogameschematic2.jpg). Das Blatt entspricht der gelieferten Datei `schaltplan.png`. Es zeigt die Operationsverstärker, die Kontakte des Spielrechners und die Signalauswahl zum Oszilloskop. Die Nummer im Dateinamen des Labors ist gegenüber der Zeichnungsnummer vertauscht.
2. [Brookhaven, elektronische Umschaltung, EH1-900-2-3](https://www.bnl.gov/about/docs/videogameschematic1.jpg). Dieses zweite Blatt erklärt, wie eine einzige Röhre abwechselnd Ball, Boden und Netz zeichnet.
3. [W. A. Higinbotham, BNL Tennis Game, 29. April 1976, S. 1–2](https://www.bnl.gov/about/docs/higinbotham_deposition.pdf). Der Entwickler nennt fehlerhafte Kontaktstellungen, eine fehlende Verbindung und die Korrektur von 3C zu 4C. Er erläutert den Aufschlag, die Verriegelung, die Schaltfolge und die zehn Verstärker des Röhrenrechners.
4. [W. A. Higinbotham, The Brookhaven TV-Tennis Game, S. 1–2](https://www.bnl.gov/about/docs/higinbotham_notes.pdf). Hier beschreibt er die Bereitschaftsposition, die Luftreibung, den Energieverlust beim Aufprall und die spätere Mond- und Jupitervariante.
5. [Brookhaven National Laboratory, The First Video Game?](https://www.bnl.gov/about/history/firstvideo.php). Historischer Rahmen und Einordnung des ursprünglichen 5-Zoll-Bildschirms.
6. [MEGA, T42 – Tennis for Two](https://www.m-e-g-a.org/research-education/research/t42-tennis-for-two/). Der 2011 fertiggestellte Nachbau dokumentiert unter anderem den Rückprall am Netz, die Freigabe des Gegners und den Aufschlag nach einem Ballwechsel.
7. Mitgelieferter Film `Tennis for Two - The Original Video Game.mp4`, 320 × 240 Pixel. Für den Abgleich wurden die jeweiligen Zeitstempel im lokalen Film verwendet. Das Aufnahmedatum und der exakte Abgleich des gefilmten Geräts sind aus diesen Bildern allein nicht abzuleiten.

**Aussagekraft.** Das Programm berechnet ein elektrisches Ersatzmodell mit idealisierten Verstärkern, realen RC-Zeitkonstanten, Ladungsteilung und ereignisgesteuerten Relais. Die erhaltenen Zeichnungen stimmen nach Aussage des Entwicklers an einigen Stellen nicht mit dem funktionierenden Gerät überein. Für eine bauteilgenaue Nachbildung fehlen unter anderem die endgültige Verdrahtung, die Abgleichwerte und die Schaltschwellen der empfindlichen Relais. Die hier gewählten Ergänzungen stehen im Folgenden.

## Vom Verstärker zur Ballposition

Im Modell entsprechen die Indizes von `amps` und `relays` den Kennzeichnungen im Schaltplan. Spannungen sind in Volt angegeben. Eine Längeneinheit ist die halbe Feldbreite. Die Zeit läuft in Sekunden. Das Vorzeichen der Geschwindigkeit ist gegenüber dem Eingang des invertierenden Ortsintegrators umgekehrt.

| Ausgang | Funktion im Modell | Grundlage |
|---|---|---|
| A1 | Vertikale Geschwindigkeitsstufe mit konstantem Schwerkraftstrom | Zeichnung und Aussage von 1976 |
| A2 | Vertikale Position, beim Aufschlag auf 0 V geklemmt | 1 MΩ und 1 µF |
| A3 | −A2, Höhenprüfung im Moment der Netzquerung | Inverter mit Verstärkung −1, Schaltschwelle rekonstruiert |
| A4 | −10 · (A2 + 12,75 V), Bodenkontakt bei Nulldurchgang | Zwei Eingänge mit je 0,1 MΩ und 1 MΩ Rückkopplung, Abgleich geschätzt |
| A5 | −A7, Auswahl der berechtigten Seite | Schlagverriegelung |
| A6 | Horizontale Geschwindigkeitsstufe | Ladung am geschalteten Kondensator |
| A7 | Horizontale Position | 1 MΩ und 1 µF |
| A8 | +75 V − A7 | Rechter Feldrand |
| A9 | −75 V − A7 | Linker Feldrand |
| A10 | −A7, Nulldurchgang an der Feldmitte | Mittelpunktkontakt |

Die Ausgangsspannungen sind auf ±100 V begrenzt. Die Schaltung überträgt die Rechnersignale laut Higinbotham über eine Abschwächung von 50 zu 1 an die Ablenkverstärker des Oszilloskops. Die Feldenden bei ±75 V entsprechen damit ±1,5 V am Eingang. Brennfleck, Nachleuchten und Bildlage sind Aufgaben der Anzeige. Die Werte in der Schaltungsansicht bleiben Spannungen vor der Abschwächung.

Die Koordinaten lauten `x = A7 / 75` und `y = (A2 + 12,75) / 75`. Der Boden liegt bei −12,75 V, die Netzoberkante bei −2,25 V und die Ausgangsposition bei A7 = ±64,5 V. Diese drei Abgleichwerte folgen näherungsweise aus dem Filmbild. So lässt sich A2 wie beschrieben auf 0 V klemmen und der Ball steht sichtbar über dem Boden.

### Die beiden Integratorpaare

Die Rückkopplung von A1 und A6 enthält je einen geschalteten Kondensator mit 1 µF, einen ständig angeschlossenen mit 0,01 µF und einen Widerstand von 10 MΩ. Im freien Flug ergibt sich die Zeitkonstante `τ = 10 MΩ · 1,01 µF = 10,1 s`. Der Spannungsabfall über 10 MΩ erzeugt eine schwache lineare Dämpfung. In seiner Aussage von 1976 bezeichnet Higinbotham die horizontale Geschwindigkeit vereinfacht als konstant und nennt die kleinen RC-Glieder zur Unterdrückung von Schaltspitzen. Seine späteren Notizen erwähnen auch Luftwiderstand. Die Rechnung belässt den Parallelwiderstand im Stromkreis.

Für den Erdabgleich gelten vor der Sättigung die folgenden Gleichungen. Die Schreibweise verwendet MΩ, µF und Sekunden. Die Spannungen U₁ bis U₁₀ bezeichnen die Ausgänge A1 bis A10.

~~~text
dU₆/dt = −U₆/τ                         dU₇/dt = −U₆/(1 MΩ · 1 µF)
dU₁/dt = (795,4 V − U₁)/τ              dU₂/dt = −U₁/(1 MΩ · 1 µF)
~~~

Der Betrag der eingestellten Schwerkraftspannung beträgt im Modell 79,54 V. Das ergibt bei 1 MΩ etwa 79,54 µA. Die 795,4 V sind der mathematische Grenzwert eines unbeschränkten Verstärkers bei diesem Strom durch 10 MΩ. Die reale Begrenzung auf ±100 V bleibt aktiv. Am Scheitelpunkt entspricht der Strom einer Beschleunigung von rund 1,05 Feldhälften pro Quadratsekunde.

Der Rechenkern wertet pro Intervall die Exponentiallösung und ihr Zeitintegral aus. Für den Eingang U mit Grenzwert B und Schrittweite h gilt

~~~text
ΔU = (U − B) · (exp(−h/τ) − 1)
Fläche unter U = B · h − τ · ΔU
~~~

Die negative Fläche, geteilt durch die RC-Zeit der Ortsstufe, liefert die Ortsänderung. Bei den horizontalen Stufen ist B null. Sättigung und Kontakte prüft die Simulation alle 0,5 ms. Die maximale zeitliche Verzögerung einer Grenzerkennung beträgt damit einen Rechenschritt. Der Rest einer unvollständigen Schrittweite geht ins nächste Bild ein. So bleibt der Ablauf unabhängig von der Bildwiederholrate.

### Wie der Drehknopf wirkt

Jedes Handgerät hat einen Schließer und ein Doppelpotentiometer von 2 × 50 kΩ. Die beiden Schleifer beeinflussen die horizontale und vertikale Vorladung gegensinnig. Für den Schleiferweg p von 0 bis 1 setzt die Simulation horizontal den Betrag `98 − 64p` V und vertikal `7 − 103p` V an. Das Vorzeichen der Horizontalspannung hängt von der Seite ab. Die Spannungsenden sind Modellwerte. Die zwei festen 5-kΩ-Abgleiche aus der Quelle sind über diese Endwerte und einen angenommenen Innenwiderstand von 1,25 kΩ berücksichtigt.

Zwischen 10 und 60 entsprechen die angezeigten Einstellungen näherungsweise dem Abflugwinkel in Grad. Die Randbereiche sind so abgebildet, dass am unteren Anschlag ein leichter Abwärtsschlag von etwa −4° möglich bleibt und am oberen Anschlag bei etwa 70,5° die Horizontalgeschwindigkeit erhalten bleibt. Eine historische Gradskala ist hierfür nicht belegt.

Die freie Kondensatorbank folgt dem Schleifer über die Zeitkonstante `[50 kΩ · p(1 − p) + 1,25 kΩ] · 1 µF`. In Bereitschaft wird vollständige Vorladung angenommen. Beim Schlag teilt jeder 1-µF-Kondensator seine Ladung mit den dauerhaft angeschlossenen 0,01 µF. Die Ortsstufen behalten ihre Werte. Ein Dreh am Regler beeinflusst den nächsten Schlag und lässt die laufende Bahn unverändert.

## Kontakte und Rückprall

| Gruppe | Modellfunktion | Dauer oder Auslösung |
|---|---|---|
| Ry1 | Rastmechanismus und gemeinsam betätigte Kontaktgruppen der zwei Speicherbänke | Umschaltung beim gültigen Schlag, Richtungswechsel auch bei Netzfehler |
| Ry2 | Klemmt die Position beim Stopp und in Bereitschaft | Freigabe beim Aufschlag |
| Ry3 | Kehrt die auf A1 wirkende Speicherladung am Boden um | 24 ms |
| Ry4 | Kehrt die auf A6 wirkende Speicherladung am Netz um | 24 ms |
| Ry5 | Kurzer Prüfimpuls beim Durchgang durch die Feldmitte | 20 ms |
| Ry6 | Stoppsignal beider Endkontakte | 75 ms |
| Ry7 | Auswahl des rechten oder linken Handgeräts aus dem Vorzeichen der Position | Freigabe durch den Spielzustand zusätzlich verriegelt |

Die Impulsdauern sind Schätzungen für die Simulation. Die historische Zeichnung nennt keine belastbaren Anzugs- und Abfallzeiten. Die tatsächliche Kontaktänderung beginnt im Modell mit der Schwellenerkennung. Die separate Anzeige kann auch Impulse erfassen, die zwischen zwei Monitorbildern liegen. Die mechanischen Geräusche sind eine eigene Tonspur.

**Boden.** Über 10 kΩ folgt ein 10-µF-Kondensator der Spannung an A1 mit 0,1 s Zeitkonstante. Beim Kontakt wird er umgepolt parallel zur bisherigen Kapazität geschaltet. Unmittelbar nach dem Umschalten gilt näherungsweise `U₁′ = (1,01 U₁ − 10 Uᵣ) / 11,01`, mit Uᵣ als zuletzt gespeicherter Spannung. Während der Kontakt geschlossen ist, steigt die wirksame Kapazität auf 11,01 µF. Wegen des Ladeverzugs hängt der Energieverlust von der vorangehenden Bahn ab. Bei zu kleiner Aufwärtsladung unter 1,5 V wird der Ball auf Bodenniveau weitergeführt. Das verhindert hochfrequentes Kontaktflattern im Grenzfall.

**Netz.** Beim ersten Durchgang durch die Mitte prüft die Schaltung die Höhe. Unterhalb oder genau auf der Oberkante kehrt sie nur A6 um. Die schwer lesbare Kapazität bei Ry4 wird mit 5 µF angesetzt. Bei gleicher Vorladung mit umgekehrter Polarität ergibt sich `U₆′ = U₆ · (1,01 − 5) / (1,01 + 5)`. Der Ball fliegt mit rund 66 % des horizontalen Geschwindigkeitsbetrags zurück. A1 und A2 laufen unverändert weiter.

**Widersprüche im Plan.** Die Beschriftung „Net Height“ neben A4, Higinbothams Hinweis auf A4 als Bodenfühler und die Verteilung der Kontakte lassen mehrere Lesarten zu. Hier geben die Kontakte Ry3A/B am Vertikalkanal und Ry4A/B am Horizontalkanal den Ausschlag. A3 prüft die Höhe zusammen mit dem Mittelpunktimpuls, A4 übernimmt den Boden. Die Auswahl der Schlagseite, die fehlende Stoppverbindung und die Verriegelung nach einem Netztreffer sind funktional ergänzt. Ein einzelnes sichtbares Ry1 fasst die parallel betätigten Kontaktpaare zusammen.

**Spielende.** Der Gegner kann einen gültigen Ball schon über dem Boden oder nach einem bzw. mehreren Bodenkontakten retournieren. Die Schaltung zählt keine Punkte. Nach einem nicht erwiderten Schlag erhält der letzte Schläger den Aufschlag, nach einem Netzfehler die Gegenseite. Dies orientiert sich am Nachbau von MEGA. Die 0,65 s Pause am Feldrand erleichtert die Beobachtung und lässt sich durch einen berechtigten Aufschlag abkürzen.

**Laborabgleich.** Bei 80 bis 110 % Platzlänge verschieben sich die Endkontakte und der Aufschlagpunkt proportional. Die Einheit von 75 V pro nomineller Feldhälfte bleibt konstant. Der Höhenvergleich des Netzes folgt demselben Einstellbereich für die Höhe. Die Schlagkraft zwischen 80 und 100 % skaliert beide Vorladespannungen. Der mögliche Abschlag kann bei geringer Ladung und hohem Netz zu flach sein. In der zusätzlichen manuellen Spielvariante der Gesamtanalyse sperren der zweite Bodenkontakt, das Aus oder ein Netzfehler beide Handgeräte bis zum Neustart. Nach einem Netztreffer bleibt der Rückprall 220 ms lang sichtbar.

**Computergegner.** Er rechnet die Flugbahn in einer separaten Kopie mit den aktuellen Spannungen und der Ladung des Rückprallkondensators voraus. An das laufende Gerät gibt er nur den Winkel und den Tastendruck für rechts weiter. Die drei Spielstärken ändern unter anderem die Reaktionszeit (380, 240 oder 130 ms), die Drehgeschwindigkeit und die Streuung bei der Winkelwahl. Nur dieser moderne Spielmodus zählt die gewonnenen Ballwechsel.

## Abgleich am Filmbild

Die Nahaufnahme ab etwa 23,3 s zeigt eine Grundlinie von ungefähr x = 49 bis 288 Pixeln bei y = 173 Pixeln. Das Netz steht bei x ≈ 165, seine Oberkante bei y ≈ 156. Der ruhende Ball bei etwa x = 267 und y = 152 liefert den Ansatz für die Ausgangslage. Für die Rechnung wurden 119 Pixel pro Feldhälfte, `x = (Spalte − 165)/119` und `y = (173 − Zeile)/119` verwendet. Geringe Asymmetrie und Perspektive der Aufnahme bleiben erhalten.

Für die Bahnvermessung wurden pro Einzelbild Kanalwerte des hellen, bläulichen Leuchtpunkts ausgewertet. Das Maximum von `Blau − 0,55 · Rot + 0,5 · Grün` wurde nach Gaußglättung mit 13 × 13 Pixeln und σ = 3 Pixeln gesucht. Die helle Grundlinie und das Netz erhielten geringeres Gewicht. Die Bildzeit beträgt im lokalen Film `Bildnummer · 1001 / 30000` Sekunden, beginnend mit Bild 0. Doppelte Bilder wurden beibehalten. Die 45 Messpunkte des Referenzbogens stehen direkt in `tests/physics.test.cjs`.

Die Ausgleichsrechnung verwendet für die Zeit seit Beginn eines Fensters die Größen `u = τ(1 − exp(−t/τ))` und `v = τ(t − u)`. Dann sind `x = x₀ + vₓ₀u` und `y = y₀ + vᵧ₀u − gv` linear in den zu schätzenden Koeffizienten. In der folgenden Tabelle ist g für jedes Fenster frei geschätzt. Die letzte Spalte zeigt die verbleibende vertikale Abweichung bei festem g von rund 1,05 und pro Fenster neu angepasstem Startzustand.

| Filmausschnitt in s | Messpunkte | g in Feldhälften/s² | Vertikaler RMS-Fehler in Pixeln |
|---|---:|---:|---:|
| 24,86–26,40 | 45 | 1,049 | 1,7 |
| 28,18–29,28 | 33 | 1,165 | 1,6 |
| 29,88–31,12 | 37 | 1,178 | 1,8 |
| 31,54–32,85 | 37 | 1,129 | 1,1 |
| 33,50–34,65 | 35 | 1,024 | 1,2 |
| 40,33–41,75 | 43 | 1,013 | 2,0 |
| 43,19–44,40 | 36 | 1,055 | 1,8 |

Der Referenzbogen beginnt mitten im Austausch. Die angepassten Anfangswerte sind x = −0,557, y = 0,226, vₓ = 0,939 und vᵧ = 0,700. Nach Einsetzen der vier Anfangsspannungen in das Spielmodell beträgt die quadratische Mittelabweichung über die 45 Punkte 3,44 Pixel horizontal und 1,73 Pixel vertikal. Dieser Test prüft die Nachrechnung der Kalibrierdaten. Er ist keine unabhängige Messung am Gerät von 1958.

**Grenzen des Vergleichs.** Manche flachen Rückschläge nach links erreichen im Film geschätzt über zwei Feldhälften pro Sekunde. Bei ±100 V Ausgang, 1 s Integrationskonstante und 75 V je Feldhälfte liegt die rechnerische Obergrenze des Erdabgleichs bei 1,33. Die Simulation behält die dokumentierten Nennwerte bei. Unterschiedliche Abgleiche, Kameraperspektive, Nachleuchten und wiederholte Einzelbilder erschweren den Vergleich. Die Messung liefert weder eine eindeutige historische Trimmpotistellung noch belastbare Aussagen über die Streuung einzelner Bauteile.

## Schwerkraft und Zeitmaßstab

Für 1958 gilt der Erdabgleich. Die Zusatzvarianten von 1959 sind als solche belegt. Ihre Widerstandswerte und ihr genauer Abgleich sind unbekannt. Die Simulation verändert den Leitwert der Ortsintegratoren um den Faktor k und den Schwerkraftstrom um den Faktor g/k. Das Produkt ergibt die gewählte Beschleunigung. Die alternativen Leitwerte halten die Aufschläge spielbar und innerhalb eines sinnvollen Ablenkbereichs. Der Dämpfungswiderstand bleibt bei 10 MΩ.

| Variante | Relative Beschleunigung g | Verstärkung k der Ortsstufen | Relativer Schwerkraftstrom |
|---|---:|---:|---:|
| Erde | 1 | 1 | 1 |
| Mond | 0,165 | 0,55 | 0,30 |
| Jupiter | 2,53 | 1,50 | 1,687 |

Diese Parameter sind eine heutige Modellwahl. Ein Wechsel während des Fluges ändert augenblicklich die Steigung der Bahn. Bei vielen steilen Mondvolleys kann der vertikale Ausgang in die Sättigung laufen. Ein flacherer Schlag bringt den Ball wieder ins Sichtfeld. Zeitlupe verändert nur die Geschwindigkeit, mit der die Modellzeit fortschreitet.

## Vom Schalter zum Leuchtpunkt

Das Spiel verwendet die X-Y-Ablenkung. Die Feldgrenzen von ±75 V ergeben nach Teilung durch 50 eine Spannweite von 3 V. Die Hameg-Anzeige ist auf 6 cm Feldbreite eingestellt. Die vertikale Skala steht bei 0,5 V pro Zentimeter. Für die X-Verstärkung ist der relative Regelbereich 2 zu 1 nachgebildet. Der DuMont-Ausschnitt hat eine eigene grafische Skalierung. Er zeigt die vier Schirmregler des Fotos. Die Elektronik beider Röhrengeräte ist ein Funktionsmodell.

Für den Bildumschalter verwenden wir die von [Brookhaven](https://www.bnl.gov/about/history/firstvideo.php) genannten 36 Hz. [Higinbothams spätere Notizen](https://www.bnl.gov/about/docs/higinbotham_notes.pdf) sprechen auf Seite 2 gröber von einigen hundert Schaltvorgängen pro Sekunde. Eine genaue Taktmessung am Gerät von 1958 fehlt. Für die Simulation erhält jedes der drei Signale ein Drittel des Zyklus. Die Schaltungsansicht zeigt die einzelnen Phasen. Im X-Y-Betrieb berechnet der Hauptschirm für Boden, Netz und Ball getrennte Helligkeitsverläufe.

**Flackern.** Für jeden der drei um je 1/108 s versetzten Kanäle löst `CRT.exposure` die Gleichung `τ · dL/dt = Anregung − L` im periodischen Gleichgewicht. Die Anregung ist während eines Drittels der Periode eins und sonst null. Mit `τ = 24 ms / ln(10)` fällt der freie Anteil in 24 ms auf ein Zehntel. Das Integral über das jeweilige Bildintervall mittelt die Lichtabgabe auch bei wechselnder Bildrate. Nach Normierung und Gammakorrektur begrenzt die Darstellung den Kontrast des Flackerns auf der Leuchtspur. Helligkeit und Rhythmus auf dem Monitor hängen zusätzlich von dessen Bildrate ab.

**Strahlunruhe.** Das Modell nimmt 50 Hz Einstreuung für den Hameg-Nachbau und 60 Hz für den DuMont an. Die über das Bildintervall gemittelten Sinusschwingungen verschieben den Strahl. Die doppelte Frequenz der gleichgerichteten Versorgung moduliert die Verstärkung. Interpolierte Rauschwerte bilden schnelle Störungen und langsame Drift nach. Die Amplituden sind Schätzungen unterhalb einer Strichbreite. Messdaten der Originalröhre fehlen. Die Störung verändert ausschließlich die Darstellung. „Stabiles Bild“ schaltet sie und das Flackern ab. Das bewegte oder statische Filmkorn ist ein unabhängiger Effekt. Die zusätzliche zweistufige Leuchtspur mit 75 und 350 ms greift die Gesamtanalyse auf und ist eine gestalterische Variante.

Bei Wechselspannungskopplung wird ein Hochpass erster Ordnung mit angenommener unterer Grenzfrequenz 3 Hz je Achse gerechnet. Die Schaltung wird mit 64 Stützstellen pro Zeitfenster abgetastet. Der Anfangswert des Kondensators wird so bestimmt, dass seine Spannung am Ende einer vollständigen Periode wieder den Anfangswert erreicht. Der Ball bleibt während dieser kurzen Rechnung an seiner aktuellen Stelle. Die interne Zeitbasis des Hameg verwendet sieben Frequenzbereiche von 10 Hz bis 500 kHz und eine angenäherte Synchronisierung. Die drei Buchsen für Masse, externe Synchronisation und Y-Signal schalten virtuelle Messleitungen. Das Umschalten des Netzschalters überspringt die Aufheizzeit.

Für die kurze Nachleuchtdauer dient P1 als Referenz. [Hewlett-Packard, Application Note 115, Tabelle 3-1](https://hpmemoryproject.org/an/pdf/an_115.pdf#page=12) nennt 24 ms für den Abfall auf 10 % und 48 ms für 1 %. Im Modell fällt die Leuchtdichte exponentiell, für die Anzeige folgt eine näherungsweise Gammakorrektur mit 2,2. Der voreingestellte Modus „Filmspur“ überlagert zusätzlich bis zu etwa einer halben Sekunde der vorherigen Bewegung. Das entspricht einem Kameraeffekt und dient der Lesbarkeit. Auch der Leuchthof und die Reflexionen sind grafisch angenähert.

Die Skalen folgen der [HM-207-Bedienungsanleitung](https://www.manualslib.de/manual/765828/Hameg-Hm-207.html?page=6). Die Buchse für Masse befindet sich in der unteren Reihe neben dem Vertikaleingang. Das linke Bedienelement darüber steuert die Y-Position. An der Aufnahme der T42-Replik waren mehrere Ziffern doppelt oder nicht lesbar. Auf dem rechten Drehknopf gilt die Funktion VERNIER. Die Gradmarken und die Beschriftung der Handgeräte sind ergänzt.

## Schiedsrichter und Spielgrenzen

Im optionalen Turnier arbeitet ein eigener Beobachter mit den Zeitpunkten für Schlag, Boden, Netz und Feldgrenze der laufenden Schaltung. Die Grafik zeichnet die gespeicherte Bahn des letzten Schlags mit den exakten Kontaktpunkten. Die Höhe wird zur besseren Lesbarkeit je Flugbahn skaliert. Kontaktpunkte werden direkt aus dem Ereignis übernommen, Zwischenpunkte etwa alle 22 ms aufgezeichnet.

Die [ITF-Regeln](https://www.itftennis.com/media/7221/2026-rules-of-tennis-english.pdf) liefern die Zählweise, den Wechsel des Aufschlags und das Verhältnis der Aufschlaglinie zur Feldhälfte (21 zu 39 Fuß). Der Aufschlag muss in der gegnerischen Hälfte bis einschließlich dieser Linie aufkommen. Die Seitenansicht bildet nur die Länge ab. Diagonales Aufschlagfeld, Fußfehler und Seitenwechsel der Personen bleiben außerhalb des Modells. Die Netzschaltung kennt nur Durchgang und Rückprall. Ein Netzroller mit Wiederholung des Aufschlags ist damit nicht erkennbar. Ein langer Ball ohne Bodenkontakt bis zur Endspannung zählt als Aus. Ein bereits im Feld aufgesprungener Ball gilt an der Grenze als nicht mehr erreichbar. Ein zu früh retournierter Aufschlag gibt dem Aufschläger den Punkt.

Nach der Entscheidung hält die Simulation kurz an und setzt anschließend auf die vom Zählwerk bestimmte Seite zurück. Die moderne Schiedsrichterfunktion arbeitet mit zwei Gewinnsätzen, Vorteil und Tiebreak. Während der Vorführung und im freien Spiel bleibt sie ausgeschaltet. Pfeife und Fanfaren entstehen im Browser. Die Taster, Relais und der Raumklang stammen aus 13 Tonproben des Brookhaven-Nachbaus. Das [Tonprotokoll](TON.md) beschreibt Schnitt, Lizenz und Wiedergabe. Sechs dieser Ausschnitte lassen sich im Archiv direkt anhören.

## Nachprüfen

Im Projektordner startet der folgende Befehl die Tests mit Node.js. Das Spiel selbst benötigt Node.js nicht.

~~~sh
node --test tests/*.test.cjs
~~~

Die Tests prüfen unter anderem die geschlossene RC-Lösung, Ladungsumschaltung, Seitensperre, Netz- und Bodenkontakt, beide Endkontakte, den Filmabgleich, die Bildratenunabhängigkeit, 93 Aufschläge mit unterschiedlichen Reglerstellungen und drei Ballwechsel mit je 32 Schlägen. Zusätzliche Tests prüfen die KI, den Laborabgleich, die manuelle Sperre, den Helligkeitsverlauf und die Strahlunruhe. Das Modell bildet weder individuelle Röhrenkennlinien und Spulenströme noch Kontaktprellen, die Netzteilschaltung oder die vollständige Transistorschaltung des Multiplexers ab.
