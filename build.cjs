// Puts everything into one file for other pages: dist/strichlauf.js and dist/strichlauf.css.
const fs=require('node:fs'),path=require('node:path'),{version}=require('./package.json'),sources=require('./sources.cjs');
const dist=path.join(__dirname,'dist');
const note=`/*! Strichlauf ${version}, https://github.com/FrnkMrz/strichlauf\n * Code: AGPL-3.0-only. Drawings: CC BY-NC 4.0, no commercial use, Strichlauf, Frank März and contributors. */\n`;
fs.mkdirSync(dist,{recursive:true});
fs.writeFileSync(path.join(dist,'strichlauf.js'),note+sources.all());
fs.writeFileSync(path.join(dist,'strichlauf.css'),note+sources.read('strichlauf.css'));
for(const name of ['LICENSE','LICENSE-ZEICHNUNGEN.txt'])fs.copyFileSync(path.join(__dirname,name),path.join(dist,name));
console.log('dist/ bereit, Version '+version);
