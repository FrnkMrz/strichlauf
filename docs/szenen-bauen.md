# Neue Motive, Szenen und Landschaften einbauen

Technische Anleitung für Agenten und Menschen. Sie beschreibt den heutigen Aufbau vollständig genug, um ohne weiteres Vorwissen etwas Neues einzubauen. Wer nur eine Idee hat, schreibt ein Issue.

Vorher lesen: [AGENTS.md](../AGENTS.md) (Branch, Pull Request, kein eigener Merge) und [CONTRIBUTING.md](../CONTRIBUTING.md) (was eine gute Szene ausmacht).

## 1. Ablauf in Kürze

1. `git fetch && git switch -c feature/<name> origin/main && npm ci && npx playwright install chromium firefox webkit`
2. Art des Motivs bestimmen (Abschnitt 4), zeichnen, in **alle** genannten Listen eintragen.
3. `npm run motive -- <name>` und `bilder/motive.png` **ansehen**. Verbessern, bis man es ohne Erklärung erkennt.
4. `npm run szenen -- <name>` und `bilder/szenen.png` **ansehen**: Steht es richtig, passt die Größe zu den Figuren, ist etwas davor?
5. `npm test` in allen drei Browsern, `npm run viele` (Abschnitt 8).
6. Pull Request gegen `main` mit Bild, Startnummer der gezeigten Szene und Ergebnis der Prüfungen.

Bilder ansehen ist kein Schritt zum Weglassen. Fast jeder Fehler in Zeichnungen fällt nur dort auf.

## 2. Wo was steht

| Datei | Inhalt |
| --- | --- |
| `src/story-figures.js` | **Nur Zeichnungen.** `STORY_FIGURES`: Menschen mit Haltungen. `STORY_THINGS`: alles andere, auch Tiere, Fahrzeuge und Landschaft |
| `src/story.js` | Ablauf, Listen, Bewegungen. Hier wird eingetragen, was wann kommt |
| `src/figures.js`, `src/stick.js` | Einzelfiguren für andere Seiten. Mit der Geschichte haben sie nur die Buchstaben für das Aussehen (`FIGURE_LOOK`) gemeinsam |
| `tests/test.cjs` | Regeln der Geschichte und Vollständigkeit der Listen |
| `tools/` | `motive`, `szenen`, `viele` |

Zeilen sind lang, deshalb mit Namen suchen statt mit Zeilennummern: `grep -n "const REGIONS" src/story.js`.

## 3. Zeichnen

### Maße

- Eine Einheit ist gut ein Pixel. **Boden ist `y=0`**, oben ist negativ. Sichtbar ist es bis etwa `y=-60`.
- Der Ursprung `0,0` liegt am Boden in der Mitte des Motivs. Danach richten sich Abstände und Platzbedarf.
- Eine stehende Figur ist 42 hoch: Kopfmitte `-37`, Kopfradius 5. Türen etwa 24 bis 28, Autos etwa 32, ein Baum 52.
- Alles schaut und fährt **nach rechts**. Gespiegelt wird im Ablauf. Deshalb gehört **keine Schrift auf Fahrzeuge und Tiere**.
- Strichstärke: Körper 3.6, Umrisse 1.8 bis 2.6, Einzelheiten 1 bis 1.5. Runde Enden und Ecken.
- Weniger ist mehr. Was unter 2 Einheiten groß ist, sieht niemand.

### Farben

| Farbe | Wofür |
| --- | --- |
| `#20242f` | Striche und Umrisse |
| `white` | Flächen, auch der Himmel |
| `#d6006e` | Köpfe, Akzente |
| `#3a45d6` | Akzente, aufgezeichnete Strecke |
| `#dfe2ea`, `#c3c7d0` | **Landschaft**: Fläche und Linie |
| `#cfd8f7` | blasses Wasser |
| `#8b90a0` | Nebensächliches, Rauch, Räder |

