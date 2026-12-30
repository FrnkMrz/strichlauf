// npm run motive -- wave,bench alps     draws figures and things large, into bilder/motive.png
// A figure is shown at eight moments, a thing at four. Red lines: ground, top of the picture and the highest place for a head.
const fs=require('node:fs'),path=require('node:path'),names=process.argv.slice(2).join(',').split(',').filter(Boolean),out=path.join(__dirname,'../bilder');
if(!names.length){console.error('Aufruf: npm run motive -- name,name,…');process.exit(1)}
require('./seite.cjs')(async({open})=>{
  const page=await open(1400),unknown=await page.evaluate(names=>{
    const {FIGS,poseAt,bodyPath,draw,animate,piece,line}=story.inside,unknown=[];
    const all=document.createElement('main');document.body.replaceChildren(all);
    for(const name of names){
      const f=FIGS[name],thing=STORY_THINGS[name];
      if(!f&&!thing){unknown.push(name);continue}
      const row=document.createElement('p'),title=document.createElement('b');title.textContent=name;row.append(title,document.createElement('br'));
      for(let i=0;i<(f?8:4);i++){
        const g=piece('g',{}),extra=piece('g',{}),svg=piece('svg',{});
        if(f){
          const t=f.once?i/7*f.time*(f.keys.length-1)/f.keys.length:i/8*f.time,joints=poseAt(f,t),body=line('#20242f',3.6);
          body.setAttribute('d',bodyPath(joints));draw(f.floor+f.air,extra);
          g.append(body,piece('circle',{r:5,fill:'#d6006e',cx:joints[0][0],cy:joints[0][1]}),extra);animate(extra,joints,t);
        }else{draw(thing,extra);g.append(extra);animate(extra,poseAt(FIGS.walk,0),[200,1100,2400,4100][i])}
        svg.append(g);row.append(svg);all.append(row);
        const box=g.getBBox(),half=Math.min(360,Math.max(36,-box.x,box.x+box.width)+6);
        for(const y of [0,-59,-60.5])svg.prepend(piece('path',{d:`M${-half} ${y}H${half}`,stroke:'#ff8080','stroke-width':.4}));
        svg.setAttribute('viewBox',`${-half} -66 ${2*half} 76`);svg.setAttribute('width',half*4*Math.min(1,330/(half*4)*(f?.5:1)));svg.setAttribute('height',76*2*Math.min(1,330/(half*4)*(f?.5:1)));
      }
    }
    return unknown;
  },names);
  if(unknown.length){console.error('Unbekannt: '+unknown.join(', '));process.exitCode=1}
  fs.mkdirSync(out,{recursive:true});await page.screenshot({path:path.join(out,'motive.png'),fullPage:true});
  console.log('bilder/motive.png');
}).catch(e=>{console.error(e);process.exit(1)});
