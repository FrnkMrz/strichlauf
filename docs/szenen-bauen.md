# Neue Motive, Szenen und Landschaften einbauen

Technische Anleitung für Agenten und Menschen. Sie beschreibt den heutigen Aufbau vollständig genug, um ohne weiteres Vorwissen etwas Neues einzubauen. Wer nur eine Idee hat, schreibt ein Issue. Fertige Beispiele, Haltungen und Bewegungen zum Übernehmen stehen im Baukasten (Abschnitt 8).

Vorher lesen: [AGENTS.md](../AGENTS.md) (Branch, Pull Request, kein eigener Merge) und [CONTRIBUTING.md](../CONTRIBUTING.md) (was eine gute Szene ausmacht).

## 1. Ablauf in Kürze

1. `git fetch && git switch -c feature/<name> origin/main && npm ci && npx playwright install chromium firefox webkit`
2. Art des Motivs bestimmen (Abschnitt 4), **eine neue Datei** in `src/motive/` anlegen, zeichnen und die Regeln dazuschreiben.
3. `npm run motive -- <name>` und `bilder/motive.png` **ansehen**. Verbessern, bis man es ohne Erklärung erkennt.
4. `npm start`, dann das Motiv im Katalog <http://localhost:8010/demo/katalog.html> anklicken. Für ein Bild aus einem echten Lauf `npm run szenen -- <name>` und `bilder/szenen.png` **ansehen**: Steht es richtig, passt die Größe zu den Figuren, ist etwas davor?
5. `npm test` in allen drei Browsern, `npm run viele` (Abschnitt 9).
6. Pull Request gegen `main` mit Bild, Startnummer der gezeigten Szene und Ergebnis der Prüfungen.

Bilder ansehen ist kein Schritt zum Weglassen. Fast jeder Fehler in Zeichnungen fällt nur dort auf.

## 2. Wo was steht

| Ort | Inhalt |
| --- | --- |
| `src/motive/<ordner>/<name>.js` | **Ein Motiv je Datei:** Titel, Zeichnungen, Regeln und Szene. Fast alles Neue entsteht nur hier |
| `src/regie.js` | Reihenfolgen: welcher Halt auf welchen Ort folgt und welche Landschaften nebeneinanderstehen |
| `src/combos.js` | Was bei Kugel, Diskus und Speer getroffen wird |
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
| `sink` mit `data-t data-a` | versinkt ab `a` und bleibt unten bis zum nächsten Durchgang |
| `wobble` mit `data-t data-a data-b` | wackelt von `a` bis `b` und beruhigt sich |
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
   - `PLACES`: berühmte Orte wie Stadien. Jeder steht allein zwischen zwei Gegenden, nur ab und zu und nie zwei hintereinander. Zuerst wird eine Gruppe gezogen, dann ein Ort daraus. Vereinsfarben sind blass erlaubt, Wappen, Sponsoren und Schrift nicht. Jeder Ort hat eine kleine Bewegung, die zu ihm passt.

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

## 8. Baukasten

Alles hier ist ausprobiert und darf übernommen und umgebaut werden. Die Beispiele A bis J liefen als echte Dateien durch alle Tests in drei Browsern. Sie sind noch **nicht** eingebaut, wer mag, fängt mit einem davon an.

### 8.1 Von der Idee zur richtigen Form

| Die Idee | Form | Vorlage |
| --- | --- | --- |
| Etwas steht einfach da | Ding mit `sights` | Paketkasten, Abschnitt 7 |
| Etwas bewegt sich an seinem Platz | Ding mit `along` oder `phase` | A Flummi |
| Mal dies, mal das am selben Platz | Szene mit `pick` | B Fundstück |
| Es passiert erst, wenn das Männchen vorbeikommt | Szene mit `trap` | C Springteufel |
| Zwei tun etwas im selben Augenblick | zwei Menschen mit `shift:0` | D Abklatschen |
| Viele aus vorhandenen Zeichnungen | Szene ohne neue Zeichnung | E Schlange |
| Jemand überholt oder jagt etwas | Szene mit `moves` und `behind` | F Brief |
| Das Männchen hält an | Figur mit `halt` und Eintrag in `RUN` | G Pusteblume |
| Das Männchen tut etwas im Laufen | Figur mit `rush` und Eintrag in `RUN` | H Hopserlauf |
| Es gehört in die Ferne | Landschaft mit `half` und Gegend | I Hochsitz |
| Es fliegt | Ding mit `sky`, gern `deep` | J Wildgänse |
| Erst ein Ort, dann eine Handlung dort | `place` und `beside` | Saftstand, Abschnitt 4 F |
| Eine weitere Fassung von etwas Vorhandenem | nur eine Regel, keine Regie | Abschnitt 8.5 |
| Auf dem Wasser | `shore` vor `things.sea` oder `things.stream` | `surfer.js`, `kayak.js` |
| Ein Wurf trifft etwas | Eintrag in `src/combos.js` | Abschnitt 8.8 |
| Mehrere Schritte nacheinander mit Umziehen, Verschwinden | eigenes Ereignis | Abschnitt 8.7 |