**Diese ersten sieben Farben werden nachts von selbst umgefärbt**, aber nur in genau dieser Schreibweise (`white`, nicht `#fff`; kleine Buchstaben). Ausnahme ist `#8b90a0`, das bleibt. Andere Farben wie `#f2c230` (gelb), `#2f7d4f` (grün), `#e8602c` (orange), `#d21f2b` (rot) sind sparsam erlaubt und bleiben nachts gleich. Große grüne Flächen vermeiden.

Statt Farbe und Strich geht ein Buchstabe als Klasse. Eigene Angaben am Element gehen vor:

| Klasse | Füllung, Strich, Breite |
| --- | --- |
| `b` | ohne, dunkel, 3.6 |
| `x` | ohne, dunkel, 2 |
| `l` / `r` / `a` | ohne, blau / pink / grau, 2.2 / 2.2 / 2 |
| `f` | dunkel gefüllt |
| `w` | weiß gefüllt mit dunklem Umriss, 1.8 |

### Was im SVG erlaubt ist

- Einfache Elemente: `path`, `circle`, `ellipse`, `g`, `text`. Gültiges XML: alle Elemente schließen, Anführungszeichen setzen.
- **Kein** `style`, `script`, `id`, `clipPath`, `filter`, `image`, `<animate>` und keine Verweise. Die einbindenden Seiten verbieten `style=""`, und ids wären mehrfach vorhanden.
- Zeichnung und Bewegung trennen: Ein Element mit `data-do` bekommt sein `transform` vom Programm. Ein eigenes `transform` würde überschrieben. Dafür ein `<g transform="…">` außen herum.
- Jeder Pfadbefehl braucht vollständige Zahlen. `Q` nimmt immer vier, `C` sechs, `A` sieben. Ein Test zählt nach.
- `<text>` nur, wo es ohne nicht geht, kurz und ohne Übersetzung verständlich (GO!, HOTEL, WC). Keine Marken.

### Ein Ding

```js
// in STORY_THINGS
mailbox:'<path class="x" d="M0 0V-20"/><path d="M-9-34H9V-20H-9Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/>',
```

Der Schlüssel steht **mit zwei Leerzeichen eingerückt am Zeilenanfang**, ein Motiv je Zeile. Namen sind einmalig über `STORY_FIGURES` und `STORY_THINGS` hinweg.

### Eine Figur

```js
// in STORY_FIGURES
wave:{time:900,poses:['…elf Punkte…','…elf Punkte…'],floor:'…',air:'…'},
```

- `poses`: jede Haltung besteht aus **genau elf Punkten** `x,y`, getrennt durch Leerzeichen:

  | 0 | 1 | 2 | 3, 4 | 5, 6 | 7, 8 | 9, 10 |
  | --- | --- | --- | --- | --- | --- | --- |
  | Kopf | Schulter | Hüfte | Ellbogen und Hand A | Ellbogen und Hand B | Knie und Fuß A | Knie und Fuß B |

  Stehend: `0,-37 0,-29 0,-15 6,-23 5,-16 -6,-23 -5,-16 2,-8 3,0 -2,-8 -3,0`
- Oberarm, Unterarm, Ober- und Unterschenkel sind je etwa 7 bis 9 lang. Verschieden lange Glieder von Haltung zu Haltung sehen gebrochen aus.
- `time`: Millisekunden für einen Durchgang durch alle Haltungen, danach beginnt es von vorn. Die letzte Haltung geht in die erste über. Bei zwei Haltungen schwingt die Bewegung weich hin und her.
- `once:true`: Die Figur läuft nicht nach der Zeit, sondern entlang des Wegs (nur für Sprünge, Abschnitt 4 G). Die erste und die letzte Haltung sind dann Laufhaltungen.
- `air`: gehört zur Figur und bewegt sich mit, etwa Hut oder Zeitung. `floor`: steht am Boden, etwa die Bank. Beim Männchen in der Hauptrolle bleibt `floor` an der Stelle stehen, während es weiterläuft.
- Der Kopf darf nicht über `y=-55` hinaus.

