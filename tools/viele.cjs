// npm run viele     watches many runs at four widths for a minute: is it too crowded, does anything stand inside something else, are the kilometres equally long, does the hero run alone for long?
// Then it tells how often each name has been met, the rarest first.
const LIMIT={crowd:.2,crossed:.02,slow:56,fast:33,waiting:3,alone:8};
require('./seite.cjs')(async({strip})=>{
  const seen={};let runs=0;
  await Promise.all([423,503,563,1008].map(async width=>{
    const page=await strip(width),r=await page.evaluate(([LIMIT,wide])=>{
      const end=Date.now()+45000,bad=[],seen={},most={crowd:0,crossed:0,waiting:0,slow:0,fast:99,alone:0};let runs=0;
      for(let seed=1;Date.now()<end;seed++){
        story.restart(seed);runs++;let all=0,full=0,mixed=0,alone=0,worst=0,waiting=0,s;
        for(let i=0;i<1500;i++){
          s=story.advance(400);
          if(s.part==='run'){all++;if(s.crowd>4)full++;if(s.crossed.length)mixed++}
          if(s.part!=='after'&&s.marks.length&&s.X>s.marks[0]+3300)worst=Math.max(worst,alone=s.company?0:alone+.4);
          waiting=Math.max(waiting,s.waiting);
          if(s.told.at(-1)==='END')break;
        }
        for(const name of new Set([...s.met,...s.told]))seen[name]=(seen[name]||0)+1;
        const crowd=full/all,crossed=mixed/all,slow=Math.max(...s.laps),fast=Math.min(...s.laps);
        for(const [k,v] of Object.entries({crowd,crossed,slow,waiting,alone:worst}))most[k]=Math.max(most[k],v);most.fast=Math.min(most.fast,fast);
        // In a wide picture more is in sight at once, that is all right.
        if(!wide&&crowd>LIMIT.crowd||crossed>LIMIT.crossed||slow>LIMIT.slow||fast<LIMIT.fast||worst>LIMIT.alone||waiting>LIMIT.waiting)bad.push(`${seed} (Gedränge ${crowd.toFixed(2)}, übereinander ${crossed.toFixed(3)}, Kilometer ${fast.toFixed(0)} bis ${slow.toFixed(0)} s, allein ${worst.toFixed(0)} s, wartend ${waiting})`);
      }
      return {runs,most,bad,seen};
    },[LIMIT,width>600]);
    runs+=r.runs;for(const [name,n] of Object.entries(r.seen))seen[name]=(seen[name]||0)+n;
    const m=r.most;console.log(`Breite ${width}: ${r.runs} Läufe, höchstens Gedränge ${m.crowd.toFixed(2)}, übereinander ${m.crossed.toFixed(3)}, wartend ${m.waiting}, allein ${m.alone.toFixed(0)} s, Kilometer ${m.fast.toFixed(0)} bis ${m.slow.toFixed(0)} s`);
    // One odd run, or one in fifty, is chance. The rules are made for a strip of about 500, much wider ones are only shown for comparison.
    if(r.bad.length)console.log(`  auffällig ${r.bad.length}: `+r.bad.slice(0,8).join('; '));
    if(width<600&&r.bad.length>Math.max(1,r.runs/50))process.exitCode=1;
  }));
  if(process.exitCode)console.log('Zu viele auffällige Läufe.');
  const never=[];await strip(503).then(async page=>{for(const n of await page.evaluate(()=>[...new Set([...story.inside.RUN.people,...story.inside.RUN.sights,...story.inside.RUN.dark])]))if(!seen[n])never.push(n)});
  console.log(`\nIn ${runs} Läufen getroffen, je hundert Läufe:\n`+Object.entries(seen).sort((a,b)=>a[1]-b[1]).map(([n,k])=>`${n} ${(k/runs*100).toFixed(1)}`).join(', '));
  if(never.length)console.log('\nNie getroffen: '+never.join(', '));
}).catch(e=>{console.error(e);process.exit(1)});
