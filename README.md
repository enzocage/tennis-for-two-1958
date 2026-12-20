# Tennis for Two · 1958

<p align="center">
  <a href="https://enzocage.de/code/tennis4two/">
    <img src="assets/play.svg" width="640" alt="▶ PLAY Tennis for Two in your browser">
  </a>
</p>

Two players, one glowing dot and a net. Turn the dial to aim, then press the red button to hit. The moment you press it determines **where** you make contact. Try a low shot just past the net, then catch the return early and send it high.

This browser reconstruction of Brookhaven National Laboratory’s 1958 exhibit lets you play on an oscilloscope, trace a shot through an analog computer and compare its flight with footage of a working replica. Play with a friend on one screen, challenge the computer or watch a demonstration.

[How to play](#how-to-play) · [Tournament](#tournament) · [Settings](#settings) · [Oscilloscope](#oscilloscope) · [Circuit](#circuit) · [Archive](#archive) · [Historical analysis](#historical-analysis) · [Sources](#sources-and-media) · [FTP and development](#ftp-and-development)

## Screenshots

Select any screenshot to view it at full resolution.

| Hameg HM 207 · Two controllers | DuMont 304-A · Against the computer |
|:---:|:---:|
| [![Green ball trace on the Hameg between two wired hand controllers](assets/screenshots/hameg.jpg)](assets/screenshots/hameg.jpg) | [![Blue-white trace on the DuMont with the AI controlling the right dial](assets/screenshots/dumont.jpg)](assets/screenshots/dumont.jpg) |
| **Close-up · Ball in flight** | **Tournament · Second serve** |
| [![Magnified circular screen with a green phosphor trail above the court](assets/screenshots/zoom.jpg)](assets/screenshots/zoom.jpg) | [![Scoreboard and umpire showing where a short serve landed](assets/screenshots/tournament.jpg)](assets/screenshots/tournament.jpg) |
| **Relay bank · Live measurements** | **Schematic · Analog computer** |
| [![Seven relay housings, amplifier readings and the ball height graph](assets/screenshots/relays.jpg)](assets/screenshots/relays.jpg) | [![Circuit drawing with selectable sections and live voltage readings](assets/screenshots/schematic.jpg)](assets/screenshots/schematic.jpg) |
| **Archive · A ball of light** | **Film comparison · 45 measurements** |
| [![Archive introduction with an illustrated five-inch display](assets/screenshots/archive.jpg)](assets/screenshots/archive.jpg) | [![Measured ball positions plotted against the calculated trajectory](assets/screenshots/trajectory.jpg)](assets/screenshots/trajectory.jpg) |

## How to play

**[Play online](https://enzocage.de/code/tennis4two/)** or [download the project ZIP](https://github.com/enzocage/tennis-for-two-1958/archive/refs/heads/main.zip), extract everything and open **index.html** in a modern browser with JavaScript enabled. The game runs offline without installation or a build step. Audio starts after your first interaction.

Press either red button to take over the demo, or choose **Play**. With reduced motion enabled, the game starts ready to serve. The horizontal line is the ground. The short vertical line is the net. There are no visible rackets. Once the ball crosses the net into your half, you can hit it in the air or after one bounce. Tournament serves have a special rule.

| Action | Left player | Right player |
|---|---|---|
| Aim lower | A | ← |
| Aim higher | D | → |
| Serve or return | S | ↓ |

**Mouse and touch.** Drag the dial up or right to aim higher, down or left to aim lower. On a touchscreen, use the left half of each controller to aim. Tap just left or right of the dial center for a one-degree adjustment. Touch the right half to hit. You can aim and hit simultaneously.

**Free play.** Two players keep their own score. Choose **Vs AI** to play on the left while the computer aims and hits on the right. The game counts rallies won in solo play. Choose Easy, Medium or Hard in **Settings**. **Demo** lets the computer play both sides. **Switch serve** changes who starts the next rally.

| Key | Action |
|---|---|
| R | Prepare a new ball |
| Z | Zoom in or out, also available by tapping the glass |
| F | Toggle full screen where the browser supports it |
| T | Start or end a tournament |
| B | Switch between Retro Sound and the recorded replica sounds |
| M | Mute or unmute the game |
| H | Open the playing instructions |
| L | Open or close the language selector |

### Languages

The interface starts in English. Use the globe or **L** to choose English, German, Simplified Chinese, Spanish, French, Portuguese, Italian, Russian, Japanese, Korean, Arabic, Hindi, Turkish, Indonesian or Dutch. Language selection pauses play and preserves the score. The browser remembers your choice when local storage is available.

All 15 languages include the controls, help, circuit notes, archive and full analysis. Parts of the technical text and labels were translated with Argos Translate models and CTranslate2. Use the language badge in the archive to compare technical terms and figures with the German source. Proper names, technical abbreviations and printed instrument legends retain their original wording.

## Tournament

Choose **Tournament** or press **T** for a best-of-three singles match. Add **Vs AI** to play alone. Changing opponents starts a new match. Use the trophy or **T** again to return to free play. The umpire, scoreboard, whistle and victory fanfare are modern additions.

- **Serve.** The gold indicator marks the server. Press the red button. The serve must bounce in the marked box between the net and the service line. The receiver must wait for that bounce. Volleys are legal after the return.
- **Faults.** A first service fault gives you a second serve. A double fault costs a point. During a rally, return the ball before the second bounce.
- **Score.** Points advance through 15, 30 and 40. At 40–40 the score is deuce. Win two consecutive points from deuce to take the game. At six games each, the first player to reach at least seven tiebreak points with a two-point lead wins the set. Win two sets for the match.
- **Review.** After a whistle, the umpire draws the last flight, explains the call and sets up the next ball automatically. Select the scoreboard or umpire to examine the trajectory and set history at your own pace. Choose **Resume** to continue or **Rematch** after the match.

<details>
<summary>What the umpire’s calls mean</summary>

| Call | What happened |
|---|---|
| Into the net | The ball failed to clear the net. |
| Too short | The ball landed on your side. |
| Too long | The serve landed beyond the service line. |
| Out | The first bounce would be past the baseline. |
| Double bounce | The ball bounced twice before a return. |
| Missed return | The ball landed in and the receiver let it pass. |
| Too early | The receiver hit the serve before its first bounce. |
| Ball at rest | The ball stopped after landing. |

The score panel tracks points, games and sets. It identifies first and second serves, break points, set points, match points, advantage, tiebreaks and the winner.

</details>

## Settings

| Control | Options and effect |
|---|---|
| Game mode and umpire | Two players, Vs AI or Demo. Choose free play or a best-of-three match. |
| Dial speed | Both keyboard controls use 10–180° per second. **Default** restores 53° per second. |
| Instrument | Hameg HM 207 or the upper panel of the DuMont 304-A. Switching restores X–Y calibration. |
| Gravity | Earth (1958), Moon (0.165× Earth) or Jupiter (2.53× Earth). The latter two settings follow the 1959 exhibit. |
| Trace | Green as on the T42 replica or blue-white as seen on film. |
| Persistence | Film trace, short P1 decay or a two-stage 75 ms core and 350 ms tail. |
| Beam jitter | Simulate 36 Hz switching, mains hum and small deflection variations, or choose **Steady image**. |
| Film grain | Moving, Static or Off. Combine Static or Off with Steady image for a calmer display. |
| Time scale | Real time, half speed or one-tenth speed. |
| Calibration and rules | Adjust court length and net height from 80–110% and hit power from 80–100%. **Reset calibration** restores 100%. |

The calibration controls change reference voltages and the charge available to both controllers. Adjusting them sets up a new ball. At low power, a high net may be impossible to clear. In **Boundary · auto**, reaching the court boundary triggers a reset. In **2nd bounce · manual**, press **R** or **New ball** after a second bounce, net fault or out. The demo always resets automatically.

**Retro Sound** starts enabled. The left controller plays a pure 220 Hz sine tone and the right plays 440 Hz. Each tone ends at a zero crossing after a whole number of cycles. Replica recordings, including room sound, play at 5% of their usual amplitude (about −26 dB). The orange-red sine-wave button or **B** switches to the recordings alone at their usual level. The umpire and archive samples have independent levels. The browser can remember sound mode, dial speed, AI difficulty, film grain and beam jitter.

## Oscilloscope

The main panel follows the Hameg HM 207 seen in the later T42 replica. The case, knobs, terminals and cables are drawn in SVG. The [HM 207 manual](https://www.manualslib.de/manual/765828/Hameg-Hm-207.html?page=6) helped resolve duplicated or illegible scales in the reference image. The DuMont view reproduces the upper portion visible in the archive photograph, with X position, Y position, intensity and focus.

Drag a knob, use the mouse wheel or focus it with Tab and press the arrow keys. Hold Shift while dragging for fine adjustment. Double-click to reset a knob. Tap sockets to connect or disconnect leads and move them between inputs. Press **INTENS.** to switch the screen off or on. The computer keeps running with the display off.

<details>
<summary>Signal path, sockets and troubleshooting</summary>

| Control or socket | Function |
|---|---|
| INTENS. and FOCUS | Adjust brightness and spot sharpness. |
| X and Y position | Center the image horizontally and vertically. |
| X gain and Y sensitivity | Set the horizontal and vertical scale. |
| HOR. FREQ. | Select **EXT.** for play. The analog computer drives both axes directly in X–Y mode. |
| Time base, fine adjustment and SYNC. | Internal frequency ranges enable the sweep and synchronization controls, including source, polarity and level. |
| Horizontal DC and AC | DC provides direct deflection. AC suppresses the DC component. |
| Vertical input and coupling | Carry the computer’s vertical signal. The GD jumper grounds the input. GND is the common ground connection. |
| SYNC. EXT. | Connect the external 36 Hz clock. |

If the trace disappears, check power, intensity, connections, coupling and **EXT.**, then choose **Settings → Recalibrate scope**. This restores the X–Y setup independently of court calibration.

</details>

﻿
## Circuit

Open **Circuit** during a rally. Select an amplifier or relay to see the last six seconds of voltage or contact position, at one second per division. Choose **Pause**, then advance by **10 ms** at a time. **Hit 1** and **Hit 2** operate the controllers. To follow a bounce, watch A2 approach the ground threshold, then inspect Ry 3 and the reversal at A1.

**Relay bank** shows seven groups and ten amplifier outputs. Its transparent cases follow the replicas visible in [Hunter’s film at 00:38](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=38s) and [T42 at 02:12](https://www.youtube.com/watch?v=K11UE_SLoRI&t=132s). The layout is reconstructed. The lamps hold brief pulses for 160 ms so you can see them. Contact positions and graphs follow simulation time.

**Schematic** follows Brookhaven’s *Tennis Programming* drawing. Pan the sheet, zoom with the wheel or two fingers, reset to the whole drawing or jump to the vertical, horizontal, control and display sections. A dot marks a connected junction. At lower left, P.B. means push button, N.O. means normally open, N.C. means normally closed and **Shift Service** changes the server. The coupled switches at right represent display switching. The original drawing labels one contact Ry 3C. [Higinbotham corrected it to Ry 4C in 1976](https://www.bnl.gov/about/docs/higinbotham_deposition.pdf). The simulation marks the correction with an asterisk and retains the older relay list.

<details>
<summary>All seven relay groups and their contact functions</summary>

| Relay | Function | What to look for |
|---|---|---|
| Ry 1 | Stepping relay | Each accepted hit switches the auxiliary contacts that apply the prepared charges to both velocity stages. Position I sends the ball right and II sends it left. |
| Ry 2 | Starting position | Contacts 2A and 2B bridge the Y and X integrating capacitors to hold the ball before the serve. |
| Ry 3 | Ground bounce | Contacts 3A and 3B switch stored charge into the vertical branch, reversing the fall. Each bounce loses height. |
| Ry 4 | Net | If the ball reaches the center too low, 4A and 4B reverse horizontal motion. Gravity continues to act vertically. |
| Ry 5 | Center | A10 detects passage through the net plane. Only then does the height test decide whether the ball hits the net. |
| Ry 6 | Boundary | Diodes combine the A8 and A9 limit signals. At the nominal −75 V or +75 V boundary the rally stops. |
| Ry 7 | Stroke interlock | Enables the controller on the receiving side and prevents an immediate second hit by the same player. |

</details>

<details>
<summary>All ten amplifier outputs, reference voltages and time constants</summary>

A capacitor stores charge. Its voltage can represent speed or position. Four stages compute the motion and six sense events or control the rally. These are the model’s nominal calibration values.

| Stage | Signal | Circuit behavior |
|---|---|---|
| A1 | Vertical speed | Gravity enters the first integrator through 1 MΩ. A 10 MΩ resistor in parallel with the capacitor limits the speed. |
| A2 | Height | A 1 MΩ resistor and 1 µF capacitor integrate A1. The output supplies vertical deflection and the height tests. |
| A3 | Net height | Two 1 MΩ resistors form an inverter. At center, +2.25 V or more at A3 triggers a net collision. |
| A4 | Ground contact | Two 100 kΩ inputs sum height and a DC offset. At −12.75 V on A2, A4 reaches zero and triggers a bounce. |
| A5 | Stroke interlock | An inverting stage receives A7 through 1 MΩ and controls Ry 7. |
| A6 | Horizontal speed | A hit transfers prepared charge to the feedback network. A parallel resistor models drag. |
| A7 | Horizontal position | A 1 MΩ resistor and 1 µF capacitor integrate A6 with a one-second RC time constant. The result drives horizontal deflection and the boundary tests. |
| A8 | Positive boundary | A summing amplifier compares position with a −75 V reference. A diode passes only the polarity needed to stop play. |
| A9 | Negative boundary | A +75 V reference moves the zero crossing to the opposite end of the court. Both limits feed Ry 6. |
| A10 | Center crossing | Horizontal position changes sign at center. The inverter signals Ry 5. |

</details>

### How one beam draws three objects

The court, net and ball share a single electron beam. Germanium transistors route their X and Y signals to the tube in quick succession. At the 36 Hz rate described by Peter Takacs, one cycle takes about 27.8 ms. The model divides it into three equal phases. Phosphor persistence and human vision combine them into one scene. A camera can record several ball positions in one exposure, lengthening the apparent trail.

The simulation models RC networks, charge sharing, saturation and relay contacts. The surviving drawings omit some corrections made during assembly. They cannot establish every final connection, component adjustment or relay delay. [TECHNIK.md](TECHNIK.md) documents the numerical methods, assumptions and calibration limits in German.

## Archive

**A ball of light.** On 18 October 1958, two visitors at Brookhaven could stand in front of a small oscilloscope, each holding a dial and button. A point of light arced over a short vertical line. They had a moment to return it. The archive’s opening drawing illustrates that display principle. [Brookhaven’s photograph](https://www.bnl.gov/about/history/images/d2231008_tennis4two-300px.jpg) shows a later replica.

The three films in the archive show reconstructions. The time links below open the corresponding moments on YouTube. The app contacts an outside provider only when you follow a link or explicitly load its privacy-enhanced video player. Opening the game locally uses direct links.

| Film | Moments to inspect |
|---|---|
| [William Hunter · Brookhaven, 2007](https://www.youtube.com/watch?v=6PG2mdU_i8k) | [00:08](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=8s) A faint trail over the net. [00:16](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=16s) Fingers on the black dial marked “Up”. [00:50](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=50s) Clear relay cases behind the wiring. |
| [T42 · Workshop, 2011](https://www.youtube.com/watch?v=K11UE_SLoRI) | [01:25](https://www.youtube.com/watch?v=K11UE_SLoRI&t=85s) Two leads run to the Hameg, already displaying the court and net. [02:08](https://www.youtube.com/watch?v=K11UE_SLoRI&t=128s) A coil under a blue cover and LEDs in front. |
| [MEGA · Completed assembly, 2011](https://www.youtube.com/watch?v=r92nPSJMztY) | [00:28](https://www.youtube.com/watch?v=r92nPSJMztY&t=28s) The controllers rest on the transparent electronics cover. [00:42](https://www.youtube.com/watch?v=r92nPSJMztY&t=42s) The green line almost reaches the edge of the glass. The HM 207 pilot light is on. |

### Comparing trajectories

The archive compares **45 measured ball positions** from Hunter’s film with a simulated flight. Only the starting position and velocity were fitted to this sequence. The model then runs freely. Use the slider or arrow buttons to select a frame, toggle the model curve and follow the link to the corresponding second of film.

The 320 × 240 image has its origin at the top left. At [frame 765, 25.526 s](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=25s), the measured position is (169, 119) pixels and the model gives (170.7, 119.5). The root mean square error across the sequence is **3.44 px horizontally and 1.73 px vertically**. Each value is the square root of the mean of the 45 squared differences on that axis.

<details>
<summary>All 45 frames, predicted positions and differences in pixels</summary>

Frame 747 was not sampled. Differences are model minus film. The [comparison code](archive.js) uses the frame number multiplied by 1001/30000 seconds and calculates errors before rounding.

| Frame and time | Film X | Film Y | Model X | Model Y | Difference |
|---|---:|---:|---:|---:|---|
| Frame 746 · 24.892 s | 101 | 144 | 102.2 | 143.5 | ΔX +1.2   ΔY -0.5 |
| Frame 748 · 24.958 s | 113 | 136 | 109.6 | 138.6 | ΔX -3.4   ΔY +2.6 |
| Frame 749 · 24.992 s | 113 | 136 | 113.3 | 136.3 | ΔX +0.3   ΔY +0.3 |
| Frame 750 · 25.025 s | 113 | 136 | 117.0 | 134.2 | ΔX +4.0   ΔY -1.8 |
| Frame 751 · 25.058 s | 115 | 135 | 120.6 | 132.2 | ΔX +5.6   ΔY -2.8 |
| Frame 752 · 25.092 s | 125 | 130 | 124.3 | 130.4 | ΔX -0.7   ΔY +0.4 |
| Frame 753 · 25.125 s | 125 | 130 | 127.9 | 128.7 | ΔX +2.9   ΔY -1.3 |
| Frame 754 · 25.158 s | 127 | 128 | 131.5 | 127.1 | ΔX +4.5   ΔY -0.9 |
| Frame 755 · 25.192 s | 137 | 125 | 135.2 | 125.7 | ΔX -1.8   ΔY +0.7 |
| Frame 756 · 25.225 s | 146 | 123 | 138.8 | 124.5 | ΔX -7.2   ΔY +1.5 |
| Frame 757 · 25.259 s | 148 | 122 | 142.4 | 123.3 | ΔX -5.6   ΔY +1.3 |
| Frame 758 · 25.292 s | 148 | 122 | 145.9 | 122.4 | ΔX -2.1   ΔY +0.4 |
| Frame 759 · 25.325 s | 148 | 122 | 149.5 | 121.6 | ΔX +1.5   ΔY -0.4 |
| Frame 760 · 25.359 s | 149 | 121 | 153.1 | 120.9 | ΔX +4.1   ΔY -0.1 |
| Frame 761 · 25.392 s | 159 | 120 | 156.6 | 120.3 | ΔX -2.4   ΔY +0.3 |
| Frame 762 · 25.425 s | 159 | 120 | 160.1 | 119.9 | ΔX +1.1   ΔY -0.1 |
| Frame 763 · 25.459 s | 161 | 119 | 163.7 | 119.6 | ΔX +2.7   ΔY +0.6 |
| Frame 764 · 25.492 s | 169 | 119 | 167.2 | 119.5 | ΔX -1.8   ΔY +0.5 |
| Frame 765 · 25.526 s | 169 | 119 | 170.7 | 119.5 | ΔX +1.7   ΔY +0.5 |
| Frame 766 · 25.559 s | 171 | 119 | 174.1 | 119.7 | ΔX +3.1   ΔY +0.7 |
| Frame 767 · 25.592 s | 180 | 120 | 177.6 | 120.0 | ΔX -2.4   ΔY -0.0 |
| Frame 768 · 25.626 s | 180 | 120 | 181.1 | 120.4 | ΔX +1.1   ΔY +0.4 |
| Frame 769 · 25.659 s | 181 | 120 | 184.5 | 121.0 | ΔX +3.5   ΔY +1.0 |
| Frame 770 · 25.692 s | 194 | 123 | 188.0 | 121.7 | ΔX -6.0   ΔY -1.3 |
| Frame 771 · 25.726 s | 194 | 123 | 191.4 | 122.5 | ΔX -2.6   ΔY -0.5 |
| Frame 772 · 25.759 s | 195 | 123 | 194.8 | 123.5 | ΔX -0.2   ΔY +0.5 |
| Frame 773 · 25.792 s | 204 | 126 | 198.2 | 124.6 | ΔX -5.8   ΔY -1.4 |
| Frame 774 · 25.826 s | 204 | 126 | 201.6 | 125.8 | ΔX -2.4   ΔY -0.2 |
| Frame 775 · 25.859 s | 206 | 127 | 205.0 | 127.2 | ΔX -1.0   ΔY +0.2 |
| Frame 776 · 25.893 s | 213 | 131 | 208.4 | 128.7 | ΔX -4.6   ΔY -2.3 |
| Frame 777 · 25.926 s | 213 | 131 | 211.7 | 130.4 | ΔX -1.3   ΔY -0.6 |
| Frame 778 · 25.959 s | 214 | 131 | 215.1 | 132.2 | ΔX +1.1   ΔY +1.2 |
| Frame 779 · 25.993 s | 214 | 131 | 218.4 | 134.1 | ΔX +4.4   ΔY +3.1 |
| Frame 780 · 26.026 s | 222 | 136 | 221.8 | 136.1 | ΔX -0.2   ΔY +0.1 |
| Frame 781 · 26.059 s | 225 | 138 | 225.0 | 138.3 | ΔX +0.0   ΔY +0.3 |
| Frame 782 · 26.093 s | 233 | 145 | 228.4 | 140.6 | ΔX -4.6   ΔY -4.4 |
| Frame 783 · 26.126 s | 233 | 145 | 231.7 | 143.1 | ΔX -1.3   ΔY -1.9 |
| Frame 784 · 26.159 s | 234 | 146 | 234.9 | 145.6 | ΔX +0.9   ΔY -0.4 |
| Frame 785 · 26.193 s | 239 | 151 | 238.2 | 148.3 | ΔX -0.8   ΔY -2.7 |
| Frame 786 · 26.226 s | 239 | 151 | 241.5 | 151.2 | ΔX +2.5   ΔY +0.2 |
| Frame 787 · 26.260 s | 239 | 151 | 244.7 | 154.1 | ΔX +5.7   ΔY +3.1 |
| Frame 788 · 26.293 s | 239 | 151 | 248.0 | 157.2 | ΔX +9.0   ΔY +6.2 |
| Frame 789 · 26.326 s | 252 | 163 | 251.2 | 160.4 | ΔX -0.8   ΔY -2.6 |
| Frame 790 · 26.360 s | 255 | 164 | 254.4 | 163.8 | ΔX -0.6   ΔY -0.2 |
| Frame 791 · 26.393 s | 261 | 168 | 257.6 | 167.3 | ΔX -3.4   ΔY -0.7 |

</details>

### What makes the click?

The button springs back under your finger. Current in a relay coil pulls an armature against a stop, moving the contacts. When the coil switches off, the armature falls back. Several impacts and room reflections may overlap in a single recording. MEGA describes five relay sections in T42, audible during serves, strokes, net collisions and changes of side. Its [controller close-up](https://www.m-e-g-a.org/wp-content/uploads/t42_05.jpg) shows the distance from the dial to the red button.

The archive lets you audition six examples offline. The bars compare clip lengths. They do not measure the pull-in time of a single relay. The timestamps refer to Hunter’s replica recording. No recording of the 1958 demonstration is used here.

| Sound | Start in the recording | Clip length |
|---|---:|---:|
| Button press | [00:09.635](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=9s) | 159 ms |
| Release | [00:09.801](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=9s) | 117 ms |
| Crossing the center | [00:07.012](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=6s) | 240 ms |
| Ground bounce | [00:07.657](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=7s) | 184 ms |
| Net hit | [00:56.508](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=56s) | 213 ms |
| New ball | [00:23.390](https://www.youtube.com/watch?v=6PG2mdU_i8k&t=23s) | 201 ms |

﻿
## Historical analysis

*The technology, history and mythology of a pioneering electronic game*

The six chapters below present an edited English version of the app’s contributed analysis, with its four comparison tables and equation. The archive’s timeline and circuit commentary are integrated here and in [Circuit](#circuit). The analysis is a retrospective account. Some individual claims lack supporting references. Open **Archive → Full analysis** in the game to read the in-app edition or switch to the German source.

### Where the accounts differ

- **End of a rally.** The analysis describes a manual reset after a net hit, two bounces or an out. Higinbotham’s 1976 testimony describes stopping at the boundary. The circuit drawing shows no dedicated two-bounce counter. Players could enforce a rule themselves. T42 automatically positions the next serve at the boundary. The simulation offers both conventions.
- **Dates.** The first public demonstration is documented for 18 October 1958. A larger version followed in 1959. One Brookhaven photo caption says 1961. Raiford Guins describes dismantling after the 1959 event. A caption alone cannot establish that the original apparatus ran in public again.
- **Calibration.** Accounts give different construction times and screen diameters. Brookhaven gives five inches for the first display and Guins gives five and a half, about 13–14 cm. The 75 and 350 ms persistence figures describe a 2021 simulation. The film measurements and audio come from a later replica.

William A. Higinbotham, David Potter and Robert V. Dvorak built a side-view tennis game around a vacuum-tube Donner Model 30, electromechanical relays and a germanium transistor switch. They combined continuous motion and collisions, two dedicated hand controllers and a fully electronic court for ordinary visitors to play. The apparatus survived two exhibition seasons. No original machine survives.

Several interactive machines predate it. Its claim to priority depends on what counts as a video game. There is no documented direct line from Brookhaven to the Magnavox Odyssey or Atari’s *Pong*. Patent litigation in the 1970s and magazine articles in the early 1980s brought the exhibit back into public memory. Even its familiar name came later.

<details>
<summary><strong>1 · Brookhaven, Visitors’ Days and the development team</strong></summary>

### A game in a nuclear research laboratory

Brookhaven National Laboratory opened in 1947 on the former Camp Upton military site in Upton, Long Island, New York. Under the US Atomic Energy Commission it studied peaceful uses of nuclear energy, an aim promoted by President Dwight D. Eisenhower’s 1953 *Atoms for Peace* initiative. Sputnik’s launch in 1957 brought the space race into public life. An annual open house, dating to around 1949–50, gave the laboratory a way to address public distrust of nuclear research and show where science mattered in daily life.

The three Visitors’ Days catered separately to high school students, college students and the public. The *Brookhaven Bulletin* announced 18, 24 and 25 October in 1958. The game debuted on the first day. In the gymnasium, the Instrumentation Division displayed equipment including a sodium iodide detector. Surrounded by photographs, static panels and instruments that took considerable effort to explain, division head William Higinbotham wanted something a visitor could pick up and try.

### William Alfred “Willy” Higinbotham

Born in Bridgeport, Connecticut, in October 1910, Higinbotham grew up in Caledonia, New York, the son of a Presbyterian minister. The contributed account gives 25 October and notes that some references give the 22nd. He earned a physics degree at Williams College in 1932. During unfinished doctoral studies at Cornell, he spent six years working as an electronics technician in the physics department, learning to use circuits and oscilloscopes.

From late 1940 to 1943 he developed military radar displays at MIT’s Radiation Laboratory, including work associated with the experimental B-28, and patented operational amplifier circuits. In December 1943 he joined the Manhattan Project at Los Alamos, led the electronics group and worked on precision timing systems. He witnessed the first atomic test near Alamogordo in 1945.

He left Los Alamos at the end of 1945. As a co-founder, first chair and executive secretary of the Federation of American Scientists in Washington, DC, he advocated civilian control of atomic energy under the McMahon Act and opposed nuclear proliferation. He joined Brookhaven in 1947, headed Instrumentation from 1951 to 1968, later worked in nuclear safeguards and retired in 1984.

He also played accordion, called square dances and led a Dixieland band called the Isotope Stompers. One family story has him hitching a sulky and two wagons to a lawnmower to take his children around the garden.

### Who built it?

| Person | Role at Brookhaven | Contribution and later recollections |
|---|---|---|
| William A. Higinbotham (1910–1994) | Head of Instrumentation | Devised the game and physics, sketched the circuit in roughly two to four hours and helped debug it. He held more than 20 electronics patents and regarded the game as a small side project. |
| David W. Potter | Instrumentation colleague | Helped design and implement the circuit. He later praised the simplicity and reliability of Higinbotham’s designs. |
| Robert V. “Bob” Dvorak Sr. (died 1969) | Technical specialist | Built the patchboard, wired and assembled the prototype in about two to three weeks. Two of his sons attended the 2008 anniversary. |
| Alexander Elia | Design engineer | Turned the sketches into two official drawings dated October 1958. Some relay contacts were drawn incorrectly. The drawings later became court exhibits. |

The idea came from a Donner Scientific manual. Its examples calculated rocket trajectories and a bouncing ball subject to drag, then displayed the curves on an oscilloscope. Higinbotham saw a game in the instant when a visitor could change the ball’s direction. He recalled sketching the first design in about two hours, then filling it out with stock components over the next few days. The American Physical Society account allows two weeks for construction and Higinbotham’s recollection for Brookhaven allows three. He and Dvorak spent another day or two debugging and adjusting the result.

</details>

<details>
<summary><strong>2 · Analog computing, the flight equation and the transistor display switch</strong></summary>

### The Donner Model 30

The original machine used continuously varying voltages for position, velocity and acceleration. Its wiring performed the calculation without a CPU, binary program, digital memory or raster video signal. Donner Scientific of Berkeley, California, later Systron-Donner, made the portable Model 30 from around 1954–55. The analysis places comparable desktop machines in a price range starting near US$1,000.

The computer provided ten high-gain, DC-coupled vacuum-tube operational amplifiers handling voltages up to ±100 V. Precision resistors, capacitors and coefficient potentiometers plugged into a patchboard to solve ordinary differential equations. The game electronics alone took about as much room as a microwave oven. Equipment and exhibit panels extended across several meters of the gym.

### From voltage to a ball in flight

An integrator accumulates its input over time. Its resistance and capacitance set the time scale through their product, RC. In the vertical branch, integrating a constant gravity signal gives a velocity that changes linearly. Integrating again gives height. Between contacts, the ideal trajectory without drag is

**y(t) = y₀ + v₀ sin(θ) t − ½ g t²**

Here y₀ is the starting height, v₀ the launch speed, θ the launch angle, g gravitational acceleration and t elapsed time. The horizontal branch integrates velocity into distance. A 10 MΩ feedback path gradually slows the ball, modeling drag. Four amplifiers handle motion. The other six detect ground, net, center and boundary events and control which player can hit. The [amplifier reference](#circuit) gives the individual stages.

### Relays and the sound of play

Accounts of the original describe seven relay groups. The later T42 combines functions into five sections. A bounce reverses the vertical velocity and loses energy. Each successive bounce reaches a lower peak. A low crossing reverses and reduces the horizontal speed while the vertical trajectory continues, so the ball drops away from the net. Clearing the net locks the previous controller and releases the other.

The original had no loudspeaker. Players heard the mechanism switch at a stroke, bounce, net contact or change of side. That sound later gave the 2013 documentary *When Games Went Click* its title.

### A single electron beam

The first display is commonly associated with the DuMont Type 304-A, a five-inch (12.7 cm) laboratory oscilloscope with a bandwidth from DC to 100 kHz. In X–Y operation the beam follows two input voltages. Drawing the ground, net and moving point required rapid switching. Mechanical relays would have switched too slowly and worn out.

Brookhaven physicist Peter Takacs singled out the fast transistor switch as the key innovation. Germanium devices such as RCA’s alloy transistors were commercially available by 1957. Higinbotham used germanium transistors to multiplex the three signals at 36 Hz. The phosphor continued glowing between sweeps, leaving a fading trail behind the moving point. In 1981 he recalled taking a step in the right direction where he needed one.

| Feature | October 1958 | October 1959 |
|---|---|---|
| Exhibit name | No original sign title established | *Computer Tennis* |
| Computer | Donner Model 30, ten tube amplifiers, ±100 V | Expanded analog setup with switchable gravity |
| Display | DuMont laboratory scope, usually identified as Type 304-A, about 5 inches | Larger CRT, reported as 10–17 inches, most often 15 or 17 |
| Display switching | Germanium transistors multiplex court, net and ball at 36 Hz | Time multiplexing retained |
| Physics | Earth gravity, 10 MΩ drag path and damped bounces at the ground and net | Earth, Moon and Jupiter selectable |
| Input | Two handmade aluminum boxes with a potentiometer and push button each | Similar controllers plus a gravity selector |
| Scoring and sound | Players kept score and heard mechanical clicks | Same arrangement |

</details>

<details>
<summary><strong>3 · The rules, crowds, the 1959 upgrade and dismantling</strong></summary>

### Invisible rackets

The court appeared in profile as an upside-down T with a short stem. Later table-tennis machines such as *Pong* (1972) showed the court from above. Higinbotham considered a second knob for speed but dropped it to keep the controls simple. The operator could preset power. Each player chose only angle and timing.

With no visible racket to line up, the player could press anywhere in their half, either in the air or after a bounce. A conventional swing past the ball was impossible. The skill lay in choosing when to hit and how to alternate flat smashes with high lobs. The contributed account describes a reset button after a net fault, two bounces or an out, a service toggle and hardware adjustments for court length and net height. Players counted points. The source caveat above explains the distinction between rules and automatic detection.

### The queue outside the gym

The account describes hundreds of people waiting, some beyond the gym doors, while elaborate static exhibits attracted little attention. Potter remembered how hard it was to persuade high school students to give up the controls. Higinbotham attributed the queues to the dullness of the surrounding displays.

Among the students was future computer publisher David H. Ahl, visiting on a school scholarship. At Higinbotham’s 80th birthday in 1990, Potter also recalled a student who requested detailed plans and later became president of an early video game company. The student’s identity and a direct connection to Atari or Magnavox remain unverified.

The exact attendance for 1958 is unknown. The *Brookhaven Bulletin* of 4 November 1959 reported 13,029 visitors across the three days that October. That figure covers the whole exhibition.

### Computer Tennis and the space race

A larger screen gave people in line a better view. Higinbotham recalled 15 inches in 1983. Brookhaven accounts often say 17 inches, roughly 40 cm. A gravity selector let the ball hang in the air on the Moon or fall quickly on Jupiter. MIT’s Whirlwind demonstration had explored similar settings in 1951. The 1959 sign read *Computer Tennis*.

Higinbotham’s recollections and the 13 March 1981 *Brookhaven Bulletin* describe public play in 1958 and 1959. A photograph and its metadata prompted later claims about 1961. For the next exhibition the division prepared a spark chamber to reveal cosmic rays. The computer and scopes returned to research work. The account places their disposal in the early 1970s as transistorized digital machines replaced older equipment.

### Why there was no game patent

Exhibition photographs and Elia’s two October 1958 drawings survived at Brookhaven. Higinbotham saw little inventive distance between the game and the manual’s bouncing-ball example. He also doubted that people would keep turning potentiometers to play two-dimensional tennis. He expected a patent filed through the federally funded laboratory to belong to the US government. He later joked that, had he foreseen the industry, game designers might have had to license their work from the government.

</details>

﻿
<details>
<summary><strong>4 · Rediscovery, the name and the Magnavox patent cases</strong></summary>

### How lawyers and a computer magazine found the game

The exhibit received little attention outside Brookhaven and disappeared from public view for almost two decades. The account reports that Ralph Baer, who conceived a home console at Sanders Associates in 1966, and Nolan Bushnell and Al Alcorn, who developed *Pong* at Atari in 1972, were unaware of it.

The Magnavox Odyssey reached the market in 1972. Beginning in 1974, Sanders Associates and its exclusive licensee Magnavox, a Philips subsidiary from September 1974, pursued arcade and console manufacturers over television games. The patents included Baer’s US 3,728,480, filed 22 March 1971 and granted 17 April 1973, and William Rusch’s US Re. 28,507, reissued 5 August 1975 from US 3,659,284. The claims concerned controllable symbols and their interaction on television screens.

Around 1976, defense attorneys searching for earlier inventions found a brief mention of Brookhaven in David Ahl’s *Basic Computer Games*. They located Higinbotham on Long Island and obtained the dated drawings. On 13 March 1981 the *Brookhaven Bulletin* asked “Video Games – Did They Begin at Brookhaven?” Ahl, now the founder of *Creative Computing*, sent editor John Anderson to the laboratory. Anderson’s October 1982 report put Higinbotham alongside Bell, Edison and Fermi. Reprinted in *Creative Computing Video & Arcade Games* in spring 1983 as “Who Really Invented the Video Game?”, the article helped popularize the claim that Higinbotham had invented the video game.

### What was it called?

Raiford Guins discusses the uncertain origin of the title in *Game After* (2014). The 1959 sign said *Computer Tennis*. Higinbotham used *Brookhaven TV-Tennis Game* and *video tennis game* in his notes. The 1988 *Magnavox v. Activision* appeal does not use *Tennis for Two*. Research cited in the analysis from *The Atari Archive* traces an early appearance to a 1997 Usenet FAQ about the Odyssey. Brookhaven’s later historical accounts helped establish the familiar title.

### Proceedings described in the analysis

Between 1976 and 1985, Higinbotham gave sworn evidence or was called as a witness several times. Defendants also drew on *MIDSAC Pool* (1954), a German Bölkow/Spiegel guided-missile trainer patent (1960) and *Spacewar!* (1962). The following table reports the contributed analysis’s account of the proceedings.

| Case and parties | Brookhaven evidence | Outcome described in the account |
|---|---|---|
| *Magnavox v. Chicago Dynamic Industries et al.* (1974–77), 201 U.S.P.Q. 25, N.D. Ill. · Sanders and Magnavox against Atari, Midway, Seeburg, Chicago Dynamic and others | Higinbotham gave a deposition in 1976. Ahl testified about his 1958 visit. | Atari negotiated a license. Chicago Dynamic and Seeburg lost in 1977. Judge John Grady treated the ’480 patent as a pioneer patent. |
| *Magnavox v. Mattel* and related Chicago proceedings (1982), 216 U.S.P.Q. 28, N.D. Ill. · Mattel Electronics and its Intellivision | Higinbotham gave another deposition in February 1982. He, Potter and Seymour Rankowitz were summoned for June in a proceeding that settled before their appearance. | The district court upheld Rusch’s Re. 28,507. Mattel settled royalties in February 1983. |
| *Magnavox v. Activision* (1982–88), C-82-5270-CAL, 848 F.2d 1244, Fed. Cir. · Atari 2600 cartridges | Higinbotham appeared before Judge Charles Legge on 12 August 1985. Activision relied on the Brookhaven circuit as prior art against Re. 28,507. | Activision lost on 13 March 1986 and on appeal on 9 May 1988. The court found that the circuit neither taught nor suggested key claim elements. |
| *Nintendo of America v. Magnavox* (1985–89), 707 F. Supp. 717, S.D.N.Y. · challenge to patent validity | Popular accounts and Baer describe a 1985 argument about the oscilloscope. The published 1989 partial decision on inequitable conduct discusses disclosure of *Spacewar!* and the Glaser patent, with no mention of Higinbotham. | The court considered *Spacewar!* relevant but found no intent to deceive. Nintendo lost that argument and reached a settlement with Magnavox and Philips. |

The analysis identifies three distinctions. The DuMont drew points and lines directly in X–Y mode, without a standard raster television signal. There was no visible player-controlled hitting symbol whose coincidence with a moving target symbol triggered a reversal, a central feature of Rusch’s claims. Finally, early courts gave the pioneer patents broad scope. The account cites an industry estimate of more than US$100 million in license and settlement payments by the time the patents expired around 1990.

</details>

<details>
<summary><strong>5 · Was it the first video game? Earlier machines and competing definitions</strong></summary>

### Before Brookhaven

The answer depends on whether the defining feature is a screen, computation, real-time interaction, a television signal, entertainment or influence on a later industry. Brookhaven’s own historical overview cautions against assigning the entire invention to one machine.

- **1947–48 · Cathode-Ray Tube Amusement Device.** Thomas T. Goldsmith Jr. and Estle Ray Mann of DuMont Laboratories filed in January 1947. US patent 2,455,992 followed on 14 December 1948. Eight vacuum tubes let the player steer a luminous spot toward aircraft targets attached to the screen. The targets were physical overlays. The device remained a laboratory project.
- **1950 · Bertie the Brain.** Josef Kates showed a four-meter tic-tac-toe machine at the Canadian National Exhibition in August. A matrix of lamps displayed play and demonstrated new tube technology.
- **1951 · Nimrod.** Ferranti exhibited its digital computer at the Festival of Britain in May and the Berlin Industrial Exhibition in October. It played Nim using lamps. Future German chancellor Ludwig Erhard reportedly lost to it.
- **1951–53 · Bouncing Ball.** Oliver Aberth programmed MIT’s real-time Whirlwind I in February 1951. An April demonstration included lunar, terrestrial and Jovian gravity. By February 1953 Charles W. Adams and John T. Gilmore had added a hole in the floor and a dial for bounce frequency, making it a game of skill.
- **1952 · OXO and MUC Draughts.** A. S. Douglas’s Cambridge tic-tac-toe program ran on EDSAC with a 35 × 16 dot CRT and a telephone dial. It originated in research on human–computer interaction and initially had no fixed title. Christopher Strachey developed a draughts program in Manchester.
- **1954 · MIDSAC Pool.** On 26 June at the University of Michigan’s Willow Run Research Center, William George Brown and Ted Lewis demonstrated real-time billiards on a stored-program computer. A 13-inch CRT displayed 16 balls and a cue. Players used a joystick, dial and buttons. Rails and pockets were drawn on the glass in grease pencil. The civilian demonstration substituted for a classified military flight-control application.

### Higinbotham, Baer and the meaning of “video”

Ralph Baer, creator of the Brown Box (1967–68) and Magnavox Odyssey (1972), argued that a video game needed a video signal on a conventional television or monitor and a lasting product or industry. He regarded Brookhaven’s dismantled, unmarketed experiment as a laboratory curiosity with no commercial descendants. Historian Alexander Smith points out that a strict raster-signal test would also exclude familiar vector arcade games such as Atari’s *Asteroids* (1979).

The analysis draws on Noah Wardrip-Fruin’s discussion of continuous space and collision rules. In the Brookhaven simulation, contact between virtual objects changes their motion. The invisible rackets leave an exception to that principle. The particularly strong claim for Brookhaven concerns purpose. Its designers set out to entertain ordinary visitors with a real-time screen game, independently of research, military training or selling hardware.

*Spacewar!* on MIT’s DEC PDP-1 in 1962 combined play with software that could travel between universities. *Galaxy Game* and *Computer Space* in 1971 linked that line of development to commercial games.

### What Higinbotham hoped people would remember

One of his daughters liked video games. He took little interest in playing them himself. He wanted his radar research and the campaign against nuclear armament remembered. In a 17-page oral history recorded at Brookhaven in 1986 he discussed science, accordion performances and Christmas parties without mentioning the tennis game.

Shortly before his death on 10 November 1994 in Gainesville, Georgia, the Federation of American Scientists named its Washington headquarters Higinbotham Hall. His son William B. Higinbotham later asked Brookhaven to include his father’s disarmament work whenever it celebrated the game.

</details>

<details>
<summary><strong>6 · Reconstructions, museums and the preservation of analog games</strong></summary>

### Rebuilding from imperfect drawings

In 1997, for Brookhaven’s 50th anniversary, experimental physicist Peter Takacs and colleagues Gene Von Achen, Paul O’Connor and Scott Coburn rebuilt the game from Elia’s drawings. Finding suitable relays and germanium transistors took much of the nine-month effort. Some contacts corrected in 1958 had never been updated on paper. As Guins explains, following the drawings literally could leave the machine inoperable. With no Donner Model 30 available, the team used semiconductor amplifiers. Relay voltage spikes repeatedly damaged them.

At the game’s 50th anniversary on 24 October 2008, about 200 guests included Higinbotham’s son Billy and Dvorak’s sons Charles and Bob. Two hours into the event a spark coincided with the disappearance of the court line. Takacs used the displayed plans to identify a failed oscillator chip. O’Connor found a replacement and Von Achen soldered it in. Play resumed after 25 minutes.

After years of searching online, the team found and restored a vacuum-tube Donner Model 3400, functionally similar to the Model 30, and period DuMont scopes. Takacs reported on this work in 2010. The return to tube hardware brought the replica closer to the 1958 design.

### Collections and exhibitions

In 2010 Kristen Nyitray and Raiford Guins established the William A. Higinbotham Game Studies Collection at Stony Brook University on Long Island. It collects records and material objects from early screen games. In 2013 the project produced the nearly 18-minute *When Games Went Click: The Story of Tennis for Two*, written by Guins and Laine Nooney.

The New-York Historical Society’s *Silicon City* exhibition in 2015 brought the Takacs reconstruction to public players outside Brookhaven. In 2017 it went on loan to The Strong National Museum of Play in Rochester for *eGameRevolution*. The analysis also describes a replica on its 90-foot *ESL Digital Worlds: High Score* timeline and inclusion in the 2018 companion book *A History of Video Games in 64 Objects*.

The contributed analysis distinguishes these honors from induction into the World Video Game Hall of Fame. It disputes a reported 2019 induction and records no entry for the game through the 2026 class (*Angry Birds*, *Dragon Quest*, *FIFA International Soccer* and *Silent Hill*). It gives *Pong* (2015), *Spacewar!* (2018) and *Computer Space* (2023) as comparisons.

The Museum of the Moving Image in New York showed *A Whole Different Ball Game* from 2018 to March 2019. An Arduino Nano and an 8-bit converter drove a DuMont 304-A. The analysis also lists a planned playable oscilloscope reconstruction at *Made to Play: How Video Games Change Our Lives*, National Science and Media Museum, Bradford, UK, announced for 26 March 2027 through February 2028. These exhibition dates reflect the contributed account.

### Replicas and simulations

| Year and project | Implementation | Context |
|---|---|---|
| 1997, 2008 and 2010 · Brookhaven, Takacs, Von Achen, O’Connor and Coburn | Period relays and germanium transistors. Semiconductor amplifiers in 1997 and 2008, then a restored Donner 3400 and DuMont scope. | Featured in *When Games Went Click*, *Silicon City* and the loan to The Strong. |
| 2008 · Evil Mad Scientist Laboratories, Windell Oskay | Open-source ATmega168 microcontroller with two 8-bit R–2R digital-to-analog converters driving an X–Y scope. | Inspired builds including Binary Kitchen’s Chaos Communication Congress project, an AVR64DD28 port and the 2018 museum exhibit. |
| 2011 · T42, MEGA, Doubleflash, Deft and Guru | Analog replica with a 12 cm scope, five relay sections and net collisions. | Won the Wild Competition at Revision in Saarbrücken in April. MEGA completed the build in May. Its name sounds like “tea for two.” |
| 2012 · Humboldt University and Computerspielemuseum Berlin, Stefan Höltgen, Maibaum and Rech | Telefunken RA 742 analog computer originally used to simulate a nuclear reactor. Reports say the RA 742 alone lacked capacity for the entire circuit. | Presented at Humboldt’s analog computer meeting and the July–September exhibition *Tennis for Two – Das Spiel mit der Physik*. |
| 2021 · The Tennis for Two Simulator (TeTS), Retro Game Deconstruction Zone | Web simulation based on Higinbotham’s notes, deposition and replica footage. | Six relay sounds and two-stage phosphor decay with a bright core around 75 ms and a tail around 350 ms. |

### What survives when the machine is gone?

Canan Hastik’s doctoral project at Hochschule Darmstadt (IKuM) used the game as a case study in preserving complex interactive works. Software makes the rules accessible. The feel of a physical dial, the sound of relays in a room and the historical setting that gives an object what Walter Benjamin called its aura also depend on hardware, collectors, museums and people able to repair the equipment.

The analysis notes analog work by Bernd Ulmann of the Analog Computer Museum in Bad Schwalbach and modern FPGA implementations. In Ernest Cline’s *Ready Player One*, a spherical shrine on a museum planet places the game beside a replica DEC PDP-1 running *Spacewar!*.

For a few days in 1958, a physicist who had worked on the first atomic bomb and campaigned for disarmament put a machine for calculating trajectories to a different use. Two strangers could turn its dials and send a point of light back and forth.

</details>

## Sources and media

The following sources are drawn from the app’s archive. The screenshots above show this browser simulation. The historical photographs, drawings and films are available from the linked publishers.

1. **Brookhaven National Laboratory** · [The First Video Game?](https://www.bnl.gov/about/history/firstvideo.php) covers the exhibit, circuit and earlier machines.
2. **Raiford Guins** · [Following the Bouncing Ball](https://www.museumofplay.org/blog/following-the-bouncing-ball-tennis-for-two-at-the-strong/) examines photographs, the lab notebook and reconstruction problems. See also [The William A. Higinbotham Game Studies Collection](https://ourdigitalheritage.org/hostedArchives/playitagain/the-william-a-higinbotham-game-studies-collection/index.html).
3. **Brookhaven drawings** · [EH1-900-1-3, computing circuit](https://www.bnl.gov/about/docs/videogameschematic2.jpg) and [EH1-900-2-3, electronic switch](https://www.bnl.gov/about/docs/videogameschematic1.jpg).
4. **William A. Higinbotham** · [Notes](https://www.bnl.gov/about/docs/higinbotham_notes.pdf) and [1976 deposition](https://www.bnl.gov/about/docs/higinbotham_deposition.pdf), scanned PDFs.
5. **Peter Takacs, 2010** · [Resurrecting One of the World’s 1st Video Games](https://scienceblogs.com/brookhaven/2010/12/14/resurrecting-one-of-the-worlds), a participant’s account.
6. **Brookhaven anniversary** · Diane Greenberg’s [Celebrating ‘Tennis for Two’](https://www.bnl.gov/newsroom/news.php?a=1964) and Peter Takacs’s [First Video Game](https://www.osti.gov/biblio/987603) in the US Department of Energy’s OSTI archive.
7. **Museum of Electronic Games & Art** · [T42 – Tennis for Two](https://www.m-e-g-a.org/research-education/research/t42-tennis-for-two/) documents the build, controls, relays and gameplay.
8. **Brookhaven replica** · [Laboratory photographs and historical account](https://www.bnl.gov/about/history/firstvideo.php) and [laboratory film](https://www.youtube.com/watch?v=u6mu5B-YZU8).
9. **William Hunter, 2007** · [Tennis for Two – The Original Video Game](https://www.youtube.com/watch?v=6PG2mdU_i8k) supplied 45 position measurements and 13 embedded replica audio clips. The clips were trimmed, mixed to mono, filtered, faded at the edges and encoded as MP3. [Source and attribution on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tennis_for_Two_-_The_Original_Video_Game.webm) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
10. **MEGA, 2011** · [T42 workshop](https://www.youtube.com/watch?v=K11UE_SLoRI) and [completed game](https://www.youtube.com/watch?v=r92nPSJMztY).

The installation includes original SVG artwork, measurements, the contributed analysis formatted for the screen and the processed audio clips. [QUELLEN.md](QUELLEN.md) lists provenance and rights information. [TON.md](TON.md) documents the recording license, cuts and processing. Both documents are in German.

## FTP and development

[Download the FTP package](https://github.com/enzocage/tennis-for-two-1958/raw/refs/heads/main/tennis-for-two-ftp.zip) and extract it, or use the [dist directory](dist/). Upload **the contents** to the target web directory so that `index.html` sits at its root. Relative paths also work in subdirectories. A static web server is sufficient.

HTML, CSS and JavaScript are separate. The game loads no external libraries or fonts. Run the numerical and behavior tests with Node.js. After changing the app, rebuild the deployment directory and ZIP with Python. The build compares file contents with the source files.

~~~sh
node --test tests/*.test.cjs
python tools/build_dist.py
~~~

<details>
<summary>Project files and responsibilities</summary>

| Files | Purpose |
|---|---|
| `index.html`, `style.css`, `console.css`, `finish.css`, `app.js` | Interface, input, timing and game modes |
| `bench.svg`, `texture.svg` | Wood grain and surface texture |
| `physics.js` | Voltage equations, capacitors and relays |
| `ai.js` | Reaction time, trajectory prediction and shot selection |
| `instrument.js`, `controls.js`, `display.js` | SVG instruments, controls, signal coupling and tube display |
| `circuit.js`, `circuit.css` | Test bench and interactive schematic |
| `sound.js`, `referee-audio.js` | Replica recordings and synthesized umpire signals |
| `scoring.js`, `referee.js`, `referee-panel.js`, `referee.css`, `umpire.svg` | Scoring, decisions and illustrated rulings |
| `archive.html`, `archive.css`, `archive.js` | Exhibition, film comparison, illustrations and sources |
| `analyse.html`, `analyse.css` | Full analysis and editorial comparison of accounts |
| `languages.js`, `lab-text.js`, `reader.js`, `book-*.js` | Interface, technical and archive translations |
| `tools/build_dist.py` | FTP directory, ZIP and content verification |

</details>