### Bewegung mit `data-do`

An jedem Element innerhalb eines Motivs. `t` ist die Zeit in Millisekunden, `p` versetzt den Beginn.

| Angabe | Wirkung |
| --- | --- |
| `follow` mit `data-j="4"` | hängt am Punkt 0 bis 10 der Figur. Ursprung der Zeichnung ist dann dieser Punkt. Mit `data-from="x,y"` ist es der angegebene |
| `pulse` mit `data-p="0.3"` | erscheint und verblasst, 1,5 s |
| `spin` mit `data-x data-y data-r` | dreht sich um `x,y`. Die Zeichnung liegt um `0,0`. Radius `r` bestimmt das Tempo, für Räder also deren Radius |
| `bob` / `drift` / `nod` | hüpft leicht / treibt hin und her / nickt |
| `buzz` mit `data-p` | schwirrt wie eine Fliege |
| `blaze` mit `data-x data-y data-p` | Flamme, die von `x,y` aus flackert |
| `fall` mit `data-p`, `data-slow` | fällt von oben herab, für Regen und Blätter |
| `toss` mit `data-w data-h` | fliegt im Bogen über `w` hin und her |
| `chop` | holt langsam aus und schlägt schnell |
| `tail` mit `data-t` | wedelt |
| `ride` mit `data-w` | fährt alle 6,5 s um `w` weiter |
| `cross` mit `data-w` | fährt von `-w` nach `w` und blendet an den Enden aus |
| `phase` mit `data-t data-a data-b` | sichtbar von `a` bis `b` in jedem Durchgang von `t` |
| `during` mit `data-a data-b` | einmal sichtbar von `a` bis `b`, nur sinnvoll mit eigener Uhr (`age`) |
| **`along`** mit `data-t data-path` | allgemeiner Weg, siehe unten |

`along` ersetzt fast jede eigene Bewegung: `data-path="ms x y grad|ms x y grad|…"`, Zeiten aufsteigend, die erste ist `0`. Das Element erscheint am ersten Punkt, bewegt sich geradlinig von Punkt zu Punkt und verschwindet nach dem letzten bis zum nächsten Durchgang.

```html
<g data-do="along" data-t="2000" data-path="0 -20 -30 0|600 0 -44 180|1200 20 -5 360"><circle r="3" fill="#d6006e"/></g>
```

Die übrigen Angaben in `animate` (`ship`, `stack`, `cups`, `disc` und andere) sind für eine einzige Szene gemacht. Eine neue nur anlegen, wenn `along` und `phase` nicht reichen. Dann als weiterer Zweig in `animate`, ohne neue Zufallszahlen und nur abhängig von `t`.

Regeln für Bewegung: Räder drehen sich, wenn etwas fährt. Beine bewegen sich, wenn jemand geht. Was an der Ampel wartet, steht still. Das erledigt das Programm, solange `follow` und `spin` benutzt werden.

## 4. Eintragen, je nach Art

Alle Listen stehen in `src/story.js`. Großgeschriebene Namen (`BANK`) bezeichnen eine Szene mit eigener Funktion, kleingeschriebene (`hydrant`) direkt eine Zeichnung.

### A. Landschaft im Hintergrund

Blass, weit weg, niemand geht hin.