### 8.2 Haltungen zum Übernehmen

Aus vorhandenen Figuren, alle nach rechts gerichtet. Eine zweite Haltung entsteht, indem man zwei oder drei Punkte um 1 bis 4 verschiebt. Mehr braucht eine ruhige Figur nicht.

| Haltung | aus | elf Punkte |
| --- | --- | --- |
| Stehen, zuhören | `listen` | `0,-37 0,-29 0,-15 7,-21 1,-16 -7,-21 -1,-16 -2,-8 -4,0 2,-8 4,0` |
| Winken | `wave` | `0,-37 0,-29 0,-15 7,-33 11,-42 -5,-22 -5,-14 -2,-8 -4,0 2,-8 4,0` |
| Jubeln, in der Luft | `cheer` | `0,-41 0,-33 0,-20 -6,-37 -10,-43 6,-37 10,-43 -7,-14 -5,-6 7,-14 5,-6` |
| Weit in die Ferne zeigen | `pointFar` | `2,-36 0,-29 0,-15 8,-28 16,-32 -5,-22 -7,-16 4,-8 5,0 -4,-8 -5,0` |
| Sitzen auf einer Bank | `bench` | `-3,-32 -4,-24 -4,-10 2,-19 7,-13 -10,-20 -14,-21 5,-10 6,0 4,-9 2,0` |
| Sitzen am Tisch | `think` | `-3,-35 -5,-27 -7,-13 2,-18 0,-29 -1,-18 5,-14 4,-13 4,0 6,-13 8,0` |
| Auf dem Boden sitzen, lesen | `read` | `-1,-30 -4,-22 -5,-8 1,-16 7,-17 0,-15 6,-15 5,-12 9,0 4,-9 7,0` |
| Hocken | `squat` | `6,-27 3,-20 -7,-9.5 10,-21 17,-22 9,-20 16,-20 3,-9 1,0 1,-9 -3,0` |
| Knien | `lace` | `4,-23 1,-16 -8,-9 7,-12 10,-3 5,-9 9,-2 7,-11 10,0 -9,0 -17,0` |
| Liegen | `flat` | `-20,-6 -13,-4 3,-3 -9,-10 -15,-14 -6,-3 0,-1 10,-6 18,-1 10,-2 19,0` |
| Gehen, erster Schritt | `walk` | `1,-37 0,-29 0,-15 4,-23 8,-18 -4,-23 -6,-17 4,-8 7,0 -2,-7 -7,0` |
| Laufen, erster Schritt | `jog` | `4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5` |
| Schieben | `pram` | `-13,-38 -15,-30 -17,-16 -7,-21 2,-23 -8,-20 1,-22 -10,-10 -13,-1 -20,-8 -28,-5` |
| Etwas Hohes halten | `sign` | `0,-34 0,-27 0,-13 5,-28 6,-36 -5,-21 -3,-15 -2,-6 -3,0 2,-6 3,0` |
| Handy am Ohr | `phone` | `0,-37 0,-29 0,-15 8,-27 5,-36 -6,-22 -2,-15 -2,-8 -4,0 2,-8 4,0` |
| Fotografieren | `photo` | `-1,-37 0,-29 0,-15 6,-23 10,-31 4,-20 11,-28 -2,-8 -5,0 3,-8 5,0` |

