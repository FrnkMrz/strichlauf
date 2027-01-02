// Every motif and ensemble cluster as a card with its drawings. A click adds it to the continuous strip above, and hovering over any figure in the strip explains what it is doing.
const $=id=>document.getElementById(id),KINDS={cluster:'Ensembles',held:'Das Männchen',menschen:'Menschen',wegrand:'Am Wegrand',landschaft:'Landschaft',skylines:'Skylines',himmel:'Himmel'};
const SEASON_DATES={christmas:new Date(2026,11,24),newyear:new Date(2026,11,31),easter:new Date(2026,3,5),summer:new Date(2026,6,15),autumn:new Date(2026,9,15)};
let selectedMood='',selectedSeason='';
const story=strichlauf({
  strip:$('story'),
  label:playing=>playing?'Vorschau anhalten':'Vorschau weiterspielen',
  date:()=>SEASON_DATES[selectedSeason]||new Date(),
  mood:()=>selectedMood
}),{FIGS,poseAt,bodyPath,draw,animate,piece,line}=story.inside;
const WEATHER={sun:'Sonne',mixed:'wechselhaftem Wetter',rain:'Regen',winter:'Schnee'},walk=poseAt(FIGS.walk,0);
// Where there is no drawing of its own, the scene borrows some.
const borrowed=motif=>[...new Set(motif.rules.flatMap(name=>[...String(STORY_RULES[name].scene||'').matchAll(/things\.(\w+)|'(\w+)'/g)].map(m=>m[1]||m[2])))].filter(name=>name in STORY_FIGURES||name in STORY_THINGS);
const names=motif=>[...motif.rules,...motif.figures,...motif.things];
const rules=motif=>{
  if(motif.specialRule)return motif.specialRule;
  if(motif.cluster){
    const w=motif.cluster.weather;
    return [w&&'nur bei '+w.map(kind=>WEATHER[kind]).join(' oder '),`jedes Mal 2 bis 6 von ${motif.cluster.items.length} Motiven`].filter(Boolean).join(' · ');
  }
  const all=motif.rules.map(name=>STORY_RULES[name]).filter(Boolean),has=key=>all.some(rule=>rule[key]),weather=all.find(rule=>rule.weather)?.weather;
  return [weather&&'nur bei '+weather.map(kind=>WEATHER[kind]).join(' oder '),has('dark')&&!has('sights')&&!has('people')&&'nur nachts',has('day')&&'nicht im Dunkeln',has('once')&&'höchstens einmal je Lauf'].filter(Boolean).join(', ');
};
// Lookup map from any technical figure/thing/rule name back to its human-readable German motif metadata (for strip hover tooltips).
const byName=new Map();
for(const m of STORY_MOTIFS){
  for(const n of names(m))if(!byName.has(n))byName.set(n,m);
  for(const n of names(m))if(!byName.has(n.toLowerCase()))byName.set(n.toLowerCase(),m);
}
const clusterById=new Map((typeof COMBOS!=='undefined'?COMBOS.CLUSTERS||[]:[]).map(c=>[c.id,c]));
const CLUSTER_MOTIFS=(typeof COMBOS!=='undefined'?COMBOS.CLUSTERS||[]:[]).map(c=>({
  title:c.title,
  file:'cluster/'+c.id,
  rules:[c.id],
  figures:c.items.map(it=>it.id).filter(id=>id in STORY_FIGURES),
  things:c.items.map(it=>it.id).filter(id=>id in STORY_THINGS),
  cluster:c
}));
const GAG_IDS=new Set([
  ...(typeof COMBOS!=='undefined'?[...Object.values(COMBOS.THROW||{}).flat().map(c=>c.id),...(COMBOS.RUNNING_GAGS||[]).map(g=>g.id),...Object.keys(COMBOS.REACT||{})]:[]),
  ...(story.inside.NOTICE||[]),'forgotStop','pantomimeWand','laubWind','PHONEBOOTH','HIGHFIVE','SOCCERKICK','GYMJOIN','highFive','kickBall','waveRun'
]);
const SPECIAL_MOTIFS=[{
  title:'Sonnenfinsternis',
  file:'himmel/eclipse',
  rules:['eclipse'],
  figures:[],
  things:[],
  specialRule:'nur bei Sonne, höchstens einmal je Lauf',
  specialSvg:'<g><circle cx="28" cy="-24" r="14" fill="#ffd866" opacity=".32"/><circle cx="28" cy="-24" r="11.5" fill="none" stroke="#ffd866" stroke-width="1.8"/><circle cx="28" cy="-24" r="10.2" fill="#f5b800"/><circle cx="30" cy="-24" r="9.6" fill="#1c2242"/></g>'
}];
const ALL_MOTIFS=[...CLUSTER_MOTIFS,...SPECIAL_MOTIFS,...STORY_MOTIFS];
const cards=ALL_MOTIFS.map(motif=>{
  const button=document.createElement('button'),canvas=document.createElement('span'),svg=piece('svg',{'aria-hidden':'true'}),meta=document.createElement('span'),title=document.createElement('b'),badge=document.createElement('span'),kind=motif.file.split('/')[0];
  button.type='button';button.className='card';button.setAttribute('aria-pressed','false');canvas.className='canvas';meta.className='meta';badge.className='badge';title.textContent=motif.title;badge.textContent=motif.cluster?`Ensemble (${motif.cluster.items.length})`:(KINDS[kind]||kind);
  canvas.append(svg);meta.append(title,badge);button.append(canvas,meta);$('grid').append(button);
  const itemTitles=motif.cluster?motif.cluster.items.map(it=>byName.get(it.id)?.title||it.id):[];
  const isGag=!motif.cluster&&names(motif).some(n=>GAG_IDS.has(n));
  const card={motif,button,svg,kind,isGag,text:[motif.title,motif.file,...names(motif),...itemTitles,isGag?'gag slapstick':''].join(' ').toLowerCase(),parts:null,visible:false};
  button.onclick=()=>{choose(card)};
  return card;
});
// The drawings side by side, made only when the card comes into view.
function fillIn(card){
  if(card.motif.specialSvg){
    card.parts=[];
    const g=piece('g',{});draw(card.motif.specialSvg,g);card.svg.append(g);
    card.svg.prepend(piece('path',{d:'M-4 1.5H66',stroke:'var(--ground,#c3c7d0)','stroke-width':1.6}));
    card.svg.setAttribute('viewBox','-4 -49 70 54');
    return;
  }
  let all=card.motif.cluster?card.motif.cluster.items.map(it=>it.id):[...card.motif.figures,...card.motif.things];if(!all.length)all=borrowed(card.motif);
  card.parts=[];let at=0,top=-46;
  for(const name of all.slice(0,4)){
    const g=piece('g',{}),inner=piece('g',{}),f=FIGS[name];let part;
    if(f){
      const body=line('#20242f',3.6),head=piece('circle',{r:5,fill:'#d6006e'}),extra=draw(f.floor+f.air,piece('g',{}));
      inner.append(body,head,extra);part=t=>{const joints=poseAt(f,t);body.setAttribute('d',bodyPath(joints));head.setAttribute('cx',joints[0][0]);head.setAttribute('cy',joints[0][1]);animate(extra,joints,t)};
    }else{draw(STORY_THINGS[name],inner);part=t=>animate(inner,walk,t%12000)}
    g.append(inner);card.svg.append(g);part(1200);card.parts.push(part);
    const box=inner.getBBox();g.setAttribute('transform',`translate(${(at-box.x).toFixed(1)} 0)`);at+=box.width+8;top=Math.min(top,box.y);
  }
  card.svg.prepend(piece('path',{d:`M-4 1.5H${Math.max(66,at).toFixed(1)}`,stroke:'var(--ground,#c3c7d0)','stroke-width':1.6}));
  card.svg.setAttribute('viewBox',`-4 ${(top-3).toFixed(1)} ${Math.max(70,at).toFixed(1)} ${(8-top).toFixed(1)}`);
}
const watcher=new IntersectionObserver(all=>{for(const {target,isIntersecting} of all){const card=cards.find(card=>card.button===target);card.visible=isIntersecting;if(isIntersecting&&!card.parts)fillIn(card)}},{rootMargin:'200px'});
for(const card of cards)watcher.observe(card.button);