1. Zeichnung in `STORY_THINGS`, **nur** `#dfe2ea`, `#c3c7d0`, `white`, `#cfd8f7`, `#8b90a0` und zarte Töne. Kein Dunkel, kein Pink, kein Blau, keine Klassen.
2. `HALF`: halbe Breite, wenn sie größer als 30 ist. Danach richtet sich der Abstand zum Nachbarn.
3. In eine Gegend eintragen:
   - `REGIONS`: geht bei jedem Wetter außer Winter
   - `WARM`: nur bei Sonne oder gemischtem Wetter, etwa Strand und Palmen
   - `WINTER`: nur bei Schnee. Wer im Winter passt, muss hier **zusätzlich** stehen

   Eine Gegend ist eine Liste von Stücken, die zusammenpassen. Aus Gegenden mit mehr als drei Stücken werden drei oder vier ausgelost, kürzere kommen ganz und in dieser Reihenfolge. Lieber eine vorhandene ergänzen oder ein kurzes neues Paar anlegen: `['greenhouse','fields']`.

Häuser, die dicht an dicht in der Stadt stehen, gehören nach `STREETS`. Sie dürfen höchstens 56 zu jeder Seite breit sein.

### B. Ding oder Tier am Wegesrand

1. Zeichnung in `STORY_THINGS`, in vollen Farben.
2. Name in `RUN.sights` und, wenn es im Dunkeln passt, auch in `RUN.dark`.
3. Bewegt es sich langsam, Tempo in `ROAM` (Einheiten je Sekunde, negativ heißt entgegen).
4. Regeln aus Abschnitt 5.

Mehrfaches Eintragen macht es häufiger. Höchstens zweimal.

### C. Fahrzeug

Wie B, dazu Tempo in `DRIVE`. Richtwerte: Traktor 84, Bus 125, Auto 210, Feuerwehr 260. Es kommt dann von selbst manchmal gespiegelt entgegen und bekommt 120 Platz an der Ampel. Fahrende sind als Kopf (`#d6006e`, Radius etwa 3.6) im Fenster zu sehen.

### D. Mensch am Wegesrand oder unterwegs

1. Figur in `STORY_FIGURES`.
2. Name in `RUN.people`. Nur vor dem Lauf `BEFORE.people`, nur im Ziel `AFTER.people`.
3. `PACE`, wenn die Person geht (8 bis 18), `FACING`, wenn sie sich dem Männchen zuwendet, also nach links schaut.
4. Überholt sie das Männchen oder kommt sie entgegen, gehört sie als Szene nach `ONES`: `NAME:()=>behind('figur',92)` von hinten, `NAME:x=>person(x+90,'figur',{v:-42,left:true})` von vorn. Dann den Namen zusätzlich in die Aufzählung in `moves` eintragen, sonst drängen sich zu viele an der Ampel.
5. Wer zu Fuß geht oder läuft und keine Räder hat, kommt nach `ON_FOOT`. Dann bleibt die Figur beim Warten ordentlich stehen.

### E. Mehrere zusammen

Als Funktion. `x` ist der Platz, den der Ablauf vergibt.

```js
// in ONES: Menschen, ohne Rückgabe
CHESS:x=>{person(x-22,'think');put(x,STORY_THINGS.chess);person(x+22,'listen',{left:true})},
// in SIGHTS: Dinge und größere Szenen, gibt die belegte Länge zurück
BANK:x=>{put(x+30,STORY_THINGS.bank,{room:80});return 120},
```

- Name in `RUN.people` beziehungsweise `RUN.sights`. Braucht die Szene mehr als etwa 110 Platz, zusätzlich in `WIDE`.
- Alles auf einmal aufstellen, nicht später nachschieben. Was in einer Funktion entsteht, wird als eine Szene gezählt und zusammen verschoben.
- Gruppen in Bewegung in `GROUPS`, langsame auch in `SLOW`.
- Abstand zwischen zwei Menschen mindestens 22, im Gespräch 32 bis 34.
- Bewegen sich zwei im selben Takt (werfen und fangen), beiden `shift:0` geben, dem zweiten einen halben Durchgang versetzt.

`put(x, zeichnung, angaben)` und `person(x, figur, angaben)` kennen:

| Angabe | Bedeutung |
| --- | --- |
| `left:true`, `size:.9` | gespiegelt, Größe (nur `person`). Kinder .55 bis .7 |
| `v` | Tempo |
| `back:true` | hinter den Menschen. Für alles, woran das Männchen vorbeiläuft, ohne dass es verdeckt wird |
| `front:true` | vor dem Männchen, etwa ein Busch oder Tunnel. Nur sehr sparsam |
| `room:140` | Platzbedarf in der Breite, wenn das Motiv breiter als 64 ist |
| `long:120` | Länge eines Fahrzeugs in der Schlange |
| `ride:true` | fährt |
| `shore:[a,b]` | pendelt zwischen zwei Stellen, für Boote |
| `street:[a,b]` | hier bleibt niemand stehen, etwa auf Gleisen |
| `age:0` | eigene Uhr, die eine Funktion weiterstellt. Mit `lives:true` läuft sie von selbst, sobald die Szene ins Bild kommt |
| `trap:true` mit `age:0` | die Uhr beginnt, wenn das Männchen vorbeikommt (Radarkontrolle) |
| `minor:true` | zählt nicht als Szene, etwa ein Mülleimer |
| `hold:true`, `up:1` | ist sofort da und wartet auf nichts, nur für den Himmel |
| `flat:true` | folgt nicht den Hügeln |
| `name` | Name für die Werkzeuge, wenn die Zeichnung zusammengesetzt ist |

### F. Das Männchen hält an und tut etwas

1. Figur mit `floor` und `air`.
2. Name in eine Folge in `RUN`: `place` (mit Ort davor), `photo`, `jump` oder `extra` (zweite Hälfte eines Kilometers). Vor dem Lauf `BEFORE`, danach `AFTER`.
3. In `HALTS` eintragen. Nur dort kann die Uhr gestoppt und vergessen werden.

Die Figur hält dann an, spielt etwa 3 Sekunden und läuft weiter. Eine Folge kann Bedingungen ausdrücken: `['SNACK','sausage']` heißt erst die Bude, dann die Wurst. Damit das Männchen genau an der Bude steht, gehören **drei** Einträge dazu: der Ort in `EVENTS` (`SNACK(){place('snack',84)}`), das Paar in `beside` und der Abstand gleich dahinter (`sausage:46`). Gibt es etwas zu essen, kommt der Ort nach `LITTER` und bekommt einen Mülleimer.

Mehr Eigenes geht mit einer Funktion in `EVENTS`:

```js
COFFEE(){
  const x=free(X+80,90),bar=put(x+32,STORY_THINGS.espresso,{age:0});end=Math.max(end,x+90);
  now={stop:FIGS.press,x,ms:6400,during(t){bar.age=t;if(t>900)become(t<2700?FIGS.listen:FIGS.coffee,t>=2700&&fig!==FIGS.coffee)}};
},
```

- `free(x, platz)` sucht eine Stelle, an der niemand steht und kein Hang, keine Brücke und kein Gleis ist. **Immer benutzen**, wenn das Männchen anhält.
- `makeRoom(länge)` macht vor dem nächsten Kilometerstein Platz. Danach steht in `end`, wo etwas hin darf.
- `end` **immer** auf das Ende der eigenen Szene setzen, sonst baut die nächste hinein.
- `now` ist genau eines von: `{stop,x,ms,during}` anhalten, `{rush,x,ms}` im Laufen, `{over,x,range}` Sprung, `{pass,then}` bis zu einer Stelle laufen.
- `become(figur, true)` wechselt die Figur und beginnt sie von vorn. In `during` nur beim **Wechsel** aufrufen (`fig!==f`), sonst steht sie starr.

### G. Das Männchen tut etwas im Laufen oder springt

- Im Laufen: Figur, Dauer in `RUSH`, Tempo in der Liste bei `act.rush` (sonst 62), dann in eine Folge wie bei F.
- Sprung: Figur mit `once:true`, `OVER:{name:[beginn,ende]}` um die Mitte des Hindernisses, dann in `JUMPS` (über Tiere) oder `VAULTS` (über den Kilometerstein). Was im Weg sitzen darf, steht in `LEAPS`.
- Bei Sprüngen prüfen, ob die Füße wirklich über dem Hindernis sind: `npm run szenen -- name:0:8:120`.

