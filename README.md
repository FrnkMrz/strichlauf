# Strichlauf

**Ein Strichmännchen läuft zehn Kilometer, und unterwegs passiert allerhand.** Ohne Worte, jedes Mal anders zusammengewürfelt: Hunde, Baustellen, Hochzeiten, Raketenstarts, eine vergessene Uhr und am Ende das Bett.

Die Geschichte ist für den Kopf der Webseite [MissingMile](https://missingmile.de) entstanden und bekommt hier ihr eigenes Zuhause, damit auch andere daran zeichnen können.

![Das Männchen läuft am Recyclinghof vorbei](docs/bilder/lauf.png)

## Ansehen

```bash
npm install
npm start
```

Dann <http://localhost:8010> öffnen. Jeder Lauf hat eine Startnummer. Dieselbe Nummer ergibt bei gleich breitem Bild immer denselben Lauf, `?lauf=7` in der Adresse zeigt ihn direkt. Mit `?ohne` läuft das Männchen von links herein, statt aus dem Zeichen aufzustehen.

Alle Motive mit Suche und Vorschau stehen auf <http://localhost:8010/demo/katalog.html>.

## Einbinden

`npm run build` legt `dist/strichlauf.js` und `dist/strichlauf.css` an, ohne weitere Abhängigkeiten.

```html
<link rel="stylesheet" href="strichlauf.css">
<link rel="stylesheet" href="seite.css">
<div class="platz">
  <button type="button" class="strichlauf" id="lauf"></button>
</div>
<script src="strichlauf.js"></script>
<script src="seite.js"></script>
```

```js
// seite.js
const lauf = strichlauf({strip: document.getElementById('lauf')});
```

```css
/* seite.css */
.platz { display: flex; position: relative; }
```

Mehr ist möglich:

| Angabe | Bedeutung |
| --- | --- |
| `watch` | Element mit zwei Kindern für Strecke und Zeit |
| `start` | Zeichen, aus dem das Männchen aufsteht, siehe `demo/demo.js` |
| `units`, `language` | Funktionen, die `km` oder `mi` und die Sprache nennen |
| `label` | Funktion für die Beschriftung des Knopfs, bekommt `true`, solange es läuft |
| `calm` | `true` zeigt nur ein stehendes Bild, bis jemand klickt. Ohne Angabe entscheidet die Einstellung des Geräts |

`lauf.restart(7)` beginnt einen bestimmten Lauf, `lauf.advance(1000)` rückt ihn um eine Sekunde weiter, `lauf.show('BANK')` zeigt nur ein Motiv und wiederholt es bis zum nächsten `restart`.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/motive/` | Alle Motive, jedes in einer eigenen Datei mit Zeichnung, Regeln und Szene |
| `src/regie.js` | Was auf was folgt und welche Landschaften zusammengehören |
| `src/figures.js` | Einzelne Figuren für andere Stellen einer Seite |
| `src/story.js` | Technik: Ablauf und Bewegung |
| `demo/katalog.html`, `docs/katalog.md` | Alle Motive mit Suche und Vorschau, und als Liste (`npm run katalog`) |
| `src/stick.js` | Zeichnet einzelne Figuren |
| `src/strichlauf.css` | Aussehen von Streifen und Uhr |
| `tests/test.cjs` | Prüft die Regeln der Geschichte im Browser |
| `tools/` | Bilder von Motiven und Szenen, Prüfung über viele Läufe |

`npm test` prüft in Chromium, mit `ENGINE=firefox` oder `ENGINE=webkit` in den anderen Browsern. Die Browser holt einmalig `npx playwright install`.

Wer mitmachen will, liest [CONTRIBUTING.md](CONTRIBUTING.md) und für neue Szenen [docs/szenen-bauen.md](docs/szenen-bauen.md).

## Lizenz

| Was | Lizenz |
| --- | --- |
| Programmcode, alles außer den Zeichnungen | [AGPL-3.0](LICENSE) |
| Zeichnungen: `src/figures.js` und in `src/motive/` alles unter `figures` und `things` | [CC BY-NC 4.0](LICENSE-ZEICHNUNGEN.txt), bitte mit „Strichlauf, Frank März und Mitwirkende“ nennen |

**Nicht kommerziell:** Die Zeichnungen darfst du mit Namensnennung weitergeben und verändern, auch in eigenen Videos, solange es nicht um Geld geht. Wer sie kommerziell nutzen will, fragt vorher Frank März, am einfachsten über ein [Issue](https://github.com/FrnkMrz/strichlauf/issues).

Frühere Fassungen, bis Version 0.2.0 vom 30.12.2026, sind unter CC BY 4.0 erschienen und dürfen so weiter genutzt werden.

Name und Logo von MissingMile gehören nicht dazu.