- **Kinder** bekommen `size:.55` bis `.7`, keine eigene Zeichnung.
- **Atmen:** Kopf und Schulter um 0.5 bis 1 heben, `time` um 1900.
- **Reden:** Kopf um 1.5 vor und zurück, `time` um 900.
- **Gehen und Laufen** brauchen vier Haltungen: zwei Schritte, danach dieselben mit vertauschten Punktpaaren 3, 4 und 5, 6 sowie 7, 8 und 9, 10. Zu sehen in `walk` und `jog` in `src/figures.js`.
- **Tempo und Schritt** gehören zusammen: gehen `time` 1100 bei 8 bis 18, laufen 700 bei etwa 62, rennen 420 bei 90 und mehr. Sonst rutschen die Füße.
- **Hut, Rucksack, Schläger, Glas** hängen mit `follow` an Punkt 0, 1, 4 oder 6 und bewegen sich von selbst mit.

### 8.3 Bewegungen zum Übernehmen

Jede davon steht als Teil in einer Zeichnung. Ein `<g transform="translate(x y)">` außen herum schiebt sie an ihren Platz.

**Blinken**

```html
<circle data-do="phase" data-t="1000" data-a="0" data-b="500" cy="-30" r="4" fill="#f2c230"/>
```

**Zwei Bilder im Wechsel, etwa Tür zu und auf**

```html
<g data-do="phase" data-t="3000" data-a="0" data-b="2000"><path class="w" d="M-7 1V-26H7V1Z"/></g><g data-do="phase" data-t="3000" data-a="2000" data-b="3000"><path class="f" d="M-7 1V-26H7V1Z"/></g>
```

**Dampf und Rauch, drei Wolken versetzt**

```html
<circle data-do="pulse" data-p="0" cy="-30" r="3" fill="#8b90a0"/><circle data-do="pulse" data-p="0.3" cx="4" cy="-37" r="4" fill="#8b90a0"/><circle data-do="pulse" data-p="0.6" cx="9" cy="-46" r="5" fill="#8b90a0"/>
```

**Pendeln, etwa Schaukel oder Glocke**

```html
<g transform="translate(0 -44)"><g data-do="along" data-t="1600" data-path="0 0 0 -28|400 0 0 0|800 0 0 28|1200 0 0 0|1600 0 0 -28"><path class="x" d="M0 0V24"/><circle cy="27" r="4" fill="#d6006e"/></g></g>
```

**Auf und ab, etwa Aufzug oder Eimer**

```html
<g data-do="along" data-t="4000" data-path="0 0 -6 0|1500 0 -40 0|2200 0 -40 0|3700 0 -6 0|4000 0 -6 0"><path class="w" d="M-6-5H6V5H-6Z"/></g>
```

**Hin und zurück mit Umdrehen, etwa Wachgang**

```html
<g data-do="along" data-t="4000" data-path="0 -20 -8 0|1900 20 -8 0|2000 20 -8 180|3900 -20 -8 180|4000 -20 -8 360"><path class="f" d="M-6-4 7 0-6 4Z"/></g>
```

**Steigen und verschwinden, etwa Luftballon**

```html
<g data-do="along" data-t="3500" data-path="0 0 -20 0|1200 5 -34 6|2400 -2 -50 -6|3400 4 -75 4"><path class="a" d="M0 6V18"/><ellipse rx="5" ry="6" fill="#d6006e"/></g>
```

**Rad mit Speichen**

```html
<g data-do="spin" data-x="0" data-y="-8" data-r="8"><circle class="x" r="8"/><path class="x" stroke-width="1.2" d="M-8 0H8M0-8V8"/></g>
```

**Flamme**

```html
<path data-do="blaze" data-x="0" data-y="0" data-p="1" d="M-6 0Q-8-9 0-18 8-9 6 0Z" fill="#e8602c"/>
```

**Tropfen und fallende Blätter**

```html
<g transform="translate(6 -46)"><circle data-do="fall" data-p="0" data-slow="1" r="2.4" fill="#e8602c"/></g><g transform="translate(-6 -46)"><circle data-do="fall" data-p="0.5" data-slow="1" r="2.4" fill="#f2c230"/></g>
```

Gut zu wissen:

- Mit `phase` lassen sich beliebig viele Bilder nacheinander zeigen. Die Zeiten müssen lückenlos aneinanderstoßen, sonst blinkt es.
- Zwei Bewegungen auf einmal: zwei `<g>` ineinander, jedes mit eigenem `data-do`.
- `along` ist gleichmäßig schnell von Punkt zu Punkt. Ein Wurf wirkt erst mit drei bis fünf Punkten im Bogen echt, oben dichter beieinander.
- Etwas, das nur einmal passieren soll: `during` zusammen mit `age` und `trap` oder `lives`.
- Durchgänge von Figur und Ding gleich lang machen (`time` und `data-t`), dann passt die Hand zum Ball. Beide brauchen dazu dieselbe Uhr: am einfachsten gehört das Ding in `air` der Figur.

### 8.4 Zehn fertige Beispiele

**A. Bewegt sich an seinem Platz**

```js
// src/motive/wegrand/bouncyBall.js
// A bouncing ball that nobody has picked up yet.
motif('Flummi',{
  things:{
    bouncyBall:'<g data-do="along" data-t="1800" data-path="0 -24 -4 0|300 -14 -30 120|600 -4 -4 240|850 5 -20 340|1100 14 -4 440|1300 20 -11 520|1500 26 -4 600|1800 30 -4 640"><circle r="4" fill="#d6006e" stroke="#20242f" stroke-width="1.4"/><path d="M-3-1Q0-3 3-1" fill="none" stroke="white" stroke-width="1.2"/></g>'
  },
  rules:{bouncyBall:{sights:1,weather:['sun','rain','mixed'],day:true}}
});
```

**B. Jedes Mal etwas anderes.** `pick` gibt erst alles einmal aus, bevor sich etwas wiederholt. `shown` bringt die einzelnen Dinge in den Katalog.

```js
// src/motive/wegrand/lostThings.js
// Somebody has lost something, and somebody else has put it on a post.
motif('Fundstück am Pfosten',{
  things:{
    glove:'<path class="x" d="M0 1V-20"/><path d="M-5-18V-27L-9-31-7-34-4-31V-38H-1V-39H2V-38H5V-18Z" fill="#d6006e" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6-20H6" stroke="white" stroke-width="2.6" stroke-linecap="round"/>',
    lostHat:'<path class="x" d="M0 1V-26"/><path d="M-6-25Q-6-35 0-35T6-25H13" fill="#f2c230" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>'
  },
  rules:{
    LOST:{sights:1,dark:1,
      scene(x,{put,pick,things}){const what=pick('lost',['glove','lostHat']);put(x,things[what],{name:what,back:true});return 60}
    },
    glove:{shown:'LOST'},lostHat:{shown:'LOST'}
  }
});
```

**C. Passiert, wenn das Männchen vorbeikommt.** `age:0` und `trap:true` gehören zusammen.

```js
// src/motive/wegrand/jackBox.js
// The lid flies open as soon as the hero comes past.
motif('Springteufel',{
  things:{
    jackBox:'<g data-do="during" data-a="0" data-b="60000"><path class="x" d="M0-18-5-22 5-26-5-30 5-34 0-38"/><circle cy="-42" r="6" fill="#d6006e" stroke="#20242f" stroke-width="1.8"/><path d="M-5-46-9-53 0-48 9-53 5-46Z" fill="#3a45d6" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/></g><path d="M-12 1V-18H12V1Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><circle cy="-8" r="3.4" fill="#d6006e"/>'
  },
  rules:{
    JACKBOX:{sights:1,day:true,once:true,weather:['sun','rain','mixed'],
      scene(x,{put,things}){put(x+10,things.jackBox,{name:'jackBox',back:true,age:0,trap:true});return 80}
    },
    jackBox:{shown:'JACKBOX'}
  }
});
```

**D. Zwei im selben Takt.** Mit `shift:0` beginnen beide zugleich. Treffen sich Hände, ist ihr Abstand gut doppelt so groß wie der x-Wert der Hand.

```js
// src/motive/menschen/highFive.js
// Two friends meet: both swing back and clap in the middle at the same moment.
motif('Abklatschen',{
  figures:{
    highFive:{time:1600,poses:[
      '0,-37 0,-29 0,-15 -4,-34 -7,-41 -6,-23 -5,-16 2,-8 3,0 -2,-8 -3,0',
      '2,-36 1,-28 0,-15 8,-33 15,-38 -6,-23 -5,-16 3,-8 4,0 -2,-8 -3,0',
      '0,-37 0,-29 0,-15 6,-23 5,-16 -6,-23 -5,-16 2,-8 3,0 -2,-8 -3,0'
    ]}
  },
  rules:{
    HIGHFIVE:{people:1,
      scene(x,{person}){person(x-16,'highFive',{shift:0});person(x+16,'highFive',{shift:0,left:true})}
    }
  }
});
```

