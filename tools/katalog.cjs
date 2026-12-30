// npm run katalog     writes docs/katalog.md, the list of all motifs with their names
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),sources=require('../sources.cjs');
const box={};vm.runInNewContext(sources.read('motif.js')+sources.bundle(true)+';this.all=STORY_MOTIFS',box);
const KINDS={held:'Das Männchen',menschen:'Menschen',wegrand:'Am Wegrand',landschaft:'Landschaft',skylines:'Skylines und Heimat-Silhouetten',himmel:'Himmel und Raketen'};
const of=kind=>box.all.filter(m=>m.file.startsWith(kind+'/')).sort((a,b)=>a.title.localeCompare(b.title,'de'));
fs.writeFileSync(path.join(__dirname,'../docs/katalog.md'),`# Strichlauf – Motivkatalog

> Automatisch erzeugt mit \`npm run katalog\`.
> Mit Bildern, Suche und Vorschau: \`npm start\`, dann <http://localhost:8010/demo/katalog.html>.

| Kategorie | Anzahl |
| --- | ---: |
${Object.entries(KINDS).map(([kind,label])=>`| ${label} | ${of(kind).length} |`).join('\n')}
| **Gesamt** | **${box.all.length}** |
${Object.entries(KINDS).map(([kind,label])=>`
## ${label}

${of(kind).map(m=>`- [${m.title}](../src/motive/${m.file}.js): ${[...new Set([...m.figures,...m.things,...m.rules])].map(name=>'`'+name+'`').join(', ')}`).join('\n')}
`).join('')}`);
console.log(`docs/katalog.md aktualisiert, ${box.all.length} Motive.`);
