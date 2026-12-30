# Neue Motive, Szenen und Landschaften einbauen

Technische Anleitung für Agenten und Menschen. Sie beschreibt den heutigen Aufbau vollständig genug, um ohne weiteres Vorwissen etwas Neues einzubauen. Wer nur eine Idee hat, schreibt ein Issue.

Vorher lesen: [AGENTS.md](../AGENTS.md) (Branch, Pull Request, kein eigener Merge) und [CONTRIBUTING.md](../CONTRIBUTING.md) (was eine gute Szene ausmacht).

## 1. Ablauf in Kürze

1. `git fetch && git switch -c feature/<name> origin/main && npm ci && npx playwright install chromium firefox webkit`
2. Art des Motivs bestimmen (Abschnitt 4), **eine neue Datei** in `src/motive/` anlegen, zeichnen und die Regeln dazuschreiben.
3. `npm run motive -- <name>` und `bilder/motive.png` **ansehen**. Verbessern, bis man es ohne Erklärung erkennt.
4. `npm start`, dann das Motiv im Katalog <http://localhost:8010/demo/katalog.html> anklicken. Für ein Bild aus einem echten Lauf `npm run szenen -- <name>` und `bilder/szenen.png` **ansehen**: Steht es richtig, passt die Größe zu den Figuren, ist etwas davor?
5. `npm test` in allen drei Browsern, `npm run viele` (Abschnitt 8).
6. Pull Request gegen `main` mit Bild, Startnummer der gezeigten Szene und Ergebnis der Prüfungen.

Bilder ansehen ist kein Schritt zum Weglassen. Fast jeder Fehler in Zeichnungen fällt nur dort auf.

## 2. Wo was steht

| Ort | Inhalt |
| --- | --- |
| `src/motive/<ordner>/<name>.js` | **Ein Motiv je Datei:** Titel, Zeichnungen, Regeln und Szene. Fast alles Neue entsteht nur hier |
| `src/regie.js` | Reihenfolgen: welcher Halt auf welchen Ort folgt und welche Landschaften nebeneinanderstehen |
| `src/story.js` | Technik: Ablauf, Bewegungen, besondere Ereignisse. Für neue Motive meist nicht nötig |
| `src/motif.js` | Sammelt die Motive ein |
| `demo/katalog.html` | Alle Motive mit Suche und Vorschau |
| `tests/test.cjs`, `tools/` | Prüfungen und Bilder |

Ordner: `held` (was das Männchen tut), `menschen`, `wegrand` (Dinge, Tiere, Fahrzeuge, Stände), `landschaft`, `skylines` (Städte und Heimat-Silhouetten), `himmel`. Neue Dateien werden von selbst gefunden, sie müssen nirgends angemeldet werden. Zwei Dateien dürfen sich nicht nur in der Groß- und Kleinschreibung unterscheiden.

### Aufbau einer Datei

```js
// Ein Satz auf Englisch, was die Szene erzählt.
motif('Bank',{                          // deutscher Titel für den Katalog, einmalig
  figures:{mechanic:{time:…,poses:[…]}}, // Menschen
  things:{bank:'<path …/>'},             // alles andere
  rules:{                                // was wann vorkommt, nach Namen
    BANK:{sights:2,once:true,wide:true,
      scene(x,{put,things}){put(x+30,things.bank,{room:80});return 120}
    }
  }
});
```

Alle drei Teile sind freiwillig. Großgeschriebene Namen (`BANK`) bezeichnen eine Szene oder ein Ereignis, kleingeschriebene (`hydrant`) direkt eine Zeichnung. Jeder Name von Figur, Ding oder Regel ist über alle Dateien hinweg nur einmal vergeben, sonst bricht das Laden mit einer Meldung ab. Eine Figur und ein Ding dürfen sich denselben Namen teilen, besser ist es ohne.