let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=1200,last=performance.now(),zoom=1;
const motion=()=>{$('toggleMotion').setAttribute('aria-pressed',paused);$('toggleMotion').textContent=paused?'Abspielen':'Anhalten'};motion();
$('toggleMotion').onclick=()=>{paused=!paused;motion();if(story.playing===paused)$('story').click()};
$('toggleNight').onclick=()=>{const night=document.body.classList.toggle('night');$('toggleNight').setAttribute('aria-pressed',night);$('toggleNight').textContent=night?'Tagansicht':'Nachtansicht'};
$('toggleZoom').onclick=()=>{zoom=zoom%3+1;$('story').parentElement.dataset.zoom=String(zoom);$('toggleZoom').textContent=`Größe: ${zoom}×`};
const startFreshRun=()=>{
  pickedLands=[];pickedActions=[];renderMix();syncHash();
  story.restart(Math.floor(Math.random()*1e9));
  if(!story.playing)story.advance(15000);
  const moodLabel=$('pickMood').selectedOptions[0]?.textContent||'Lauf: Zufall';
  const seasonLabel=$('pickSeason').selectedOptions[0]?.textContent||'Zeit: Heute';
  $('about').textContent=`Neuer Lauf gestartet (${moodLabel} · ${seasonLabel}). Fahre oben über Figuren für Details.`;
};
$('pickMood').onchange=()=>{selectedMood=$('pickMood').value;startFreshRun()};
$('pickSeason').onchange=()=>{selectedSeason=$('pickSeason').value;startFreshRun()};
$('newRun').onclick=startFreshRun;