**E. Nur aus Vorhandenem.** So entstehen die meisten Witze: bekannte Leute in einer neuen Lage.

```js
// src/motive/menschen/wcQueue.js
// One small house, three who have to wait, and nobody comes out.
motif('Schlange vor dem WC',{
  rules:{
    WCQUEUE:{sights:1,day:true,once:true,wide:true,weather:['sun','mixed'],
      scene(x,{put,person,things}){
        put(x+14,things.toilet,{name:'toilet',back:true,room:50});
        person(x+54,'watchLook',{left:true});person(x+82,'phone',{left:true});person(x+110,'listen',{left:true});
        return 190;
      }
    }
  }
});
```

**F. Eine Verfolgung.** Beide haben dasselbe Tempo, deshalb bleibt der Abstand.

```js
// src/motive/menschen/letterChase.js
// The wind has taken a letter. Somebody runs after it and never quite gets it.
motif('Dem Brief hinterher',{
  figures:{
    letterChase:{time:420,poses:[
      '10,-36 7,-28 0,-16 14,-33 20,-39 0,-24 -6,-20 9,-14 9,-5 -7,-11 -14,-12',
      '10,-34 7,-26 0,-14 14,-31 21,-36 3,-19 7,-15 4,-7 -1,0 5,-10 -4,-11',
      '10,-36 7,-28 0,-16 14,-33 20,-39 0,-24 -6,-20 -7,-11 -14,-12 9,-14 9,-5',
      '10,-34 7,-26 0,-14 14,-31 21,-36 3,-19 7,-15 5,-10 -4,-11 4,-7 -1,0'
    ]}
  },
  things:{
    letter:'<g data-do="buzz" data-p="0"><path d="M-8-50H8V-39H-8Z" fill="white" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-8-50 0-43 8-50" fill="none" stroke="#20242f" stroke-width="1.4" stroke-linejoin="round"/></g>'
  },
  rules:{
    LETTERCHASE:{people:1,moves:true,day:true,once:true,weather:['sun','mixed'],
      scene(x,{put,behind,edge,things}){behind('letterChase',96);put(edge+8,things.letter,{v:96,name:'letter'})}
    },
    letterChase:{foot:true},letter:{shown:'LETTERCHASE'}
  }
});
```

**G. Das Männchen hält an.** Dazu in `src/regie.js` bei `RUN.extra`: `['dandelion']`.

```js
// src/motive/held/dandelion.js
// Stops and blows: the seeds fly away.
motif('Pusteblume',{
  figures:{
    dandelion:{time:2400,poses:[
      '3,-36 1,-28 -1,-15 6,-21 11,-27 -5,-21 -4,-14 2,-8 3,0 -3,-8 -4,0',
      '6,-34 2,-27 -2,-15 7,-20 12,-27 -4,-20 -3,-14 2,-8 3,0 -3,-8 -4,0'
    ],
      air:'<g data-do="follow" data-j="4"><path class="x" d="M0 4V-5"/><circle cy="-8" r="3.6" fill="#dfe2ea" stroke="#20242f" stroke-width="1.2"/></g>'
        +[0,300,600].map((ms,i)=>`<g data-do="along" data-t="2400" data-path="0 13 -35 0|${ms+400} 13 -35 0|${ms+1300} ${28+i*4} ${-42-i*3} 60|${ms+1750} ${40+i*6} ${-47-i*2} 120"><path d="M0 3V-1M-2.5-3 0-1 2.5-3M0-1V-4" fill="none" stroke="#8b90a0" stroke-width="1.3" stroke-linecap="round"/></g>`).join('')}
  },
  rules:{dandelion:{halt:true,ms:2600,weather:['sun','mixed'],day:true}}
});
```

**H. Das Männchen im Laufen.** Dazu in `src/regie.js` bei `RUN.extra`: `['skip']`.