Zeichnungen anderer Dateien darf jede Szene mitbenutzen, etwa `person(x,'farmer')` oder `things.tractor`. Vor dem Zeichnen im Katalog nachsehen, was es schon gibt.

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
// src/motive/wegrand/mailbox.js
motif('Paketkasten',{
  things:{
    mailbox:'<path class="x" d="M0 0V-20"/><path d="M-9-34H9V-20H-9Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/>'
  },
  rules:{mailbox:{sights:1}}
});
```

### Eine Figur

```js
figures:{
  wave:{time:900,poses:['…elf Punkte…','…elf Punkte…'],floor:'…',air:'…'}
}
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

## 4. Regeln, je nach Art

Alle Regeln stehen unter `rules` beim jeweiligen Namen. Eine Zahl sagt, wie oft der Name im Beutel liegt: `2` kommt doppelt so häufig wie `1`, mehr braucht es nie.

### A. Landschaft im Hintergrund

Blass, weit weg, niemand geht hin. Ordner `landschaft`.

1. Ein Ding, **nur** `#dfe2ea`, `#c3c7d0`, `white`, `#cfd8f7`, `#8b90a0` und zarte Töne. Kein Dunkel, kein Pink, kein Blau, keine Klassen.
2. `half`: halbe Breite, wenn sie größer als 30 ist. Danach richtet sich der Abstand zum Nachbarn.
3. In `src/regie.js` in eine Gegend eintragen:
   - `REGIONS`: geht bei jedem Wetter außer Winter
   - `WARM`: nur bei Sonne oder wechselhaftem Wetter, etwa Strand und Palmen
   - `WINTER`: nur bei Schnee. Was im Winter passt, muss hier **zusätzlich** stehen

   Eine Gegend ist eine Liste von Stücken, die zusammenpassen. Aus Gegenden mit mehr als drei Stücken werden drei oder vier ausgelost, kürzere kommen ganz und in dieser Reihenfolge. Lieber eine vorhandene ergänzen oder ein kurzes neues Paar anlegen: `['greenhouse','fields']`.

   **Städte** heißen `sky` und dann groß weiter (`skyRom`, Ordner `skylines`). Eine Gegend mit einer solchen Stadt gilt als Städtegruppe, und davon kommt höchstens eine je Lauf. Darum gehören Städte eines Landes oder Erdteils zusammen in eine Gegend und nicht einzeln zwischen Wald und Dorf.

Häuser, die dicht an dicht in der Stadt stehen, gehören dort nach `STREETS`. Sie dürfen höchstens 56 zu jeder Seite breit sein.

### B. Ding oder Tier am Wegesrand

1. Ein Ding in vollen Farben, Ordner `wegrand`.
2. `sights:1` und, wenn es im Dunkeln passt, auch `dark:1`.
3. Bewegt es sich langsam: `roam` mit dem Tempo in Einheiten je Sekunde, negativ heißt entgegen.
4. Regeln aus Abschnitt 5.

### C. Fahrzeug

Wie B, aber mit `drive` statt `roam`. Richtwerte: Traktor 84, Bus 125, Auto 210, Feuerwehr 260. Es kommt dann von selbst manchmal gespiegelt entgegen und bekommt 120 Platz an der Ampel. Fahrende sind als Kopf (`#d6006e`, Radius etwa 3.6) im Fenster zu sehen.

### D. Mensch am Wegesrand oder unterwegs

1. Eine Figur, Ordner `menschen`.
2. `people:1`. Nur vor dem Lauf `before:1`, nur im Ziel `after:1`.
3. `walk`, wenn die Person geht (8 bis 18). `faces:true`, wenn sie sich dem Männchen zuwendet, also nach links schaut.
4. Überholt sie das Männchen oder kommt sie entgegen, braucht sie eine Szene unter einem großgeschriebenen Namen und dort `moves:true`, sonst drängen sich zu viele an der Ampel. Von hinten: `scene(x,{behind}){behind('figur',92)}`. Von vorn: `scene(x,{person}){person(x+90,'figur',{v:-42,left:true})}`.
5. Wer zu Fuß geht oder läuft und keine Räder hat, bekommt beim Namen der **Figur** `foot:true`. Dann bleibt sie beim Warten ordentlich stehen.