### H. Am Himmel

Blasse Zeichnung um `y=-30` bis `-50`. Name und Tempo dort eintragen, wo `pick('sky',…)` steht. Himmelsdinge warten nie an einer Ampel und kommen nicht bei Regen oder Schnee. Einmalige Ereignisse wie Raketen und die Sonnenfinsternis haben eigene Stellen bei `launch`, `landing` und `eclipse`. Sie sind als Vorbild gedacht, nicht zum Vermehren.

## 5. Regeln, die immer zu prüfen sind

Jede Frage mit Ja führt zu einem Eintrag:

| Frage | Liste |
| --- | --- |
| Kommt es nur bei Schnee vor? | `FROST` |
| Passt es nicht bei Regen und nicht im Winter? | `FINE` |
| Passt es nur nicht im Winter? | `GREEN` |
| Nur bei Sonne? | `SUMMER` |
| Passt es nicht in die Dunkelheit? | `DAYLIGHT` |
| Gibt es das auch oder nur nachts? | `RUN.dark`, bei „nur“ nicht in `RUN.sights` |
| Ist es auffällig oder groß? | `BIG`, dort **alles klein geschrieben**. Es kommt dann höchstens einmal je Lauf |
| Kommt es als Szene **und** als Halt vor? | gleicher Name bis auf die Schreibung (`SNACK`, `snack`). `BIG` erkennt sie so als dasselbe |

Was der Ablauf von selbst einhält und was niemand aushebeln darf:

- Zehn Kilometer, alle gleich lang und je etwa 45 Sekunden. Längere Halte als 8 Sekunden sprengen das.
- An Ampel und Schranke warten höchstens drei. Flugzeuge warten nie.
- Nichts steht ineinander, selten sind mehr als vier Szenen im Bild.
- Regen und Schnee nur unterwegs. Im Ziel gibt es keine Landschaft und niemanden von der Strecke.
- Erschöpft ist jemand nur unterwegs, nie im Ziel.
- Wer trinkt, muss später. Dann folgt sofort Baum, Busch oder Häuschen.
- Schirme nur bei Regen.
- Zufall nur über `random()`, `pick()` und `some()`, **nie** `Math.random()`, `Date` oder `setTimeout`. Sonst ergibt dieselbe Startnummer nicht mehr denselben Lauf.
- Jeder Beutel in `pick('name', liste)` hat einen eigenen Namen. Zwei verschiedene Listen unter demselben Namen vertauschen ihre Inhalte.

Neue Einträge verändern, was andere Startnummern zeigen. Das ist in Ordnung.

## 6. Ton und Inhalt

- Lustig, ohne jemanden bloßzustellen. Keine Verletzten, keine Häme, nichts Anzügliches, nichts Politisches. Beim Autounfall gibt es nur eine Beule.
- Keine Marken, Logos, echten Personen oder Hoheitszeichen.
- Das Zeichen von MissingMile gehört nicht in dieses Repo.
- Nur eigene Zeichnungen. Nichts aus Bildsammlungen oder fremden Icons abzeichnen oder umwandeln.
- Kommentare im Code auf Englisch, ein Satz, was die Szene erzählt. Doku auf Deutsch.

## 7. Beispiel von Anfang bis Ende

Ein Lattenzaun als Landschaft und ein Briefkasten am Weg:

```js
// src/story-figures.js, in STORY_THINGS
  picket:'<path d="M-40-7H40M-40-15H40" stroke="#c3c7d0" stroke-width="2"/><path d="M-38 1V-19L-35-23-32-19V1ZM-24 1V-19L-21-23-18-19V1ZM-10 1V-19L-7-23-4-19V1ZM4 1V-19L7-23 10-19V1ZM18 1V-19L21-23 24-19V1ZM32 1V-19L35-23 38-19V1Z" fill="#dfe2ea"/>',
  mailbox:'<path class="x" d="M0 0V-20"/><path d="M-9-34H9V-20H-9Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path class="x" d="M-5-29H5"/>',
```