// Live hover tooltip over the strip: identifies the exact figure, prop, ensemble cluster, or hero pose under/near the pointer.
const tipEl=$('hoverTip'),stripEl=$('story');
const describeNode=el=>{
  const key=el?.dataset?.motif;
  if(!key)return null;
  const m=byName.get(key)||byName.get(key.toLowerCase());
  const isHero=el.dataset.role==='hero';
  const cl=el.dataset.cluster?clusterById.get(el.dataset.cluster):null;
  const kindLabel=m?KINDS[m.file.split('/')[0]]||'':'';
  const title=isHero?`Läufer: ${m?.title||key}`:(m?.title||key);
  const details=[
    isHero?'Hauptfigur · aktuelle Aktion':kindLabel,
    cl?`Ensemble: ${cl.title}`:'',
    m?rules(m):''
  ].filter(Boolean).join(' · ');
  return {title,details,key};
};
stripEl.addEventListener('mousemove',e=>{
  let hit=e.target.closest?.('[data-motif]');
  // Thin stick figures are easier to inspect if nearby nodes within 24 px also trigger the tooltip.
  if(!hit){
    let best=null,bestDist=24;
    for(const el of stripEl.querySelectorAll('[data-motif]')){
      const r=el.getBoundingClientRect();
      if(!r.width&&!r.height)continue;
      const dx=e.clientX<r.left?r.left-e.clientX:e.clientX>r.right?e.clientX-r.right:0;
      const dy=e.clientY<r.top?r.top-e.clientY:e.clientY>r.bottom?e.clientY-r.bottom:0;
      const dist=Math.hypot(dx,dy);
      if(dist<bestDist){bestDist=dist;best=el}
    }
    hit=best;
  }
  const info=describeNode(hit);
  if(!info){tipEl.hidden=true;return}
  tipEl.replaceChildren();
  const b=document.createElement('b');b.textContent=info.title;
  const s=document.createElement('span');s.textContent=info.details||'Szene am Streckenrand';
  const c=document.createElement('code');c.textContent=info.key;
  tipEl.append(b,s,c);
  const box=stripEl.parentElement.getBoundingClientRect();
  const x=Math.max(90,Math.min(box.width-90,e.clientX-box.left));
  tipEl.style.left=`${x.toFixed(0)}px`;
  tipEl.hidden=false;
});
stripEl.addEventListener('mouseleave',()=>{tipEl.hidden=true});
requestAnimationFrame(function tick(now){
  if(!paused){elapsed+=Math.min(50,now-last);for(const card of cards)if(card.visible&&!card.button.hidden)for(const part of card.parts||[])part(elapsed)}
  last=now;requestAnimationFrame(tick);
});

const MAX_LANDS=2,MAX_ACTIONS=5;
let pickedLands=[],pickedActions=[];
const isLand=card=>card.kind==='landschaft'||card.kind==='skylines';
const playableName=motif=>names(motif).find(name=>story.inside.canShow(name));
const syncHash=()=>{
  const all=[...pickedLands,...pickedActions].map(c=>c.motif.file);
  const next=!all.length?location.pathname+location.search:all.length===1?'#'+all[0]:'#mix='+all.join(',');
  history.replaceState(null,'',next);
};