### E. Mehrere zusammen: `scene`

`scene(x,hilfen)` baut alles auf. `x` ist der Platz, den der Ablauf vergibt.

```js
CHESS:{people:1,weather:['sun','mixed'],day:true,once:true,
  scene(x,{put,person,things}){person(x-22,'think');put(x,things.chess);person(x+22,'listen',{left:true})}
}
```

Hilfen, die man sich in der Klammer holt:

| Hilfe | Wofür |
| --- | --- |
| `put`, `person` | Ding und Mensch aufstellen, siehe unten |
| `behind(figur, tempo, größe, abstand)` | kommt von hinten und überholt |
| `overtaker()`, `oncoming(x)` | irgendein gewöhnlicher Läufer von hinten oder entgegen |
| `things`, `figs` | alle Zeichnungen und Figuren nach Namen |
| `edge`, `close` | Stelle links hinter dem Bildrand und eine etwas nähere |
| `raining` | größer als 0, wenn es gerade regnet |
| `random()`, `pick(beutel, liste)`, `some(beutel, liste, anzahl)` | Zufall. Etwas anderes ist nicht erlaubt |
| `mirrored(zeichnung)` | gespiegelt |

- Mit `sights` gibt die Szene die belegte Länge zurück (`return 120`), mit `people` ist das nicht nötig. Braucht sie mehr als etwa 110 Platz, zusätzlich `wide:true` (nur zusammen mit `sights`).
- Alles auf einmal aufstellen, nicht später nachschieben. Was in einer Szene entsteht, wird zusammen gezählt und verschoben.
- Gruppen in Bewegung `group:true`, langsame auch `slow:true`.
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

1. Eine Figur mit `floor` und `air`, Ordner `held`.
2. `halt:true`. Nur dort kann die Uhr gestoppt und vergessen werden. `ms` nennt die Dauer, wenn es nicht 3 Sekunden sein sollen.
3. In `src/regie.js` in eine Folge von `RUN` eintragen: `place` (mit Ort davor), `photo`, `jump` oder `extra` (zweite Hälfte eines Kilometers). Vor dem Lauf `BEFORE`, danach `AFTER`.

Eine Folge kann Bedingungen ausdrücken: `['SNACK','sausage']` heißt erst die Bude, dann die Wurst. Beispiel für einen neuen Stand:

```js
// src/motive/wegrand/juice.js
rules:{
  juice:{litter:true},                      // Es gibt etwas zu trinken: daneben steht ein Mülleimer
  JUICE:{place:84}                          // stellt das Ding juice auf und lässt 84 Platz
}
// src/motive/held/sipJuice.js
rules:{sipJuice:{beside:{JUICE:46},halt:true}}   // hält 46 neben der Mitte des Stands
// src/regie.js
place:[['JUICE','sipJuice'],…]
```

Dieselbe Figur kann an mehreren Orten halten: `drink` hat `beside:{WATER:36,SPAETI:46}`. `place:[60,true]` stellt den Ort hinter die Menschen, wie bei der Kirche. Soll der Stand auch ohne Halt am Weg vorkommen, bekommt `juice` zusätzlich `sights:1,once:true`.

Mehr Eigenes geht mit einer Funktion in `EVENTS` in `src/story.js`:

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

- Im Laufen: Figur mit `rush` (Dauer in ms) und `speed` (sonst 62), dann in eine Folge wie bei F.
- Sprung: Figur mit `once:true`, `over:[beginn,ende]` um die Mitte des Hindernisses, dazu `jump:true` (über Tiere) oder `vault:true` (über den Kilometerstein). Was im Weg sitzen darf, bekommt `leap:true`.
- Bei Sprüngen prüfen, ob die Füße wirklich über dem Hindernis sind: `npm run szenen -- name:0:8:120`.

### H. Am Himmel

