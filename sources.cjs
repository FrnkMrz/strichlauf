// What belongs together, in the right order. Used by the build, the page for trying out and the tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),src=path.join(__dirname,'src');
const folder=path.join(src,'motive');
const motifs=()=>fs.readdirSync(folder,{recursive:true}).filter(name=>name.endsWith('.js')).map(name=>name.split(path.sep).join('/')).sort();
// All motifs in one script. A slip in one of them is reported with its file. With names every motif knows where it comes from.
const bundle=names=>motifs().map(name=>{
  const code=fs.readFileSync(path.join(folder,name),'utf8');
  try{new vm.Script(code,{filename:'src/motive/'+name})}catch(e){throw new Error(e.stack.split('\n').slice(0,5).join('\n'))}
  return (names?`motif.file=${JSON.stringify(name.slice(0,-3))};\n`:'')+code;
}).join('');
const read=name=>fs.readFileSync(path.join(src,name),'utf8');
const all=()=>['figures.js','stick.js','motif.js'].map(read).join('')+bundle()+['regie.js','combos.js','story.js'].map(read).join('');
module.exports={motifs,bundle,all,read};