function renderMix(){
  const active=new Set([...pickedLands,...pickedActions]);
  for(const other of cards)other.button.setAttribute('aria-pressed',active.has(other));
  const bar=$('mixbar');bar.replaceChildren();
  bar.hidden=!active.size;
  if(!active.size)return;
  const addGroup=(label,list)=>{
    if(!list.length)return;
    const tag=document.createElement('span');tag.className='mix-label';tag.textContent=label;bar.append(tag);
    for(const card of list){
      const btn=document.createElement('button');btn.type='button';btn.className='chip';
      btn.textContent=`${card.motif.title} ×`;
      btn.setAttribute('aria-label',`${card.motif.title} aus Auswahl entfernen`);
      btn.onclick=()=>toggle(card,true);
      bar.append(btn);
    }
  };
  addGroup(`Hintergrund (${pickedLands.length}/${MAX_LANDS}):`,pickedLands);
  addGroup(`Aktionen (${pickedActions.length}/${MAX_ACTIONS}):`,pickedActions);
  const clearBtn=document.createElement('button');clearBtn.type='button';clearBtn.className='chip clear';
  clearBtn.textContent='Leeren';
  clearBtn.onclick=()=>{pickedLands=[];pickedActions=[];renderMix();syncHash();story.mix({lands:[],actions:[]});$('about').textContent='Noch nichts ausgewählt.'};
  bar.append(clearBtn);
}

function toggle(card,removeOnly=false){
  const list=isLand(card)?pickedLands:pickedActions,limit=isLand(card)?MAX_LANDS:MAX_ACTIONS;
  const idx=list.indexOf(card);
  let added=null;
  if(idx>=0){
    list.splice(idx,1);
  }else if(!removeOnly){
    const name=playableName(card.motif);
    const more=rules(card.motif);
    if(!name||!story.mix({
      lands:[...pickedLands,...(isLand(card)?[card]:[])].slice(-MAX_LANDS).map(c=>playableName(c.motif)),
      actions:[...pickedActions,...(!isLand(card)?[card]:[])].slice(-MAX_ACTIONS).map(c=>playableName(c.motif)),
      added:name
    })){
      $('about').textContent=`${card.motif.title}${more?' – '+more:''} – src/motive/${card.motif.file}.js – kommt nicht einzeln vor`;
      return;
    }
    list.push(card);
    if(list.length>limit)list.shift();
    added=name;
    // Without motion there is a picture of the right moment instead.
    if(!story.playing)for(let i=0;i<80;i++)if(story.advance(400).near.some(n=>card.motif.figures.includes(n)||card.motif.things.includes(n)||card.motif.rules.includes(n))){story.advance(1200);break}
    const sourceNote=card.motif.cluster?`Ensemble (${card.motif.cluster.id})`:card.motif.specialSvg?'src/story.js':`src/motive/${card.motif.file}.js`;
    $('about').textContent=`${card.motif.title}${more?' – '+more:''} – ${sourceNote}`;
    renderMix();
    syncHash();
    return;
  }
  story.mix({lands:pickedLands.map(c=>playableName(c.motif)),actions:pickedActions.map(c=>playableName(c.motif))});
  renderMix();
  syncHash();
  if(!pickedLands.length&&!pickedActions.length)$('about').textContent='Noch nichts ausgewählt.';
}

function choose(card){
  toggle(card,false);
}

let kind='';
const matchesKind=(card,k)=>!k||(k==='gags'?card.isGag:card.kind===k);
const filter=()=>{
  const words=$('search').value.toLowerCase().split(/\s+/).filter(Boolean);let shown=0;
  for(const card of cards){card.button.hidden=!matchesKind(card,kind)||words.some(word=>!card.text.includes(word));if(!card.button.hidden)shown++}
  $('summary').textContent=`${shown} von ${cards.length} Motiven sichtbar`;$('none').hidden=shown>0;
};
const FILTER_BUTTONS=[['','Alle'],['cluster','Ensembles'],['gags','Gags'],...Object.entries(KINDS).filter(([k])=>k!=='cluster')];
for(const [value,label] of FILTER_BUTTONS){
  const button=document.createElement('button');button.type='button';button.textContent=`${label} (${cards.filter(card=>matchesKind(card,value)).length})`;button.setAttribute('aria-pressed',value===kind);
  button.onclick=()=>{kind=value;for(const other of $('filters').children)other.setAttribute('aria-pressed',other===button);filter()};
  $('filters').append(button);
}
$('search').oninput=filter;filter();
const hash=()=>{
  let raw='';
  try{raw=decodeURIComponent(location.hash.slice(1))}catch{return}
  if(!raw){
    if(pickedLands.length||pickedActions.length){pickedLands=[];pickedActions=[];renderMix();story.mix({lands:[],actions:[]});$('about').textContent='Noch nichts ausgewählt.'}
    return;
  }
  const files=[...new Set(raw.startsWith('mix=')?raw.slice(4).split(',').filter(Boolean):[raw])];
  const matched=files.map(f=>cards.find(card=>card.motif.file===f)).filter(Boolean);
  if(!matched.length)return;
  pickedLands=[];pickedActions=[];
  for(const card of matched)toggle(card,false);
  matched.at(-1).button.scrollIntoView({block:'center'});
};
onhashchange=hash;hash();