Blasse Zeichnung um `y=-30` bis `-50`. Regel `sky` mit dem Tempo. Mit `deep` fliegt es mal nah und groß, mal weit weg, dann klein, blass und langsam. Der Wert ist die Oberkante der Zeichnung, etwa `deep:-39`. Himmelsdinge warten nie an einer Ampel und kommen nicht bei Regen oder Schnee. Einmalige Ereignisse wie Raketen und die Sonnenfinsternis haben eigene Stellen bei `launch`, `landing` und `eclipse`. Sie sind als Vorbild gedacht, nicht zum Vermehren.

### I. Start und Ziel

Ein Tor ist ein Ding im Ordner `held`, höchstens 50 zu jeder Seite breit und 59 hoch, in der Mitte offen. Am Start steht „START“, am Ziel hängt nur das Karomuster der Zielflagge, nie das Wort „Ziel“: Das versteht nicht jeder. Es steht in `LINES` in `src/regie.js`, immer als Paar aus Start und Ziel:

- `after`: Landschaft rund um den Start, beginnend mit dem Ort des Tors. `before`: Landschaft auf dem letzten Kilometer vor dem Ziel, etwa sieben Stücke.
- `weather`: nur Wetter, zu dem die Landschaft passt.
- Die meisten Läufe haben ein einfaches Start- und Zielzeichen. Paare mit `after` oder `before` gelten als berühmt und kommen nur in etwa jedem fünften Lauf, egal wie viele es sind.
- Berühmte Tore gibt es nur mit ihrer Landschaft. Eine Stadt darin zählt als die eine Städtegruppe des Laufs. Deshalb hat ein Paar nur an einem Ende ein berühmtes Tor.

## 5. Regeln, die immer zu prüfen sind

Jede Frage mit Ja führt zu einer Regel bei dem Namen, der `people`, `sights` oder `dark` trägt oder in `regie.js` steht:

| Frage | Regel |
| --- | --- |
| Kommt es nur bei Schnee vor? | `weather:['winter']` |
| Passt es nicht bei Regen und nicht im Winter? | `weather:['sun','mixed']` |
| Passt es nur nicht im Winter? | `weather:['sun','rain','mixed']` |
| Nur bei Sonne? | `weather:['sun']` |
| Passt es nicht in die Dunkelheit? | `day:true` |
| Gibt es das auch oder nur nachts? | `dark:1`, bei „nur“ ohne `sights` |
| Ist es auffällig oder groß? | `once:true`. Es kommt dann höchstens einmal je Lauf |
| Kommt es als Szene **und** als Halt vor? | gleicher Name bis auf die Schreibung (`SNACK`, `snack`). `once` erkennt sie so als dasselbe |
| Ist es nur Teil von etwas anderem und soll im Katalog trotzdem zu sehen sein? | `shown:'SHOTPUT'` nennt, was die Vorschau zeigen soll |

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

Ein Lattenzaun als Landschaft und ein Paketkasten am Weg, zwei neue Dateien und zwei Wörter in der Regie:

```js
// src/motive/landschaft/picket.js
motif('Lattenzaun',{
  things:{
    picket:'<path d="M-40-7H40M-40-15H40" stroke="#c3c7d0" stroke-width="2"/><path d="M-38 1V-19L-35-23-32-19V1ZM-24 1V-19L-21-23-18-19V1ZM-10 1V-19L-7-23-4-19V1ZM4 1V-19L7-23 10-19V1ZM18 1V-19L21-23 24-19V1ZM32 1V-19L35-23 38-19V1Z" fill="#dfe2ea"/>'
  },
  rules:{picket:{half:40}}
});
```

```js
// src/motive/wegrand/mailbox.js
motif('Paketkasten',{
  things:{
    mailbox:'<path class="x" d="M0 0V-20"/><path d="M-9-34H9V-20H-9Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path class="x" d="M-5-29H5"/>'
  },
  rules:{mailbox:{sights:1}}
});
```

