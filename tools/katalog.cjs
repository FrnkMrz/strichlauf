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

function extractArray(name) {
  const m = storySrc.match(new RegExp(`\\bconst\\s+${name}\\s*=\\s*(\\[[\\s\\S]*?\\])(?=[,;])`));
  if (!m) return [];
  try {
    return vm.runInNewContext(m[1], {});
  } catch {
    return [];
  }
}

function extractKeys(name) {
  const m = storySrc.match(new RegExp(`\\bconst\\s+${name}\\s*=\\s*\\{([^}]*)\\}`));
  if (!m) return [];
  return [...m[1].matchAll(/([A-Za-z0-9_]+)\s*:/g)].map(r => r[1]);
}

const regions = extractArray('REGIONS');
const warm = extractArray('WARM');
const winter = extractArray('WINTER');
const streets = extractArray('STREETS');
const halfKeys = extractKeys('HALF');

const landscapeSet = new Set([
  ...regions.flat(),
  ...warm.flat(),
  ...winter.flat(),
  ...streets,
  ...halfKeys
]);
landscapeSet.delete('CITY');

const skySet = new Set([
  'glider', 'jet', 'heli', 'aerobat', 'aerobatRoll',
  'starship', 'falcon', 'catcher', 'capsule',
  'hotAir', 'plane', 'rainbow', 'ufo', 'cloud'
]);

const figures = Object.keys(STORY_FIGURES).sort();
const allThings = Object.keys(STORY_THINGS).sort();
const landscapes = allThings.filter(k => landscapeSet.has(k) && !skySet.has(k));
const sky = allThings.filter(k => skySet.has(k));
const things = allThings.filter(k => !landscapeSet.has(k) && !skySet.has(k));

const fmtList = list => list.map(k => `\`${k}\``).join(', ');

const md = `# Strichlauf – Motivkatalog

> Automatisch erzeugt mit \`npm run katalog\`.
> Für die animierte Vorschau aller Motive im Browser siehe [\`demo/katalog.html\`](../demo/katalog.html) (lokal nach \`npm start\` unter \`http://localhost:8010/demo/katalog.html\`).

## Übersicht

| Kategorie | Anzahl |
| --- | ---: |
| Figuren (\`STORY_FIGURES\`) | ${figures.length} |
| Hintergründe & Landschaften | ${landscapes.length} |
| Himmel & Raketen | ${sky.length} |
| Orte, Gebäude, Fahrzeuge & Dinge | ${things.length} |
| **Gesamt** | **${figures.length + allThings.length}** |

---

## Figuren (${figures.length})

${fmtList(figures)}

## Hintergründe & Landschaften (${landscapes.length})

${fmtList(landscapes)}

## Himmel & Raketen (${sky.length})

${fmtList(sky)}

## Orte, Gebäude, Fahrzeuge & Dinge (${things.length})

${fmtList(things)}
`;

fs.writeFileSync(path.join(root, 'docs/katalog.md'), md, 'utf8');
console.log(`docs/katalog.md aktualisiert (${figures.length} Figuren, ${allThings.length} Dinge/Hintergründe).`);
