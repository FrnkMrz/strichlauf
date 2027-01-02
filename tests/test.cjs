// The rules of the story, in a real browser: ENGINE=chromium, firefox or webkit.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),server=require('../demo/server.cjs');
const engine=process.env.ENGINE||'chromium',{[engine]:launcher}=require('playwright');
const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{
  await new Promise(done=>server.listen(0,'127.0.0.1',done));
  const home='http://127.0.0.1:'+server.address().port+'/',browser=await launcher.launch();
  const errors=[],open=async(address,options={},ready=()=>document.querySelector('#story[title] svg[viewBox]'))=>{
    const page=await browser.newPage({locale:'de-DE',viewport:{width:1200,height:700},...options});
    page.on('pageerror',e=>{if(!/^ResizeObserver loop completed/.test(e.message))errors.push(e.message)});
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    await page.goto(home+address);await page.waitForFunction(ready);
    return page;
  };
  try{
  // Every width has a picture, nothing sticks out, and the page can be used by everybody.
  for(const width of [375,1200]){
    const page=await open('?lauf=7',{viewport:{width,height:700}});
    assert.deepEqual(await page.evaluate(()=>[document.documentElement.scrollWidth<=innerWidth,story.moving,$('story').clientWidth>200]),[true,true,true],String(width));
    await page.evaluate(axe);
    assert.deepEqual(await page.evaluate(async()=>(await window.axe.run()).violations.map(v=>v.id)),[]);
    await page.close();
  }
  // Whoever wants less motion gets a still picture and can start it.
  {
    const page=await open('?lauf=7',{reducedMotion:'reduce'}),state=()=>page.evaluate(()=>[story.playing,story.moving,$('story').ariaLabel]);
    assert.deepEqual(await state(),[false,false,'Geschichte weitererzählen']);
    await page.focus('#story');await page.keyboard.press('Enter');
    assert.deepEqual(await state(),[true,true,'Geschichte anhalten']);
    await page.close();
  }
  // Without a sign the figure runs in from the left without a jump and leaves to the right in the end.
  {
    const page=await open('?ohne&lauf=5');
    await page.click('#story');
    assert.deepEqual(await page.evaluate(()=>{
      const wrong=[],hero=[...document.querySelectorAll('#story svg>g>g')].find(g=>g.querySelector(':scope>circle[r="5"]')&&g.querySelector(':scope>path[stroke-width="3.6"]'));
      const at=()=>+hero.getAttribute('transform').match(/translate\((-?[\d.]+)/)[1],wide=$('story').clientWidth/1.05;
      if(document.querySelector('.strichlauf-start'))wrong.push('Zeichen ist da');
      story.restart(5);let x=at();if(x>0)wrong.push('beginnt bei '+x);
      for(let i=0;i<400;i++){story.advance(16);const next=at();if(next<x-.1||next-x>4)wrong.push('Sprung '+x+' '+next);x=next}
      if(Math.abs(x-wide*.42)>1)wrong.push('steht bei '+x);
      let s;for(let i=0;i<6000;i++){s=story.advance(200);if(s.told.at(-1)==='END')break}
      let most=0;for(let i=0;i<3000&&s.told.length;i++){s=story.advance(16);if(s.told.length)most=Math.max(most,at())}
      if(s.told.length||most<wide)wrong.push('geht nicht hinaus '+most);
      return wrong.slice(0,5);
    }),[]);
    await page.close();
  }
  // The built file with nothing but a strip, as the README shows it: no watch, no sign, moving or still.
  require('../build.cjs');
  for(const reducedMotion of ['no-preference','reduce']){
    const page=await open('tests/einbinden.html',{reducedMotion},()=>document.getElementById('lauf').title);
    assert.deepEqual(await page.evaluate(()=>{lauf.restart(7);const s=lauf.advance(60000);return [s.told.length>0,s.watch,document.getElementById('lauf').title]}),[true,'',reducedMotion==='reduce'?'Geschichte weitererzählen':'Geschichte anhalten']);
    await page.close();
  }
  // The example in the README, taken from there word for word.
  {
    const readme=fs.readFileSync(path.join(__dirname,'../README.md'),'utf8'),block=kind=>readme.match(new RegExp('```'+kind+'\\n([^]*?)```'))[1];
    const files={'index.html':['text/html','<!doctype html><html lang="de"><title>Beispiel</title><link rel="icon" href="data:,">'+block('html')],'seite.js':['text/javascript',block('js')],'seite.css':['text/css',block('css')]};
    for(const [name,kind] of [['strichlauf.js','text/javascript'],['strichlauf.css','text/css']])files[name]=[kind,fs.readFileSync(path.join(__dirname,'../dist',name),'utf8')];
    const page=await browser.newPage({viewport:{width:900,height:400}}),missing=[];
    page.on('pageerror',e=>{if(!/^ResizeObserver loop completed/.test(e.message))errors.push(e.message)});
    await page.route('**/*',route=>{
      const name=new URL(route.request().url()).pathname.slice(1)||'index.html',file=files[name];
      if(!file)missing.push(name);
      return file?route.fulfill({contentType:file[0]+'; charset=utf-8',body:file[1]}):route.fulfill({status:404});
    });
    await page.goto(home);await page.waitForFunction(()=>document.querySelector('#lauf[title] svg[viewBox]'));
    assert.deepEqual(await page.evaluate(()=>{const b=document.getElementById('lauf').getBoundingClientRect(),s=document.querySelector('#lauf svg').getBoundingClientRect();return [b.width>850,b.height,s.width===b.width,s.height]}),[true,71,true,71]);
    assert.deepEqual(missing,[]);
    await page.close();
  }
  // A number given right at the beginning is kept, also when the strip becomes visible only later.
  for(const hidden of [false,true]){
    const page=await open('tests/einbinden.html?lauf=7'+(hidden?'&versteckt':''),{},()=>document.getElementById('lauf').title);
    assert.equal(await page.isVisible('#lauf'),!hidden);
    if(hidden)await page.evaluate(()=>{document.getElementById('lauf').hidden=false});
    await page.waitForFunction(()=>lauf.moving);
    assert.deepEqual(await page.evaluate(()=>{
      document.getElementById('lauf').click();
      const plan=lauf.round().join(' ');lauf.restart(7);
      return plan===lauf.round().join(' ')?'':plan;
    }),'',String(hidden));
    await page.close();
  }
  // Every line of every drawing is complete. WebKit alone complains about it, so it is counted here.
  {
    const need={m:2,l:2,t:2,h:1,v:1,c:6,s:4,q:4,a:7,z:0},wrong=[];
    const page=await open('?lauf=1');
    const drawings=await page.evaluate(()=>[...Object.entries({...STORY_FIGURES,...STORY_THINGS}).map(([name,it])=>[name,typeof it==='string'?it:(it.floor||'')+(it.air||'')]),...Object.entries(FIGURES).map(([name,it])=>[name,it.extra||'']),...COMBOS.all().map(c=>['combo_'+c.id,c.svg])]);
    assert(drawings.length>400);
    for(const [name,markup] of drawings)for(const [,d] of markup.matchAll(/ d="([^"]*)"/g))for(const [,letter,rest] of d.matchAll(/([a-df-z])([^a-df-z]*)/gi)){
      const numbers=rest.match(/-?(?:\d*\.\d+|\d+)/g)||[],count=need[letter.toLowerCase()];
      if(count===undefined||(count?!numbers.length||numbers.length%count:numbers.length))wrong.push(name+' '+letter+rest);
    }
    assert.deepEqual(wrong,[]);
    await page.close();
  }
  const page=await open('?lauf=1');
  // As wide as in the header of MissingMile. How much is in sight at once depends on the width, and so do the limits below.
  const WIDTH=503,rest=await page.evaluate(()=>innerWidth-$('story').clientWidth);
  await page.setViewportSize({width:rest+WIDTH,height:700});
  await page.waitForFunction(w=>$('story').clientWidth===w&&$('story').firstChild.getAttribute('viewBox').split(' ')[2]==w/1.05,WIDTH);
  await page.click('#story');
  // Chance only within what belongs together.
  assert.deepEqual(await page.evaluate(()=>{
    let rain=0,dark=0,snow=0,shine=0;
    const wrong=[],seen=new Set(),notice=['forgotStart','slapHead','hammerWatch','pressRunning','lookBack','freakOut'];
    for(let seed=1;seed<=300;seed++){
      story.restart(seed);
      const all=story.round(),at=what=>all.indexOf(what),go=at('START'),stop=at('FINISH');
      const check=(ok,what)=>ok||wrong.push(seed+' '+what+': '+all.join(' '));
      for(const what of all)seen.add(what);
      const beforeOnly=['think','desk','load','satellite','press',...REGIE.BEFORE.warm.filter(n=>!REGIE.AFTER.cool.includes(n)),...REGIE.BEFORE.strong.filter(n=>!REGIE.AFTER.cool.includes(n))];
      const allWarm=[...REGIE.BEFORE.warm,...REGIE.BEFORE.strong];
      all.forEach((what,i)=>{
        if(['think','draw','desk','load','satellite','press',...allWarm].includes(what))check(i<go||i>stop&&!beforeOnly.includes(what),what+' unterwegs');
        if(['LIGHT','RED','GREEN','CROSSING','BARRIER','TRAIN','XMAS','BRIDGE','TUNNEL','SKIER','HILL','FAR','GROUP','puddle','log','barrier','bales','drone','cup','STONE','urgent','LEAP','VAULT','PANE','PANEROLL','UNDERPASS','twirl','LEMONADE','LONGJUMP','TRIPLEJUMP','HIGHJUMP','POLEVAULT','HURDLES'].includes(what))check(i>go&&i<stop,what+' nicht beim Lauf');
        if(['selfie','won','dance','kiss','massage','shower','showerOpen','showerGarden','flat','house','bed','eat'].includes(what))check(i>stop,what+' vor dem Ziel');
        if(what==='cup')check(all[i-1]==='WATER','Becher ohne Wasser');
        if(what==='dance')check(all[i-1]==='BAND','Tanz ohne Musik');
        if(what==='NIGHT')check(i===0&&all.slice(go,stop).includes('DAY')||i>go+(stop-go)/2&&i<stop&&!all.includes('DAY'),'nur morgens oder abends dunkel');
        if(what==='sausage')check(all[i-1]==='SNACK','Wurst ohne Bude');
        if(what==='slice')check(all[i-1]==='PIZZA','Pizza ohne Bude');
        if(what==='kebab')check(all[i-1]==='DONER','Döner ohne Bude');
        if(what==='bouquet')check(all[i-1]==='FLORIST'&&!all.includes('SNOW'),'Blumen ohne Stand oder im Schnee');
        if(what==='cone')check(all[i-1]==='GELATO'&&all.includes('SUN'),'Eis ohne Sonne oder Bude');
        if(what==='straw')check(all[i-1]==='LEMONADE'&&!all.includes('WET')&&!all.includes('SNOW'),'Limonade ohne Stand oder bei Regen');
        if(what==='LEMONADE'&&all.includes('NIGHT'))check(all.slice(0,i).lastIndexOf('NIGHT')<=all.slice(0,i).lastIndexOf('DAY'),'Kind nachts am Limostand');
        if(what==='VAULT')check(all[i-1]==='STONE','Sprung ohne Kilometerstein');
        if(what==='LINE')check(!all.includes('WET')&&!all.includes('SNOW'),'Wäsche hängt im Regen');
        if(what==='COFFEE')check((i<go||i>stop)&&all.indexOf(what)===all.lastIndexOf(what),'Kaffee unterwegs oder doppelt');
        if(what==='LAUNDRY')check(['house','kiss'].includes(all[i-1]),'Waschmaschine nicht daheim');
        if(what==='haunted')check(all.slice(go,i).includes('NIGHT'),'Gespenst am hellen Tag');
        if(what==='SKIER')check(all.slice(go,i).includes('SNOW'),'Ski ohne Schnee');
        if(what==='kiss')check(all[i-1]==='house','Kuss nicht daheim');
        if(what==='drink')check(['WATER','banana','SPAETI'].includes(all[i-1]),'Trinken ohne Wasser');
        if(what==='urgent')check(all.slice(go,i).includes('drink')&&['behindTree','behindBush','TOILET'].includes(all[i+1]),'muss ohne Trinken oder ohne Baum');
        if(what==='TOILET')check(all[i-1]==='urgent','Häuschen ohne Grund');
        if(what==='RED')check(all.slice(i,i+3).join()==='RED,STOP,GREEN','Uhr an der Ampel');
        if(['WARDROBE','CHAIR','HAMPER','LINE','SHOES'].includes(what))check(i<go,'Umziehen unterwegs');
        if(what==='limp')check(all[i-1]==='trip','humpelt ohne Grund');
        if(what==='BARRIER')check(all.slice(i,i+3).join()==='BARRIER,STOP,TRAIN'&&['RECORD','GAP'].includes(all[i+3]),'Uhr an der Schranke');
        if(what==='XMAS')check(all.slice(go,i).includes('SNOW'),'Weihnachtsbaum ohne Schnee');
        if(what==='GAP')check(notice.includes(all[i+1])&&all[i+2]==='RECORD','vergessene Uhr');
      });
      check(all.goalKm>=7&&all.goalKm<=12&&all.filter(what=>what==='STONE').length===all.goalKm-1,'Kilometersteine passen zur Distanz');
      check(all.includes('COFFEE'),'kein Kaffee');
      check(all.filter(what=>['WARDROBE','CHAIR','HAMPER','LINE'].includes(what)).length<2,'zweimal angezogen');
      check(all.filter(what=>['LONGJUMP','TRIPLEJUMP','HIGHJUMP','POLEVAULT','HURDLES'].includes(what)).length<(all.includes('SNOW')?1:2),'Zehnkampf doppelt oder im Schnee');
      check(all.filter(what=>what==='VAULT').length<3,'zu viele Sprünge über Steine');
      const showers=['shower','showerOpen','showerGarden'],shAt=all.findIndex(w=>showers.includes(w));
      check(all.filter(what=>showers.includes(what)).length===1&&shAt>stop&&(!all.includes('house')||shAt<at('house')-1),'nicht im Ziel geduscht');
      // Two kilometres of running, then more and more.
      const second=all.indexOf('STONE',at('STONE')+1),busy=(from,to)=>all.slice(from,to).filter(what=>['PEOPLE','SIGHT','WIDE'].includes(what)).length;
      check(all.slice(all.indexOf('RECORD')+1,second).every(what=>['RUN','STONE','SNOW','WET','SUN','puddle','log','barrier','WARNING','trip','limp','HILL','FAR'].includes(what)),'am Anfang nur laufen');
      check(busy(second,go+(stop-go)/2)<busy(go+(stop-go)/2,stop),'es wird nicht mehr');
      // The way leads into the depth from the very beginning, and again later.
      check(all.indexOf('FAR')<at('STONE')&&all.filter(what=>what==='FAR').length>1,'zu wenig Tiefe');
      const stretches=all.slice(0,go).filter(what=>allWarm.includes(what)),after=all.slice(stop).filter(what=>REGIE.AFTER.cool.includes(what));
      check([4,5].includes(stretches.length)&&new Set(stretches).size===stretches.length&&[0,1,2,3].includes(after.length)&&new Set(after).size===after.length,'Dehnen');
      check(!all.includes('GAP')||all.includes('draw')&&all.lastIndexOf('draw')>stop,'Lücke nicht repariert');
      const gaps=all.flatMap((what,i)=>what==='GAP'?[all[i-1]==='STOP'?all[i-2]:all[i-1]]:[]);
      const mishaps=gaps.length+(all[go+1]==='PEOPLE'&&notice.includes(all[go+2])?1:0)+(all.includes('forgotStop')?1:0);
      check(mishaps>=2&&mishaps<=5,'Uhr-Probleme ausserhalb 2..5: '+mishaps);
      rain+=all.includes('WET');dark+=all.includes('NIGHT');snow+=all.includes('SNOW');shine+=all.includes('SUN');
      // One weather from beginning to end, and only what goes with it.
      check(['WET','SNOW','SUN'].filter(what=>all.includes(what)).length<2,'zwei Wetter');
      if(all.includes('SNOW'))check(!['puddle','rain','bales','FLOWERS','WEDDING','deckchair'].some(what=>all.includes(what))&&all.includes('XMAS'),'Sommer im Winter');
      else check(all.includes('bales')&&!['SKIER','SNOWMAN','XMAS'].some(what=>all.includes(what)),'Winter im Sommer oder kein Heu');
      if(all.includes('SUN'))check(!['rain','freeze'].some(what=>all.includes(what)),'Regen bei Sonne');
      for(const what of gaps)seen.add('vergessen nach '+what);
      check(all.every((what,i)=>what!=='ZEBRA'||['LIGHT','GREEN'].includes(all[i-1])),'Rad ohne Zebrastreifen');
      check(all.filter(what=>what==='cartwheel').length===1&&at('cartwheel')>go&&at('cartwheel')<stop,'Rad');
      check(all.filter(what=>['somersault','handstand','twirl'].includes(what)).length===1,'Kunststück');
      check(all.filter(what=>what==='RECORD').length===all.filter(what=>what==='STOP').length,'Uhr');
      check([...REGIE.AFTER.home,...all.includes('house')?[]:REGIE.AFTER.outside.map(s=>s.at(-1))].includes(all.at(-2)),'Ende');
    }
    for(const what of ['LIGHT','RED','GAP','CROSSING','BRIDGE','SIGNPOST','BAKERY','CHURCH','WATER','cup','drink','TOILET','behindTree','behindBush','FLOWERS','FAR','TUNNEL','SNACK','SNOW','NIGHT','kiss','pram','withDog','eat','bed','read','satellite','somersault','handstand','log','barrier','ZEBRA','BARRIER','XMAS','deckchair','house','WARDROBE','LONGJUMP','TRIPLEJUMP','HIGHJUMP','POLEVAULT','HURDLES','CHAIR','HAMPER','LINE','SHOES','LEAP','VAULT','PANE','PANEROLL','UNDERPASS','LEMONADE','twirl','droneParcel','droneDrink','droneParty','pramTwin','pramJog','pramDog','limp','drone','bales','WEDDING','shower','showerOpen','showerGarden','phoneCall','phoneSearch','phoneDeep','pushup','burpee','haunted','PIZZA','DONER','GELATO','FLORIST','LAUNDRY','WIDE',...notice])if(!seen.has(what))wrong.push('nie: '+what);
    // Every weather gets its turn (full-rain runs are rare, short showers happen in mixed weather), and so do morning and evening.
    if(rain<12||rain>55||Math.min(snow,shine)<40||dark<90)wrong.push(['Wetter',rain,snow,shine,dark].join(' '));
    // Not only at the lights and the barrier: it may happen wherever the hero stands.
    for(const what of ['talk','drink','TOILET'])if(!seen.has('vergessen nach '+what))wrong.push('Uhr nie vergessen nach '+what);
    if([...seen].filter(what=>what.startsWith('vergessen nach ')).length<8)wrong.push('Uhr nur selten vergessen');
    return wrong.slice(0,5);
  }),[]);
  // Trying on shoes: every pose has to play, not start anew with each frame.
  assert.deepEqual(await page.evaluate(()=>{
    for(let seed=1;seed<=100;seed++){
      story.restart(seed);if(!story.round().includes('SHOES'))continue;
      story.restart(seed);let s,tries=0;const best={ponder:0,cheer:0};
      do s=story.advance(16);while(s.told.at(-1)!=='SHOES'&&++tries<5000);
      while(s.told.at(-1)==='SHOES'&&++tries<6000){if(s.figure in best)best[s.figure]=Math.max(best[s.figure],s.moved);s=story.advance(16)}
      return Object.entries(best).filter(([,ms])=>ms<500).map(([name,ms])=>name+' '+ms);
    }
    return ['nie eine Schuhwahl'];
  }),[]);
  // Twelve whole runs, watched closely. They are the same in every pass, so once for each browser is enough.
  assert.deepEqual(await page.evaluate(()=>{
    const wrong=new Set(),big=['bank','atm','workshop','radar','gas','firehouse','recycling','woodpile','camping','easterwell','camper','suv','slurry','nightcall','shotput','discus','javelin','sprintstart','relay','motorbike','simson','lemonade','grandparents','shellgame','yoyo','pramdog','handcart','pramjog','figureskater','windsurfer','fibre','turtle','demo','wedding','beer','fair','works','team','race','band','snack','pizza','doner','xmas','ghosts','family','laola','biketour','peloton','bikefamily','polar','snowmobile','groomer','gelato','pineapple','joggler','ironing','guide','influencer','kindergarten','drums','strings','brass','grill','trex','waiter','unicycle','stilts','bubbles','chess','surfer','kitesurfer','jam','crash','yeti','mower'];let red=0,rockets=0,landings=0,eclipses=0,clusters=0;const ships=new Set(),moods=new Set();
    for(let seed=1;seed<=20;seed++){
      const check=(ok,what)=>ok||wrong.add(seed+' '+what);
      story.restart(seed);let s,alone=0,most=0,after=0,met=[],line=null,held=null,flown={},sights=0,full=0,mixed=0;const planned=story.round(),whole=!planned.includes('GAP'),goalKm=planned.goalKm||10;moods.add(planned.mood);story.restart(seed);
      for(let i=0;i<1800;i++){
        s=story.advance(400);
        // Whoever stops does so beside the road: never on the zebra crossing, the tracks, a bridge or a slope.
        check(!s.blocked,'steht im Weg: '+s.now);
        check(!s.misfit,'passt nicht zum Wetter: '+s.misfit);
        check(!s.packed,'Hintergrund zu eng');
        // At the red light and at the barrier everybody waits.
        if(s.red)red++;
        check(!s.moving,'geht bei Rot');
        check(!s.stuck,'Flugzeug wartet');
        for(const [n,x] of s.flying){const [at,way]=flown[n]||[];if(n in flown)check(x!==at&&(!way||Math.sign(x-at)===way),'Flugzeug bleibt stehen');flown[n]=[x,n in flown?Math.sign(x-at):0]}
        check(s.waiting<4,'Stau: '+s.waiting);
        // Room for everybody: seldom more than four scenes in sight, and nobody stands inside somebody else.
        if(s.part==='run'){sights++;if(s.crowd>4)full++;if(s.crossed.length)mixed++}
        check(!s.eclipse||s.weather==='sun'&&s.eclipses===1,'Sonnenfinsternis ohne Sonne oder doppelt');
        check(!s.umbrellas||s.wet,'Schirm ohne Regen');
        check(!s.falling||!s.told.some(w=>['shower','showerOpen','showerGarden','house'].includes(w)),'Regen oder Schnee nach dem Lauf');
        check(s.part==='run'||!/\bspent\b/.test(s.who),'erschöpft im Ziel');
        // The watch counts what is recorded and stands still as long as it is stopped.
        if(s.paused){if(held)check(s.watch===held,'Uhr läuft trotz Stopp');held=s.watch}else held=null;
        if(s.part!=='after'){
          met=s.met;
          // Nobody runs alone for long: after a kilometre and a half there is always somebody or something near.
          if(s.marks.length&&s.X>s.marks[0]+2200*1.5)most=Math.max(most,alone=s.company?0:alone+.4);
        }else if(line??=s,++after>12){
          // Behind the finish there is neither landscape nor anybody from the way.
          check(!s.land,'Landschaft im Ziel');check(!s.strangers,'von der Strecke im Ziel');
          check(!s.beside,'Dusche beim Haus');
          if(s.told.at(-1)==='END')break;
        }
      }
      check(s.rockets<2&&s.landings<=s.rockets,'Raketenstart zu oft oder Landung ohne Start');landings+=s.landings;rockets+=s.rockets;eclipses+=s.eclipses;if(s.rockets)ships.add(s.ship);
      check(full<sights*.2&&mixed<sights*.02,`Gedränge ${full} und übereinander ${mixed} von ${sights}`);
      check(most<=8,'allein '+Math.round(most)+' s');
      // A kilometre is a kilometre: equally long to the unit, and about 45 seconds each.
      const far=s.marks.slice(1).map((x,i)=>Math.round(x-s.marks[i]));
      check(far.length===goalKm-1&&far.every(d=>d===2200),'Kilometer '+far.join(' '));
      check(s.laps.length===goalKm&&s.laps.every(t=>t>32&&t<56),'Zeiten '+s.laps.map(Math.round).join(' '));
      // Mood-dependent pace (4:10-7:50 min/km), and all goalKm if the watch was never forgotten.
      check(!whole||Math.abs(line.run-goalKm)<.15,'gezählt '+line.run);
      check(line.seconds/line.run>250&&line.seconds/line.run<470,'Tempo '+line.seconds/line.run);
      // The big scenes come once.
      const all=met.map(what=>what.toLowerCase());
      clusters+=all.filter(it=>it.startsWith('cluster')).length;
      for(const what of big)check(all.filter(it=>it===what).length<2,'doppelt: '+what);
    }
    if(!red)wrong.add('nie Rot');if(!rockets)wrong.add('nie ein Raketenstart');if(!landings)wrong.add('nie eine Landung');if(!eclipses)wrong.add('nie eine Sonnenfinsternis');if(ships.size<2)wrong.add('immer dieselbe Rakete');if(clusters<10)wrong.add('zu wenig Cluster: '+clusters);if(moods.size<4)wrong.add('nicht alle Moods');
    return [...wrong].slice(0,12);
  }),[]);
  // Changing the unit on the way changes the whole time, not only what is still to come: about six minutes per kilometre, a good nine and a half per mile.
  assert.deepEqual(await page.evaluate(()=>{
    const before=units,pace=unit=>{
      units=unit;const [far,time]=[...document.querySelectorAll('#storyWatch>*')].map(e=>(story.advance(0),e.textContent));
      return [far.endsWith(' '+unit),time.split(':').reduce((sum,n)=>sum*60+ +n,0)/parseFloat(far.replace(',','.'))];
    };
    story.restart(1);let s;do s=story.advance(1000);while(s.run<3);
    const [km,kmPace]=pace('km'),[mi,miPace]=pace('mi');units=before;story.advance(0);
    return [km,mi,kmPace>250&&kmPace<470,Math.abs(miPace/kmPace-1.61)<.02];
  }),[true,true,true,true]);
  // Running without the watch leaves pink dots.
  assert.deepEqual(await page.evaluate(()=>{
    const dots=()=>document.querySelector('#story .missed').getAttribute('d').split('a').length>8;
    for(let seed=1;seed<40;seed++){
      story.restart(seed);let s;
      if(!story.round().includes('GAP'))continue;
      story.restart(seed);
      for(let i=0;i<2200;i++){
        s=story.advance(300);
        if(s.told.at(-2)==='GAP')return dots();
        if(s.told.at(-1)==='END')break;
      }
    }
    return 'keine Lücke';
  }),true);
  // The M rests, gets up, runs over into the strip, and a new one grows. Then a whole round, without leaving anything behind.
  const opening=await page.evaluate(()=>{
    const logo=document.querySelector('#mark'),look=()=>[logo.style.opacity,getComputedStyle(document.querySelector('.strichlauf-start')).display];
    story.restart(7);const first=look();story.advance(16000);
    return [first,look(),logo.style.transform];
  });
  assert.deepEqual(opening,[['0','block'],['1','none'],'']);
  assert.deepEqual(await page.evaluate(()=>{
    const wrong=[],code=Object.keys({...STORY_FIGURES,...STORY_THINGS});
    // Many more than one round shows.
    if(code.length<150)wrong.push(code.length+' Motive');
    // A round takes about six to eleven minutes, never thirteen.
    for(const seed of [5]){
      story.restart(seed);
      let s,ends=false,most=0,time=0;
      for(;time<780&&!ends;time+=.3){s=story.advance(300);most=Math.max(most,s.things);ends=s.told.at(-1)==='END'}
      const seen=new Set([...s.met,...s.told]).size;
      if(!ends||most>70||seen<30||seen>170)wrong.push([seed,time,most,s.told.join(' ')]);
      if(/NaN|undefined/.test($('story').innerHTML+document.querySelector('.strichlauf-start').innerHTML))wrong.push(seed+' NaN');
      // Home again: the figure is the letter it came from, and the next round begins with it.
      for(let i=0;i<100&&s.told.length;i++)s=story.advance(200);
      const letter=()=>document.querySelector('.strichlauf-start path:nth-of-type(2)').getAttribute('d'),back=letter();
      story.restart(1);
      if(s.told.length||back!==letter()||document.querySelector('#mark').style.opacity!=='0')wrong.push(seed+' nicht zurück im Logo');
    }
    return wrong;
  }),[]);
  // What the files of the motifs say has to be right, see docs/szenen-bauen.md. A name with a slip in it would otherwise just never come, or break a run now and then.
  assert.deepEqual(await page.evaluate(()=>{
    const I=story.inside,T=STORY_THINGS,F=STORY_FIGURES,R=STORY_RULES,wrong=[],say=(ok,what)=>{if(!ok)wrong.push(what)};
    const svg=I.piece('svg',{width:800,height:300,viewBox:'-400 -200 800 300'});document.body.append(svg);
    const box=markup=>{const g=I.piece('g',{});I.draw(markup,g);for(const e of g.querySelectorAll('[data-do]'))e.remove();svg.replaceChildren(g);return g.getBBox()};
    const number=v=>Number.isFinite(v),yes=v=>v===true,known=v=>v in R||v in F||v in I.EVENTS,kinds=['sun','rain','winter','mixed'];
    const RULES={people:number,sights:number,dark:number,before:number,after:number,weather:v=>Array.isArray(v)&&v.length>0&&v.every(kind=>kinds.includes(kind)),
      day:yes,once:yes,wide:yes,group:yes,moves:yes,slow:yes,foot:yes,runner:yes,faces:yes,litter:yes,halt:yes,jump:yes,vault:yes,leap:yes,notice:yes,wear:yes,ten:yes,drone:yes,pram:yes,
      walk:number,drive:number,roam:number,sky:number,drop:v=>['chute','glide','glider','balloon'].includes(v),deep:v=>v<0&&v>=-60,half:number,rush:number,speed:number,ms:number,place:v=>number([v].flat()[0]),over:v=>v.length===2&&v.every(number),beside:v=>Object.entries(v).every(([place,away])=>place in I.EVENTS&&number(away)),shown:v=>known(v)||v in REGIE.RUN,scene:v=>typeof v==='function'};
    for(const [name,rules] of Object.entries(R)){
      for(const [rule,value] of Object.entries(rules))say(RULES[rule]?.(value),`${name}: Regel ${rule} gibt es nicht oder ihr Wert stimmt nicht`);
      // Who comes along the way needs a scene or a drawing.
      if(rules.people||rules.before||rules.after)say(rules.scene||name in F,name+': weder Szene noch Figur');
      if(rules.sights||rules.dark||rules.leap)say(rules.scene||name in T,name+': weder Szene noch Ding');
      if(rules.wide)say(rules.sights,name+': wide ohne sights');
      for(const rule of ['rush','over','halt'])if(rules[rule])say(name in F||name in I.EVENTS,`${name}: ${rule} ohne Figur`);
      if(rules.jump)say(rules.over,name+': Sprung ohne over');
      if(rules.place)say(name===name.toUpperCase()&&name.toLowerCase() in T,name+': place braucht ein Ding mit demselben Namen in kleinen Buchstaben');
    }
    // The order of things only names what exists.
    const G=REGIE,land=[...new Set([G.REGIONS,G.WARM,G.WINTER,Object.values(G.PLACES)].flat(2).filter(n=>n!=='CITY'))];
    for(const name of [G.BEFORE,G.RUN,G.AFTER].flatMap(part=>Object.values(part)).flat(3))say(name in I.EVENTS||name in F,name+': steht in regie.js, gibt es aber nicht');
    for(const name of [...land,...G.STREETS]){
      if(!(name in T)){say(false,name+': Landschaft ohne Zeichnung');continue}
      say(!/#20242f|#d6006e|#3a45d6|class=/.test(T[name]),name+': Landschaft muss blass sein');
      // The train is hidden until it comes.
      const b=box(T[name]),wide=Math.max(-b.x,b.x+b.width);
      if(name!=='railway'&&!G.STREETS.includes(name))say(wide<=(R[name]?.half||30)+4,`${name}: ${Math.ceil(wide)} breit, half ist ${R[name]?.half||'nicht angegeben, also 30'}`);
    }
    for(const name of Object.keys(I.HALF))say(land.includes(name),name+': half, aber in keiner Landschaft');
    for(const [name,markup] of Object.entries(T))say(box(markup).y>=-61,name+': ragt oben hinaus');
    for(const f of Object.values(I.FIGS)){
      say(f.time>0&&f.keys.length&&f.keys.every(k=>k.length===11&&k.every(p=>p.length===2&&p.every(Number.isFinite))),f.name+': jede Haltung braucht elf Punkte');
      say(f.keys.every(k=>k[0][1]>=-55),f.name+': Kopf ragt oben hinaus');
    }
    const titles=STORY_MOTIFS.map(m=>m.title);
    for(const m of STORY_MOTIFS){
      say(titles.filter(t=>t===m.title).length===1,m.title+': Titel doppelt');
      say(m.rules.length+m.figures.length+m.things.length,m.file+': leer');
      say(/^(held|menschen|wegrand|landschaft|skylines|himmel)\/\w+$/.test(m.file),m.file+': falscher Ordner');
    }
    // Every slapstick combo has valid weather, room, and fits inside the strip.
    for(const c of COMBOS.all()){
      say(c.weather?.length>0&&c.weather.every(kind=>kinds.includes(kind)),c.id+': Combo-Wetter fehlt');
      // Whoever throws, whatever flies and whatever is hit go by the same clock.
      say([...c.svg.matchAll(/data-t="(\d+)"/g)].every(it=>+it[1]===STORY_FIGURES[c.kind].time)&&STORY_FIGURES.judge.time===STORY_FIGURES[c.kind].time,c.id+': anderer Takt als der Wurf');
      say(number(c.at)&&c.at>0&&number(c.room)&&c.room>0,c.id+': Combo-Platz fehlt');
      const b=box(c.svg);
      say(b.y>=-61&&b.y+b.height<=6,c.id+': Combo ragt hinaus ('+b.y.toFixed(1)+')');
    }
    // Every ensemble cluster references valid stationary motifs, unique IDs, and non-overlapping measured widths.
    const spans={},spanOf=id=>spans[id]??=measure(id),measure=id=>{
      if(id in T){const b=box(T[id]);return [b.x,b.x+b.width]}
      const f=I.FIGS[id];let lo=-14,hi=14;
      for(const k of f.keys)for(const [x] of k){lo=Math.min(lo,x-6);hi=Math.max(hi,x+6)}
      if(f.floor||f.air){const b=box((f.floor||'')+(f.air||''));if(b.width>0){lo=Math.min(lo,b.x);hi=Math.max(hi,b.x+b.width)}}
      return [lo,hi];
    };
    const rulesOf={};for(const k of Object.keys(R))(rulesOf[k.toLowerCase()]??=[]).push(R[k]);
    const fits=(id,kind)=>(rulesOf[id.toLowerCase()]||[]).every(r=>!r.weather||r.weather.includes(kind));
    const clusterIds=new Set(),seasons=['christmas','newyear','easter','spring','summer','autumn','winter'];
    say(COMBOS.CLUSTERS.length>=100,'zu wenige Ensemble-Cluster: '+COMBOS.CLUSTERS.length);
    for(const g of COMBOS.RUNNING_GAGS){
      say(g.id in T||g.id in F,'Running-Gag unbekannt: '+g.id);
      const r=R[g.id]||{};
      say(!r.once&&!r.drive&&!r.walk&&!r.roam,'Running-Gag ungeeignet: '+g.id);
    }
    for(const c of COMBOS.CLUSTERS){
      say(!clusterIds.has(c.id),c.id+': Cluster-ID doppelt');clusterIds.add(c.id);
      say(!c.weather||c.weather.every(kind=>kinds.includes(kind)),c.id+': Cluster-Wetter ungültig');
      say(!c.seasons||c.seasons.every(s=>seasons.includes(s)),c.id+': Cluster-Saison ungültig');
      say(c.items?.length>=6,c.id+': Cluster braucht mindestens 6 Motive');
      say(new Set(c.items.map(it=>it.id)).size===c.items.length,c.id+': Motiv doppelt');
      say(!c.items[0].keep,c.id+': das erste Motiv hat niemanden vor sich');
      for(const it of c.items){
        say(it.id in T||it.id in F,c.id+': unbekanntes Motiv '+it.id);
        const r=R[it.id]||{};
        say(!r.drive&&!r.walk&&!r.roam,c.id+': bewegtes Motiv im Cluster '+it.id);
        const [lo,hi]=spanOf(it.id);
        say(number(it.room)&&it.room>=2*Math.max(Math.abs(lo),Math.abs(hi)),c.id+': room zu klein bei '+it.id);
      }
      // Two to six come, each number about equally often, others every time and in another order. In none of them does anything overlap or anybody look away from the others.
      let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,groupOf=it=>{let i=c.items.findIndex(o=>o.id===it.id);while(c.items[i].keep)i--;return i};
      const counts={},came=new Set();
      for(let n=0;n<300;n++){
        const wanted=COMBOS.howMany(rnd),taken=COMBOS.take(c.items,wanted,rnd),all=COMBOS.arrange(taken,rnd);let right=-Infinity;
        counts[all.length]=(counts[all.length]||0)+1;
        say(all.length===wanted&&new Set(all.map(it=>it.id)).size===wanted,c.id+': '+all.length+' statt '+wanted+' Motive');
        say(all[0].dx===0&&!all[0].left,c.id+': falsch aufgestellt');
        say(all.at(-1).dx+(all[0].room+all.at(-1).room)/2<=COMBOS.WIDEST,c.id+': zu breit');
        for(const [i,it] of all.entries()){
          came.add(it.id);
          const [lo,hi]=spanOf(it.id),[from,to]=it.left?[-hi,-lo]:[lo,hi];
          say(it.dx+from>=right+4,c.id+': Überlappung vor '+it.id);right=it.dx+to;
          say(!it.keep||all[i-1]?.id===c.items[c.items.findIndex(o=>o.id===it.id)-1].id,c.id+': getrennt bei '+it.id);
          say(c.items.filter(o=>groupOf(o)===groupOf(it)).every(o=>all.some(q=>q.id===o.id)),c.id+': nur halb da bei '+it.id);
        }
      }
      // 60 of each are expected, 30 would be more than four deviations away.
      say([2,3,4,5,6].every(n=>counts[n]>=30),c.id+': Anzahl ungleich '+JSON.stringify(counts));
      say(came.size===c.items.length,c.id+': nie dabei '+c.items.filter(it=>!came.has(it.id)).map(it=>it.id));
      // All orders of the same four come up.
      const four=c.items.filter(it=>!it.keep&&!c.items[c.items.indexOf(it)+1]?.keep).slice(0,4),orders=new Set();
      for(let n=0;n<300;n++)orders.add(COMBOS.arrange(four,rnd).map(it=>it.id).join());
      say(orders.size===24,c.id+': nur '+orders.size+' Anordnungen');
      // In every weather it is made for there are six to choose from, by day.
      for(const kind of c.weather||kinds){
        say(COMBOS.take(c.items.filter(it=>fits(it.id,kind)),6,rnd).length===6,c.id+': bei '+kind+' keine sechs Motive');
      }
    }
    // The choice during a run: as often two as six, whatever the weather.
    for(const kind of kinds){
      let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,counts={};
      for(let n=0;n<1000;n++){const k=COMBOS.cluster(kind,false,'summer',id=>fits(id,kind),rnd).active.length;counts[k]=(counts[k]||0)+1}
      say(Object.keys(counts).join()==='2,3,4,5,6'&&Object.values(counts).every(n=>n>=150&&n<=250),kind+': Anzahl ungleich '+JSON.stringify(counts));
    }
    // Whoever only looks on never stands there alone.
    say(COMBOS.take([{id:'clap',room:42},{id:'trafficCone',room:32},{id:'fotograf',room:38}],2,Math.random).length===0,'nur Zuschauer');
    say(COMBOS.seasonOf(new Date(2026,11,24))==='christmas','Weihnachten');
    say(COMBOS.seasonOf(new Date(2026,11,31))==='newyear','Silvester');
    say(COMBOS.seasonOf(new Date(2026,3,5))==='easter','Ostern');
    say(COMBOS.seasonOf(new Date(2026,6,15))==='summer','Sommer');
    say(COMBOS.seasonOf(new Date(2026,9,15))==='autumn','Herbst');
    svg.remove();
    return wrong;
  }),[]);
  // No two files that differ in capital letters only, and nothing has been drawn in vain. The umbrellas get their name put together, the skyline waits for a page that wants it.
  {
    const sources=require('../sources.cjs'),files=sources.motifs().map(name=>path.basename(name).toLowerCase());
    assert.equal(new Set(files).size,files.length);
    const words=new Set((['regie.js','combos.js','story.js'].map(sources.read).join(' ')+await page.evaluate(()=>Object.values(STORY_RULES).map(rules=>rules.scene).join(' '))).replace(/^\s*\/\/.*$/gm,'').match(/\w+/g)),spare=['strollWet','strollWomanWet','strollKidWet','skyline'];
    assert.deepEqual((await page.evaluate(()=>Object.keys({...STORY_FIGURES,...STORY_THINGS}).filter(name=>!STORY_RULES[name.toUpperCase()]?.place&&!Object.keys(STORY_RULES[name]||{}).some(rule=>rule!=='shown'&&rule!=='foot')))).filter(name=>!words.has(name)&&!spare.includes(name)),[]);
  }
  // Every motif can be seen alone, comes into the picture in the very first round and ends. This runs every scene there is.
  assert.deepEqual(await page.evaluate(()=>{
    if(story.playing)document.getElementById('story').click();
    const wrong=[],never=[];
    for(const m of STORY_MOTIFS){
      const drawn=[...m.figures,...m.things];
      if(![...m.rules,...drawn].some(name=>story.show(name))){never.push(m.file);continue}
      let hit=false,ended=false;
      for(let i=0,s;i<130&&!ended;i++){
        s=story.advance(500);
        hit||=drawn.some(name=>s.near.includes(name))||!drawn.length&&s.met.length>0||m.rules.some(rule=>s.told.includes(rule))||s.rockets>0&&drawn.includes(s.ship)||s.landings>0&&drawn.includes(s.ship==='falcon'||s.ship==='falconShip'?'capsule':'catcher');
        ended||=s.told.includes('END');
      }
      if(!hit)wrong.push(m.file+': nicht zu sehen');if(!ended)wrong.push(m.file+': hört nicht auf');
    }
    if(story.show('eclipse')!==true||story.show('gibtEsNicht')!==false)wrong.push('show');
    // Afterwards ordinary runs are as they were.
    story.restart(7);const before=story.advance(90000).told.join();story.show('BANK');story.restart(7);if(story.advance(90000).told.join()!==before)wrong.push('Lauf nach der Vorschau anders');
    return [wrong,never];
  }),[['held/run: nicht zu sehen'],['skylines/skyline']]);
  // Start and finish belong together, all of them get their turn, and the landscape is the one its gate belongs to.
  assert.deepEqual(await page.evaluate(()=>{
    let famous=0;const wrong=[],lines=new Set(),city={brandenburg:'skyBerlin',yongdingmen:'skyPeking',torii:'skyKyoto',holstentor:'deich',felsbogen:'canyonStufen',triumphbogen:'skyParis',goldrahmen:'skyDubai',baliTor:'vulkan'};
    for(let seed=1;seed<=100||seed<=400&&lines.size<REGIE.LINES.length;seed++){
      story.restart(seed);
      let s=story.advance(9000);
      const line=s.line.join('-'),gate=s.line.find(name=>city[name]),fresh=!lines.has(line);
      lines.add(line);
      if(seed<=100&&gate)famous++;
      if(!REGIE.LINES.some(l=>l.start===s.line[0]&&l.finish===s.line[1]))wrong.push(line+': gehört nicht zusammen');
      if(!gate||!fresh)continue;
      let seen=false;
      for(let i=0;i<1400&&!s.told.includes('END');i++){
        s=story.advance(500);
        const stones=s.told.filter(what=>what==='STONE').length;
        if(s.near.includes(city[gate])&&(s.line[1]===gate?stones===s.goalKm-1:stones<2))seen=true;
      }
      if(!seen)wrong.push(gate+': ohne '+city[gate]);
      if(s.weather==='winter')wrong.push(gate+' im Winter');
    }
    // Most runs have nothing special there.
    if(famous<8||famous>30)wrong.push(famous+' von 100 Läufen mit berühmtem Tor');
    // The finish speaks for itself in every language.
    for(const l of REGIE.LINES)if(STORY_THINGS[l.finish].includes('<text'))wrong.push(l.finish+': Text am Ziel');
    for(const l of REGIE.LINES)if(!lines.has(l.start+'-'+l.finish))wrong.push(l.start+'-'+l.finish+': kommt nie');
    return wrong;
  }),[]);
  // The flag only goes up when it has landed, and everybody has time to look at it before the next throw.
  assert.deepEqual(await page.evaluate(()=>{
    const {FIGS,poseAt}=story.inside,wrong=[],judge=FIGS.judge,raised=t=>poseAt(judge,t)[4][1]<-24;
    for(const name of ['shotPut','discus','javelin']){
      const f=FIGS[name],path=f.air.match(/data-path="([^"]+)"/)[1].split('|').map(at=>at.split(' ').map(Number)),landed=path.at(-2)[0];
      if(f.time!==judge.time)wrong.push(name+': andere Uhr als der Kampfrichter');
      for(let t=0;t<=landed;t+=50)if(raised(t)){wrong.push(name+': Fahne vor der Landung');break}
      if(!raised(landed+1000))wrong.push(name+': keine Fahne');
      if(raised(f.time-1000))wrong.push(name+': keine Pause');
    }
    return wrong;
  }),[]);
  // Famous places are rare: a few per run at most, none of them twice, never two in a row, and in the long run every group gets its turn.
  {
    const places=await page.evaluate(()=>{
      const all=Object.values(REGIE.PLACES).flat(),land=new Set([REGIE.REGIONS,REGIE.WARM,REGIE.WINTER,REGIE.STREETS].flat(2)),runs=[];
      for(let seed=1;seed<=24;seed++){
        story.restart(seed);const order=[];
        for(let i=0,s;i<700&&!s?.told.includes('END');i++){s=story.advance(500);for(const name of s.scene.split(' ').filter(Boolean))if((land.has(name)||all.includes(name))&&order.at(-1)!==name&&!order.slice(-5).includes(name))order.push(name)}
        const seen=order.filter(name=>all.includes(name));
        runs.push({seed,seen,twice:new Set(seen).size<seen.length,row:order.some((name,i)=>i&&all.includes(name)&&all.includes(order[i-1]))});
      }
      return runs;
    });
    assert.deepEqual(places.filter(run=>run.seen.length>9||run.twice||run.row),[]);
    const seen=new Set(places.flatMap(run=>run.seen));
    for(const [group,names] of Object.entries(await page.evaluate(()=>REGIE.PLACES)))assert.ok(names.some(name=>seen.has(name)),'nie zu sehen: '+group);
    console.log('berühmte Orte je Lauf',places.map(run=>run.seen.length).join(' '));
  }
  // At most one group of cities per run, so that woods and villages keep their place. In the long run there are several.
  {
    const cities=await page.evaluate(()=>{
      if(story.playing)document.getElementById('story').click();
      const groups=[REGIE.REGIONS,REGIE.WARM,REGIE.WINTER].flat().map(place=>place.filter(name=>/^sky[A-Z]/.test(name))).filter(place=>place.length),runs=[];
      for(let seed=1;seed<=14;seed++){
        const seen=new Set();story.restart(seed);
        for(let i=0,s;i<700&&!s?.told.includes('END');i++){s=story.advance(500);s.near.filter(name=>/^sky[A-Z]/.test(name)).forEach(name=>seen.add(name))}
        runs.push({seed,seen:[...seen],one:groups.some(place=>[...seen].every(name=>place.includes(name)))});
      }
      return runs;
    });
    assert.deepEqual(cities.filter(run=>!run.one||run.seen.length>4),[]);
    assert.ok(new Set(cities.flatMap(run=>run.seen)).size>8,'zu wenige Städte');
  }
  // The catalogue: a card for everything, found by its German name and chosen by the address. By day and by night, narrow and wide.
  for(const width of [320,375,1200]){
    const page=await open('demo/katalog.html#wegrand/polar',{viewport:{width,height:700}},()=>document.querySelectorAll('#grid .card').length>300&&document.querySelector('#story[title] svg[viewBox]')),cards=page.locator('#grid .card:visible');
    assert.deepEqual(await page.evaluate(()=>[document.documentElement.scrollWidth<=innerWidth,document.querySelectorAll('#grid .card').length-COMBOS.CLUSTERS.length]),[true,require('../sources.cjs').motifs().length+1],String(width));
    assert.equal(await page.locator('#about').textContent(),'Eisbär – nur bei Schnee, höchstens einmal je Lauf – src/motive/wegrand/polar.js');
    await page.waitForFunction(()=>story.advance(500).near.includes('polar'));
    await page.evaluate(axe);
    for(const night of [false,true]){
      if(night)await page.click('#toggleNight');
      assert.deepEqual(await page.evaluate(async()=>(await window.axe.run()).violations.map(v=>v.id)),[],width+(night?' Nacht':' Tag'));
    }
    await page.fill('#search','feuerwehr');assert.equal(await cards.count(),5);
    await page.fill('#search','rothenberg');assert.equal(await cards.count(),1);
    await cards.first().focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('#grid .card[aria-pressed=true]').count(),2);assert.match(await page.locator('#about').textContent(),/^Festung Rothenberg/);
    assert.equal(await page.evaluate(()=>location.hash),'#mix=skylines/rothenberg,wegrand/polar');
    await page.click('#toggleZoom');
    await page.waitForFunction(()=>$('story').clientHeight===142&&Math.abs($('story').firstChild.getAttribute('viewBox').split(' ')[2]-$('story').clientWidth/2.1)<1);
    await page.click('#toggleZoom');await page.click('#toggleZoom');
    await page.waitForFunction(()=>story.advance(500).near.includes('rothenberg'));
    await page.fill('#search','quatsch');assert.ok(await page.locator('#none').isVisible());
    await page.fill('#search','');await page.click('#filters button:nth-child(3)');assert.ok(await cards.count()>=40);
    await page.click('#filters button:last-child');assert.ok(await cards.count()>=8&&await cards.count()<25);
    await page.close();
  }
  // Mix strip: consecutive backgrounds stay spaced, and start/finish gates appear without halting the strip.
  assert.deepEqual(await page.evaluate(()=>{
    const wrong=[];
    story.mix({lands:['skyBerlin'],actions:[],added:'skyBerlin'});
    story.mix({lands:['skyBerlin','skyHamburg'],actions:[],added:'skyHamburg'});
    if(story.advance(100).packed)wrong.push('Mix-Hintergruende ueberlappen');
    story.mix({lands:['skyBerlin'],actions:['brandenburg'],added:'brandenburg'});
    let sawStart=false,sawFinish=false,stopped=false;
    for(let i=0;i<60;i++){const s=story.advance(400);if(s.near.includes('brandenburg'))sawStart=true}
    if(!sawStart)wrong.push('Starttor fehlt im Mix');
    story.mix({lands:['skyBerlin'],actions:['finish'],added:'finish'});
    for(let i=0;i<60;i++){const s=story.advance(400);if(s.near.includes('finish'))sawFinish=true;if(!s.running||s.part!=='run')stopped=true}
    if(!sawFinish)wrong.push('Ziel fehlt im Mix');
    if(stopped)wrong.push('Ziel stoppt Mix dauerhaft');
    story.mix({lands:[],actions:[]});
    return wrong;
  }),[]);
  assert.deepEqual(errors,[]);
  console.log(engine+': Geschichte geprüft');
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