```js
// src/regie.js
REGIONS: ['oak','cottage','picket','village',…]       // Zaun beim Haus
WINTER: ['village','picket','birches',…]              // steht auch im Schnee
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
| <http://localhost:8010/demo/katalog.html#wegrand/bank> | Ein Motiv allein, immer wieder. Bei Fehlern in einer Datei steht die Meldung im Terminal und in der Konsole des Browsers |
| `npm run motive -- a,b` | Zeichnungen groß, Figuren in acht Augenblicken. Rote Linien: Boden, höchste Stelle, oberer Bildrand |
| `npm run szenen -- a b:500:4:800` | Sucht Läufe, in denen es vorkommt. `b:500:4:800` heißt: 500 ms warten, vier Bilder, alle 800 ms. `VON=50` beginnt bei einer anderen Startnummer, `BREITE=1000` nimmt ein breiteres Bild |
| `npm run viele` | Eine Minute lang Hunderte Läufe: Gedränge, Überschneidungen, Tempo, und wie oft jedes Motiv vorkommt |
| `npm test`, `ENGINE=firefox npm test`, `ENGINE=webkit npm test` | Alle Regeln, wie auf GitHub |

Wenn etwas nicht klappt:

| Beobachtung | Ursache |
| --- | --- |
| „weder Szene noch Figur“, „steht in regie.js, gibt es aber nicht“ | Tippfehler oder fehlende Zeichnung |
| „Regel … gibt es nicht oder ihr Wert stimmt nicht“ | Regel falsch geschrieben oder Zahl statt `true` |
| „Den Namen … gibt es schon“ | Im Katalog nach dem Namen suchen und anders benennen |
| `… is not defined` in einer Szene | Hilfe fehlt in der Klammer von `scene(x,{…})` |
| „nicht zu sehen“ | Die Vorschau findet keinen Weg zum Motiv: Regel oder Folge fehlt, oder `shown` angeben |
| „… breit, half ist …“ | Landschaft breiter als angegeben, sie würde in den Nachbarn ragen |
| `szenen` findet nichts | Regel oder Eintrag in `regie.js` fehlt, oder Wetter und Tageszeit schließen es aus. Mit `VON=200` weitersuchen |
| Taucht in `npm run viele` unter 3 von 100 Läufen auf | Zu viele Bedingungen, `2` statt `1` angeben |
| Teil klebt am Boden links oben | `transform` und `data-do` am selben Element |
| Figur wirkt eingefroren | `become(…,true)` in jedem Bild statt nur beim Wechsel |
| Nachts nicht zu sehen | Farbe anders geschrieben als in der Tabelle |
| Gedränge oder Überschneidung | `room` fehlt, `end` nicht gesetzt oder `wide:true` fehlt |
| Kilometer zu lang | Halt zu lang oder zu viele Folgen in einem Kilometer |
| Fehler nur in WebKit | Unvollständiger Pfad oder ungültige Zahl |

**Einen Test nie lockern, damit die eigene Szene durchgeht.** Wenn eine Regel wirklich nicht passt, im Pull Request begründen und Frank März entscheiden lassen.

## 9. Fertig ist es, wenn

- [ ] das Motiv ohne Erklärung zu erkennen ist, bei Tag und, falls es dort vorkommt, bei Nacht
- [ ] alle Fragen aus Abschnitt 5 beantwortet und eingetragen sind
- [ ] die Vorschau im Katalog die Szene richtig zeigt
- [ ] `npm test` in Chromium, Firefox und WebKit grün ist und `npm run viele` nichts Neues meldet
- [ ] `npm run katalog` die Liste in `docs/katalog.md` erneuert hat
- [ ] der Pull Request Bild, Startnummer und Prüfergebnis enthält, und offene Punkte ehrlich nennt
- [ ] die Befunde des Codex-Reviews behoben sind

Danach entscheidet Frank März. In MissingMile erscheint Neues erst, wenn dort die nächste Version übernommen wird.
