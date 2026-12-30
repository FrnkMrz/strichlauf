// Every motif as a card with its drawings. A click plays it alone in the strip above. #wegrand/bank in the address chooses one.
const $=id=>document.getElementById(id),KINDS={held:'Das Männchen',menschen:'Menschen',wegrand:'Am Wegrand',landschaft:'Landschaft',skylines:'Skylines',himmel:'Himmel'};
const story=strichlauf({strip:$('story'),label:playing=>playing?'Vorschau anhalten':'Vorschau weiterspielen'}),{FIGS,poseAt,bodyPath,draw,animate,piece,line}=story.inside;
const WEATHER={sun:'Sonne',mixed:'wechselhaftem Wetter',rain:'Regen',winter:'Schnee'},walk=poseAt(FIGS.walk,0);
// Where there is no drawing of its own, the scene borrows some.
const borrowed=motif=>[...new Set(motif.rules.flatMap(name=>[...String(STORY_RULES[name].scene||'').matchAll(/things\.(\w+)|'(\w+)'/g)].map(m=>m[1]||m[2])))].filter(name=>name in STORY_FIGURES||name in STORY_THINGS);
const names=motif=>[...motif.rules,...motif.figures,...motif.things];
const rules=motif=>{
  const all=motif.rules.map(name=>STORY_RULES[name]),has=key=>all.some(rule=>rule[key]),weather=all.find(rule=>rule.weather)?.weather;
  return [weather&&'nur bei '+weather.map(kind=>WEATHER[kind]).join(' oder '),has('dark')&&!has('sights')&&!has('people')&&'nur nachts',has('day')&&'nicht im Dunkeln',has('once')&&'höchstens einmal je Lauf'].filter(Boolean).join(', ');
};
const cards=STORY_MOTIFS.map(motif=>{
  const button=document.createElement('button'),canvas=document.createElement('span'),svg=piece('svg',{'aria-hidden':'true'}),meta=document.createElement('span'),title=document.createElement('b'),badge=document.createElement('span'),kind=motif.file.split('/')[0];
  button.type='button';button.className='card';button.setAttribute('aria-pressed','false');canvas.className='canvas';meta.className='meta';badge.className='badge';title.textContent=motif.title;badge.textContent=KINDS[kind]||kind;
  canvas.append(svg);meta.append(title,badge);button.append(canvas,meta);$('grid').append(button);
  const card={motif,button,svg,kind,text:[motif.title,motif.file,...names(motif)].join(' ').toLowerCase(),parts:null,visible:false};
  button.onclick=()=>{history.replaceState(null,'','#'+motif.file);choose(card)};
  return card;
});
// The drawings side by side, made only when the card comes into view.
function fillIn(card){
  let all=[...card.motif.figures,...card.motif.things];if(!all.length)all=borrowed(card.motif);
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

let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=1200,last=performance.now();
const motion=()=>{$('toggleMotion').setAttribute('aria-pressed',paused);$('toggleMotion').textContent=paused?'Abspielen':'Anhalten'};motion();
$('toggleMotion').onclick=()=>{paused=!paused;motion();if(story.playing===paused)$('story').click()};
$('toggleNight').onclick=()=>{const night=document.body.classList.toggle('night');$('toggleNight').setAttribute('aria-pressed',night);$('toggleNight').textContent=night?'Tagansicht':'Nachtansicht'};
requestAnimationFrame(function tick(now){
  if(!paused){elapsed+=Math.min(50,now-last);for(const card of cards)if(card.visible&&!card.button.hidden)for(const part of card.parts||[])part(elapsed)}
  last=now;requestAnimationFrame(tick);
});

function choose(card){
  for(const other of cards)other.button.setAttribute('aria-pressed',other===card);
  const {motif}=card,shown=names(motif).some(name=>story.show(name)),more=rules(motif);
  // Without motion there is a picture of the right moment instead, never overshooting fast motifs like the jet.
  const has=s=>s.near.some(name=>motif.figures.includes(name)||motif.things.includes(name));
  if(shown&&!story.playing)for(let i=1;i<=160;i++)if(has(story.advance(200))){
    let stay=0;while(stay<12&&has(story.advance(200)))stay++;
    if(stay<12){names(motif).some(name=>story.show(name));story.advance((i+Math.floor(stay/2))*200)}
    break;
  }
  $('about').textContent=`${motif.title}${more?' – '+more:''} – src/motive/${motif.file}.js${shown?'':' – kommt nicht einzeln vor'}`;
}

let kind='';
const filter=()=>{
  const words=$('search').value.toLowerCase().split(/\s+/).filter(Boolean);let shown=0;
  for(const card of cards){card.button.hidden=!!kind&&card.kind!==kind||words.some(word=>!card.text.includes(word));if(!card.button.hidden)shown++}
  $('summary').textContent=`${shown} von ${cards.length} Motiven sichtbar`;$('none').hidden=shown>0;
};
for(const [value,label] of [['','Alle'],...Object.entries(KINDS)]){
  const button=document.createElement('button');button.type='button';button.textContent=`${label} (${value?cards.filter(card=>card.kind===value).length:cards.length})`;button.setAttribute('aria-pressed',value===kind);
  button.onclick=()=>{kind=value;for(const other of $('filters').children)other.setAttribute('aria-pressed',other===button);filter()};
  $('filters').append(button);
}
$('search').oninput=filter;filter();
const hash=()=>{const card=cards.find(card=>card.motif.file===decodeURIComponent(location.hash.slice(1)));if(card){choose(card);card.button.scrollIntoView({block:'center'})}};
onhashchange=hash;hash();
