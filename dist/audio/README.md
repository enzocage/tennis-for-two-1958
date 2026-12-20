# Tonprotokoll

Die 13 MP3-Ausschnitte stammen aus dem mitgelieferten Film
[Tennis for Two – The Original Video Game](https://www.youtube.com/watch?v=6PG2mdU_i8k)
von William Hunter (2007), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tennis_for_Two_-_The_Original_Video_Game.webm)
dokumentiert Urheber, Lizenz und die Brookhaven-Rekonstruktion. Das hörbare Gerät
gehört zu diesem Nachbau. Eine Tonaufnahme der Aufführung von 1958 liegt hier
nicht vor. In den beiden mitgelieferten MEGA-Filmen liegt Musik über dem
Geschehen. Für die kurzen, freistehenden Kontakte eignet sich Hunters Film besser.

## Schnittliste

Die Zeitangaben beziehen sich auf die dekodierte Tonspur der lokalen MP4-Datei.
Das Bild läuft in den untersuchten Sequenzen um etwa zwei Zehntelsekunden voraus.
Zum Vergleich wechselt der Ball bei etwa 7,45 s am Boden seine Richtung. Das
dazu passende Doppelgeräusch liegt bei etwa 7,66 und 7,69 s. Der Taster bewegt
sich im Bild um 9,4 und 12,35 s. Seine beiden hellen Anschläge sind um 9,64
und 12,56 s zu hören. Die Zuordnung beruht auf diesem zeitlichen Vergleich und
auf wiederkehrenden Impulsfolgen. Der Film enthält keine Einzelmikrofone für
die verschiedenen Relais.

| Datei | Anfang in s | Ende in s | Verwendung |
|---|---:|---:|---|
| paddle1.mp3 | 9,635 | 9,794 | Druck auf den Taster und Schaltfolge |
| paddle2.mp3 | 12,555 | 12,774 | Zweiter Druck und Schaltfolge |
| release1.mp3 | 9,801 | 9,918 | Rückkehr des Tasters, erste Aufnahme |
| release2.mp3 | 12,810 | 12,941 | Rückkehr des Tasters, zweite Aufnahme |
| cross1.mp3 | 7,012 | 7,252 | Seitenwechsel über dem Netz |
| cross2.mp3 | 8,725 | 8,917 | Seitenwechsel in Gegenrichtung |
| bounce1.mp3 | 7,657 | 7,841 | Bodenberührung |
| bounce2.mp3 | 26,621 | 26,796 | Zweite Bodenberührung |
| net.mp3 | 56,508 | 56,721 | Richtungsumkehr am Netz |
| reset.mp3 | 23,390 | 23,591 | Der Ball erscheint wieder auf der anderen Seite |
| switch.mp3 | 23,178 | 23,288 | Einzelkontakt als Ersatz für den Geräteschalter |
| detent.mp3 | 14,897 | 14,978 | Kurzer Impuls als Ersatz für eine Rastung |
| room.mp3 | 55,024 | 55,933 | Leises Raumgeräusch zwischen zwei Schaltvorgängen |

Die beiden letzten Bediengeräusche sind gestalterische Zuordnungen. Welche
Kontakte an diesen Stellen des Films tatsächlich schalten, ist unklar.
Die Aufnahme belegt kein Geräusch eines Hameg-Bedienelements.

## Bearbeitung und Wiedergabe

Beide Kanäle sind nahezu identisch. Für die Ausschnitte wurden sie zu gleichen
Teilen gemischt, mit einem Hochpass bei 110 Hz (Raumton 50 Hz) gefiltert,
an den Rändern ein- und ausgeblendet und mit 44,1 kHz und 160 kbit/s als
Mono-MP3 kodiert. Es gibt keine künstlich erzeugten Schlagtöne.

Der Taster und die anschließende Relaisgruppe sind in einer einzigen Aufnahme
zu hören. Der erste helle Anschlag hat eine Resonanz um 3,1 kHz. Rund 12 ms
später tritt eine tiefere Gruppe um 1 kHz hinzu. Bei einem wirkungslosen
Druck spielt die Simulation nur den Anfang ab. Bei einem gültigen Schlag
schließt der Rest der Aufnahme mit einer Überblendung von 3 ms an. Das ist
eine zeitliche Näherung. Die tatsächliche Loslasszeit bestimmt die Eingabe.
Wiederholte Ereignisse verwenden abwechselnde Aufnahmen. Das Raumgeräusch
lässt sich als leise Schleife mit 130 ms Überblendung zuschalten.

Die Datei `sound.js` enthält dieselben MP3-Daten ohne die ID3-Kopfzeilen. So
kann der Browser sie direkt von der Festplatte ohne Server laden. Die Dateien
in diesem Ordner behalten Urheber- und Lizenzangaben. Wer das Projekt mit der
lokalen Filmdatei, Python ab Version 3.10 und FFmpeg samt libmp3lame im
Projektordner neu aufbauen möchte, kann dort `python tools/extract_audio.py`
ausführen. Das Skript ersetzt diese Ausschnitte und die im Skript markierten
Audiodaten. Die Filmdatei bleibt unverändert.