```js
// src/motive/held/skip.js
// Skips along like a child, for sheer joy.
motif('Hopserlauf',{
  figures:{
    skip:{time:760,poses:[
      '3,-43 1,-35 0,-21 7,-41 11,-48 -6,-29 -10,-23 8,-20 7,-12 -2,-13 -5,-5',
      '2,-37 1,-29 0,-15 2,-21 4,-14 -2,-21 0,-14 2,-8 2,0 -3,-8 -9,-4',
      '3,-43 1,-35 0,-21 -6,-29 -10,-23 7,-41 11,-48 -2,-13 -5,-5 8,-20 7,-12',
      '2,-37 1,-29 0,-15 -2,-21 0,-14 2,-21 4,-14 -3,-8 -9,-4 2,-8 2,0'
    ]}
  },
  rules:{skip:{rush:3000,speed:74}}
});
```

**I. Landschaft.** Dazu in `src/regie.js` in einer Gegend: `['wood','hochsitz','mountains',…]`.

```js
// src/motive/landschaft/hochsitz.js
// A raised hide at the edge of the wood.
motif('Hochsitz',{
  things:{
    hochsitz:'<path d="M-10 1-6-26M10 1 6-26M-9-8H9M-8-17H8" fill="none" stroke="#c3c7d0" stroke-width="2.2" stroke-linecap="round"/><path d="M-10-42H10V-26H-10Z" fill="#dfe2ea"/><path d="M-13-41 0-50 13-41Z" fill="#c3c7d0"/><path d="M-6-37H6V-32H-6Z" fill="white"/>'
  },
  rules:{hochsitz:{half:16}}
});
```

**J. Am Himmel, nah und fern.** Eine Zeichnung darf auch zusammengesetzt werden, solange dabei kein Zufall vorkommt.

