// Puts everything into one file for other pages: dist/strichlauf.js and dist/strichlauf.css.
const fs=require('node:fs'),path=require('node:path'),{version}=require('./package.json');
const read=name=>fs.readFileSync(path.join(__dirname,'src',name),'utf8'),dist=path.join(__dirname,'dist');
const note=`/*! Strichlauf ${version}, https://github.com/FrnkMrz/strichlauf\n * Code: AGPL-3.0-only. Drawings: CC BY-NC 4.0, no commercial use, Strichlauf, Frank März and contributors. */\n`;
fs.mkdirSync(dist,{recursive:true});
fs.writeFileSync(path.join(dist,'strichlauf.js'),note+['figures.js','stick.js','story-figures.js','story.js'].map(read).join(''));
fs.writeFileSync(path.join(dist,'strichlauf.css'),note+read('strichlauf.css'));
for(const name of ['LICENSE','LICENSE-ZEICHNUNGEN.txt'])fs.copyFileSync(path.join(__dirname,name),path.join(dist,name));
console.log('dist/ bereit, Version '+version);