```js
// src/story.js
HALF: picket:40                                       // 40 zu jeder Seite, mehr als 30
REGIONS: ['oak','cottage','picket','village',…]       // Zaun beim Haus
WINTER: ['village','picket','birches',…]              // steht auch im Schnee
RUN.sights: …,'mailbox'                               // bei jedem Wetter, klein, deshalb nicht in BIG
```

```bash
npm run motive -- picket,mailbox
npm run szenen -- picket mailbox
npm test
```

## 8. Prüfen

| Befehl | Wofür |
| --- | --- |
| `npm start` | Von Hand ansehen auf <http://localhost:8010>, `?lauf=33` für eine bestimmte Startnummer |
| `npm run motive -- a,b` | Zeichnungen groß, Figuren in acht Augenblicken. Rote Linien: Boden, höchste Stelle, oberer Bildrand |
| `npm run szenen -- a b:500:4:800` | Sucht Läufe, in denen es vorkommt. `b:500:4:800` heißt: 500 ms warten, vier Bilder, alle 800 ms. `VON=50` beginnt bei einer anderen Startnummer, `BREITE=1000` nimmt ein breiteres Bild |
| `npm run viele` | Eine Minute lang Hunderte Läufe: Gedränge, Überschneidungen, Tempo, und wie oft jedes Motiv vorkommt |
| `npm test`, `ENGINE=firefox npm test`, `ENGINE=webkit npm test` | Alle Regeln, wie auf GitHub |

Wenn etwas nicht klappt:

| Beobachtung | Ursache |
| --- | --- |
| „weder in ONES noch eine Figur“, „steht in …, gibt es aber nicht“ | Tippfehler oder fehlender Eintrag |
| „in HALF steht …“ | Landschaft breiter als angegeben, sie würde in den Nachbarn ragen |
| `szenen` findet nichts | Name fehlt in `RUN` oder `REGIONS`, oder Wetter und Tageszeit schließen es aus. Mit `VON=200` weitersuchen |
| Taucht in `npm run viele` unter 3 von 100 Läufen auf | Zu viele Bedingungen, in `RUN` zweimal eintragen |
| Teil klebt am Boden links oben | `transform` und `data-do` am selben Element |
| Figur wirkt eingefroren | `become(…,true)` in jedem Bild statt nur beim Wechsel |
| Nachts nicht zu sehen | Farbe anders geschrieben als in der Tabelle |
| Gedränge oder Überschneidung | `room` fehlt, `end` nicht gesetzt oder Szene gehört nach `WIDE` |
| Kilometer zu lang | Halt zu lang oder zu viele Folgen in einem Kilometer |
| Fehler nur in WebKit | Unvollständiger Pfad oder ungültige Zahl |

**Einen Test nie lockern, damit die eigene Szene durchgeht.** Wenn eine Regel wirklich nicht passt, im Pull Request begründen und Frank März entscheiden lassen.

## 9. Fertig ist es, wenn

- [ ] das Motiv ohne Erklärung zu erkennen ist, bei Tag und, falls es dort vorkommt, bei Nacht
- [ ] alle Fragen aus Abschnitt 5 beantwortet und eingetragen sind
- [ ] `npm test` in Chromium, Firefox und WebKit grün ist und `npm run viele` nichts Neues meldet
- [ ] der Pull Request Bild, Startnummer und Prüfergebnis enthält, und offene Punkte ehrlich nennt
- [ ] die Befunde des Codex-Reviews behoben sind

Danach entscheidet Frank März. In MissingMile erscheint Neues erst, wenn dort die nächste Version übernommen wird.