```js
// src/motive/himmel/wildGeese.js
// Wild geese in formation, sometimes near, sometimes far away.
motif('Wildgänse',{
  things:{
    wildGeese:[[0,-41],[-13,-46],[-13,-36],[-26,-51],[-26,-31]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M5 0Q0 2-5 0" fill="none" stroke="#8b90a0" stroke-width="2" stroke-linecap="round"/><path data-do="phase" data-t="500" data-a="0" data-b="250" d="M0 0-4-6" stroke="#8b90a0" stroke-width="1.6" stroke-linecap="round"/><path data-do="phase" data-t="500" data-a="250" data-b="500" d="M0 0-4 5" stroke="#8b90a0" stroke-width="1.6" stroke-linecap="round"/></g>`).join('')
  },
  rules:{wildGeese:{sky:26,deep:-57}}
});
```

### 8.5 Eine weitere Fassung ohne Regie

Manches kommt als Platzhalter vor, und der Ablauf wählt jedes Mal eine andere Fassung. Dafür reicht eine Regel beim Namen der Figur, `src/regie.js` bleibt unverändert:

| Regel | Was abgewechselt wird | Braucht außerdem |
| --- | --- | --- |
| `runner:true` | gewöhnliche Läufer, die überholen oder entgegenkommen | `foot:true` |
| `drone:true` | womit die Drohne das Männchen begleitet | `rush`, `speed` |
| `pram:true` | was das Männchen schiebt | `rush`, `speed` |
| `notice:true` | wie es merkt, dass die Uhr nicht läuft | nichts |
| `wear:true` | wo es sich anzieht | ein Ereignis, siehe `CHAIR` |
| `ten:true` | Disziplinen des Zehnkampfs | ein Ereignis, siehe `HIGHJUMP` |
| `leap:true` | worüber es springt | ein Ding, höchstens 24 hoch |
| `vault:true` | wie es über den Kilometerstein kommt | `over`, die Figur mit `once:true` |

Das ist der einfachste Weg zu mehr Abwechslung: ein Läufer mit anderer Frisur, eine neue Art, sich an die Stirn zu schlagen.

### 8.6 Wo im Lauf etwas vorkommen kann

| Liste in `regie.js` | Wann | Wie oft |
| --- | --- | --- |
| `BEFORE.plan` | als Erstes zu Hause | eines je Lauf |
| `BEFORE.warm`, `BEFORE.strong` | vor dem Start | drei oder vier und eines |
| `BEFORE.start` | direkt vor der Startlinie | eines |
| `RUN.easy` | zweiter Kilometer, noch ruhig | eines |
| `RUN.light` | Ampel | eines |
| `RUN.faster`, `RUN.jump` | Mitte | im Wechsel mit Hügel und Ferne |
| `RUN.water`, `RUN.relief` | Mitte, `relief` mindestens zwei Kilometer nach dem Trinken | eines, `relief` nur nach `drink` |
| `RUN.photo`, `RUN.place` | Mitte | je eines, `place` manchmal zwei |
| `RUN.snow` | Mitte, nur im Winter | eines |
| `RUN.extra` | zweite Hälfte eines Kilometers | mehrere, füllt die freien Stellen |
| `AFTER.finish` | gleich hinter dem Ziel | eines |
| `AFTER.cool`, `AFTER.rest` | danach | zwei Drittel der Läufe, eines |
| `AFTER.outside`, `AFTER.home` | zum Schluss draußen oder daheim | eines von beiden |

In einer Folge dürfen neben eigenen Namen auch diese Ereignisse stehen:

| Name | Wirkung |
| --- | --- |
| `RUN` | ein Stück nur laufen |
| `HILL`, `FAR`, `BRIDGE`, `DIP`, `UNDERPASS` | Hügel, in die Ferne und zurück, Brücke, Senke, Unterführung |
| `STOP`, `RECORD` | Uhr anhalten, wieder starten. Immer als Paar und nur nach einem Halt |
| `GAP`, `forgotStart` | ohne laufende Uhr weiterlaufen, es merken. Nur zwischen `STOP` und `RECORD` |

Beispiel: `['SNACK','sausage','STOP','GAP','forgotStart','RECORD']` heißt Bude, Wurst, Uhr vergessen, gemerkt. Meistens **nicht** selbst hineinschreiben: Der Ablauf hängt das Vergessen von allein an Halte an, zwei- bis fünfmal je Lauf.

**Wetter und Tageszeit.** Von zehn Läufen sind vier wechselhaft, drei sonnig, zwei im Winter und einer im Regen. Je ein Drittel beginnt vor Sonnenaufgang (dunkel bis Kilometer 2 oder 3), endet im Dunkeln (ab Kilometer 7 oder 8) oder bleibt hell. Was es bedeutet:

| Regel | Kommt etwa vor in |
| --- | --- |
| kein `weather` | allen Läufen |
| `weather:['sun','rain','mixed']` | 8 von 10 |
| `weather:['sun','mixed']` | 7 von 10 |
| `weather:['sun']` | 3 von 10 |
| `weather:['winter']` | 2 von 10, dort sind neue Ideen besonders willkommen |
| `weather:['rain']` | 1 von 10 und in Schauern bei wechselhaftem Wetter |
| nur `dark`, ohne `sights` | nur auf den dunklen Kilometern |

Jede weitere Bedingung macht ein Motiv seltener. Wer drei davon setzt, sollte `2` statt `1` angeben.

### 8.7 Eigene Ereignisse

Nur nötig, wenn das Männchen selbst mehrere Schritte tut. Die Bausteine in `during(t)`, mit Vorbildern in `src/story.js`:

| Was | Wie | Vorbild |
| --- | --- | --- |
| Es wechselt die Haltung | `if(t>900)become(FIGS.coffee,fig!==FIGS.coffee)` | `COFFEE` |
| Es verschwindet in etwas | `visible=t<500\|\|t>3500` | `TOILET`, `WARDROBE` |
| Das Ding wackelt | `hut.shake=Math.sin(t/30)`, danach `0` | `TOILET` |
| Am Ding läuft etwas ab | `put(…,{age:0})` und `box.age=t`, im Ding `during` oder `along` | `LAUNDRY` |
| Es läuft unter etwas durch | Ding mit `front:true` und `street`, dann `now={pass:…}` | `UNDERPASS` |
| Es springt über mehrere | `now={over:…,x,range,more:2,gap:82}` | `HURDLES` |
| Zwei halten etwas, und es geht durch | `pane('…','…')` | `PANE` |

Ein Ereignis steht unter seinem großgeschriebenen Namen in `EVENTS`, dazu eine Folge in `regie.js`. Es gilt alles aus Abschnitt 4 F: `free` oder `makeRoom`, dann `end` setzen, dann genau ein `now`. Danach unbedingt `npm run viele`.

### 8.8 Treffer beim Werfen

Kugel, Diskus und Speer treffen etwas, und jedes Mal etwas anderes. Die Ziele stehen in `src/combos.js`, neue Ideen dafür in [geschichten-und-kombinationen.md](geschichten-und-kombinationen.md). Ein weiteres Ziel ist nur ein Eintrag in `THROW`:

- `at`: Entfernung vom Werfer bis zum Treffer, bei der Kugel etwa 78, beim Diskus 206, beim Speer 240.
- `room`: Breite des Ziels. `weather`: Pflicht.
- Im `svg` läuft alles im Takt des Wurfs, also `data-t="6600"`. Die Kugel landet bei 2640, der Speer bei 2720, der Diskus bei 2800. Was sich beim Treffer ändert, beginnt genau dort. Danach hebt der Kampfrichter die Fahne, und es ist Pause.

### 8.9 Was eine Szene lustig macht

- **Eine Erwartung, die nicht aufgeht:** Der Bote mit dem Pizzaturm, der wackelt und doch nie fällt.
- **Falscher Ort:** jemand bügelt, strickt oder schläft an der Laufstrecke.
- **Falsche Größe:** kleines Kind mit großer Trommel, großer Hund auf kleinem Rad.
- **Tiere benehmen sich wie Menschen**, aber nur ein bisschen.
- **Wiederkehr:** Was am Anfang unbeachtet dastand, spielt später eine Rolle.
- **Ruhe daneben:** Einer tobt, der andere liest weiter Zeitung.

Ein Witz je Szene. Er muss in zwei Sekunden zu verstehen sein, denn so lange ist sie im Blick, und ohne Text.

### 8.10 Wo noch Platz ist

Vorher `docs/katalog.md` durchsuchen, es gibt schon sehr viel. Gebraucht wird weniger Neues vom Gleichen als das hier:

- **Winter und Regen:** Dort wiederholt sich am ehesten etwas.
- **Dunkelheit:** Dinge mit eigenem Licht, die nur nachts wirken.
- **Miteinander:** Leute, die aufeinander reagieren, statt Einzelne nebeneinander.
- **Kleines:** Motive unter 30 Breite passen fast immer noch dazwischen.
- **Fassungen** nach Abschnitt 8.5.

Weniger gebraucht werden noch mehr Städte, Stände und Einzelne, die auf der Stelle turnen. Ein schwaches Motiv zu verbessern ist genauso viel wert wie ein neues.

### 8.11 Gruppen

Gruppen stehen als `CLUSTERS` in `src/combos.js`: mindestens sechs, besser acht Motive, die zusammenpassen und an ihrem Platz bleiben. Bei jedem Auftritt wird ausgelost, wie viele kommen (zwei bis sechs, alle Anzahlen gleich oft), welche es sind und in welcher Reihenfolge sie stehen. `take()` wählt aus, `arrange()` rechnet die Abstände.

- `room` ist die Breite, die das Motiv braucht, zu beiden Seiten gleich weit von seiner Mitte.
- `left:true` schaut nach links zu den anderen. Steht das Motiv ganz links, dreht es sich um.
- `keep:true` bleibt direkt hinter dem Motiv davor. Nur nötig, wenn beide zusammengehören, zum Beispiel Werfer und Fänger. Solche Paare kommen ganz oder gar nicht.
- In jedem Wetter, das für die Gruppe erlaubt ist, müssen sechs Motive übrig bleiben, die dazu passen.
- Keine Gruppe wird breiter als `WIDEST`. Deshalb immer auch schmale Motive dazunehmen.
- Wer nur zuschaut oder herumliegt (Klatschende, Leitkegel, Eimer), steht in `ASIDE`. Mindestens ein Motiv der Auswahl ist nicht daraus.

## 9. Prüfen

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

## 10. Fertig ist es, wenn

- [ ] das Motiv ohne Erklärung zu erkennen ist, bei Tag und, falls es dort vorkommt, bei Nacht
- [ ] alle Fragen aus Abschnitt 5 beantwortet und eingetragen sind
- [ ] die Vorschau im Katalog die Szene richtig zeigt
- [ ] `npm test` in Chromium, Firefox und WebKit grün ist und `npm run viele` nichts Neues meldet
- [ ] `npm run katalog` die Liste in `docs/katalog.md` erneuert hat
- [ ] der Pull Request Bild, Startnummer und Prüfergebnis enthält, und offene Punkte ehrlich nennt
- [ ] die Befunde des Codex-Reviews behoben sind

Danach entscheidet Frank März. In MissingMile erscheint Neues erst, wenn dort die nächste Version übernommen wird.
