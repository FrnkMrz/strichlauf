// npm run szenen -- bank wave:0:4:600     finds runs in which something can be seen, and takes pictures of them, into bilder/szenen.png
// name:wait:count:apart — how long to wait after it has come into view, how many pictures, and how many milliseconds lie between them.
// Names are those of figures, things and pieces of the landscape, or eclipse. It looks for a minute at most.
const fs=require('node:fs'),path=require('node:path'),out=path.join(__dirname,'../bilder');
const wanted=new Map(process.argv.slice(2).map(a=>{const [name,wait,count,apart]=a.split(':');return [name,[+wait||0,+count||1,+apart||900]]}));
if(!wanted.size){console.error('Aufruf: npm run szenen -- name name:wartezeit:anzahl:abstand …');process.exit(1)}
require('./seite.cjs')(async({open,strip})=>{
  const page=await strip(+process.env.BREITE||503),shots=[],until=Date.now()+60000;
  const known=await page.evaluate(names=>names.filter(n=>n!=='eclipse'&&!(n in STORY_FIGURES)&&!(n in STORY_THINGS)&&!(n in story.inside.HALF)),[...wanted.keys()]);
  if(known.length)console.error('Diesen Namen trägt kein Motiv: '+known.join(', '));
  for(let seed=+process.env.VON||1;wanted.size&&Date.now()<until;seed++)for(let first=true;wanted.size;first=false){
    const hit=await page.evaluate(([seed,names,first])=>{
      if(first)story.restart(seed);
      for(let i=0;i<7000;i++){const s=story.advance(100),name=names.find(n=>s.near.includes(n));if(name)return name;if(s.told.at(-1)==='END')return null}
      return null;
    },[seed,[...wanted.keys()],first]);
    if(!hit)break;
    const [wait,count,apart]=wanted.get(hit);wanted.delete(hit);
    await page.evaluate(ms=>story.advance(ms),wait);
    for(let i=0;i<count;i++){
      shots.push([`${hit} · Startnummer ${seed}`+(count>1?` · ${i+1}`:''),(await page.locator('.stage').screenshot()).toString('base64')]);
      await page.evaluate(ms=>story.advance(ms),apart);
    }
  }
  if(wanted.size){console.error('In einer Minute nicht gefunden: '+[...wanted.keys()].join(', '));process.exitCode=1}
  if(!shots.length)return;
  const sheet=await open(1300);
  await sheet.evaluate(shots=>{const all=document.createElement('main');for(const [title,data] of shots){const p=document.createElement('p'),img=new Image();img.src='data:image/png;base64,'+data;p.append(title,document.createElement('br'),img);all.append(p)}document.body.replaceChildren(all);return Promise.all([...document.images].map(i=>i.decode()))},shots);
  fs.mkdirSync(out,{recursive:true});await sheet.screenshot({path:path.join(out,'szenen.png'),fullPage:true});
  console.log('bilder/szenen.png');
}).catch(e=>{console.error(e);process.exit(1)});
