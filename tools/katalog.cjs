// npm run katalog — generates docs/katalog.md from src/story-figures.js and src/story.js
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const figuresSrc = fs.readFileSync(path.join(root, 'src/story-figures.js'), 'utf8');
const storySrc = fs.readFileSync(path.join(root, 'src/story.js'), 'utf8');

const sandbox = {};
vm.runInNewContext(
  figuresSrc + '\nthis.__exports = { STORY_FIGURES, STORY_THINGS };',
  sandbox
);
const { STORY_FIGURES, STORY_THINGS } = sandbox.__exports;

// Extracts a balanced [...] or {...} literal assigned to `name` in src/story.js,
// supporting comma-separated multi-declarations such as `const REGIONS=[...],WARM=[...],WINTER=[...];`.
function extractLiteral(name, openChar, closeChar) {
  const match = new RegExp(`\\b${name}\\s*=\\s*\\${openChar}`).exec(storySrc);
  if (!match) throw new Error(`Konnte ${name} in src/story.js nicht finden`);
  const start = match.index + match[0].length - 1;
  let depth = 0;
  let quote = null;
  for (let i = start; i < storySrc.length; i++) {
    const ch = storySrc[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === openChar) depth++;
    else if (ch === closeChar && --depth === 0) {
      return vm.runInNewContext('(' + storySrc.slice(start, i + 1) + ')', {});
    }
  }
  throw new Error(`Unvollständiges Literal für ${name} in src/story.js`);
}

const regions = extractLiteral('REGIONS', '[', ']');
const warm = extractLiteral('WARM', '[', ']');
const winter = extractLiteral('WINTER', '[', ']');
const streets = extractLiteral('STREETS', '[', ']');
const half = extractLiteral('HALF', '{', '}');

const landscapeSet = new Set([
  ...regions.flat(),
  ...warm.flat(),
  ...winter.flat(),
  ...streets,
  ...Object.keys(half)
]);
landscapeSet.delete('CITY');

const skySet = new Set([
  'glider', 'jet', 'heli', 'aerobat', 'aerobatRoll',
  'starship', 'falcon', 'catcher', 'capsule',
  'hotAir', 'plane', 'rainbow', 'ufo', 'cloud'
]);

const skylineSet = new Set([
  'skyline', 'rothenberg', 'glatzenstein', 'schnaittach',
  'hohenstein', 'moritzberg', 'lauf', 'nuernberg'
]);
const isSkyline = name => skylineSet.has(name) || /^sky[A-Z]/.test(name);

const figures = Object.keys(STORY_FIGURES).sort();
const allThings = Object.keys(STORY_THINGS).sort();
const skylines = allThings.filter(k => isSkyline(k));
const landscapes = allThings.filter(k => landscapeSet.has(k) && !skySet.has(k) && !isSkyline(k));
const sky = allThings.filter(k => skySet.has(k));
const things = allThings.filter(k => !landscapeSet.has(k) && !skySet.has(k) && !isSkyline(k));

const fmtList = list => list.map(k => `\`${k}\``).join(', ');

const md = `# Strichlauf – Motivkatalog

> Automatisch erzeugt mit \`npm run katalog\`.
> Für die animierte Vorschau aller Motive im Browser siehe [\`demo/katalog.html\`](../demo/katalog.html) (lokal nach \`npm start\` unter \`http://localhost:8010/demo/katalog.html\`).

## Übersicht

| Kategorie | Anzahl |
| --- | ---: |
| Figuren (\`STORY_FIGURES\`) | ${figures.length} |
| Skylines & Heimat-Silhouetten | ${skylines.length} |
| Hintergründe & Landschaften | ${landscapes.length} |
| Himmel & Raketen | ${sky.length} |
| Orte, Gebäude, Fahrzeuge & Dinge | ${things.length} |
| **Gesamt** | **${figures.length + allThings.length}** |

---

## Figuren (${figures.length})

${fmtList(figures)}

## Skylines & Heimat-Silhouetten (${skylines.length})

${fmtList(skylines)}

## Hintergründe & Landschaften (${landscapes.length})

${fmtList(landscapes)}

## Himmel & Raketen (${sky.length})

${fmtList(sky)}

## Orte, Gebäude, Fahrzeuge & Dinge (${things.length})

${fmtList(things)}
`;

fs.writeFileSync(path.join(root, 'docs/katalog.md'), md, 'utf8');
console.log(`docs/katalog.md aktualisiert (${figures.length} Figuren, ${skylines.length} Skylines, ${landscapes.length} Hintergründe, ${sky.length} Himmel, ${things.length} Dinge).`);
