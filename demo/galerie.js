// Every motif as a card with its drawings. A click plays it alone in the strip above. #wegrand/bank in the address chooses one.
const $=id=>document.getElementById(id),KINDS={held:'Das Männchen',menschen:'Menschen',wegrand:'Am Wegrand',landschaft:'Landschaft',himmel:'Himmel'};
const story=strichlauf({strip:$('story'),label:playing=>playing?'Vorschau anhalten':'Vorschau weiterspielen'}),{FIGS,poseAt,bodyPath,draw,animate,piece,line}=story.inside;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,WEATHER={sun:'Sonne',mixed:'wechselhaftes Wetter',rain:'Regen',winter:'Winter'};
// Where there is no drawing of its own, the scene borrows some.
const borrowed=motif=>[...new Set(motif.rules.flatMap(name=>[...String(STORY_RULES[name].scene||'').matchAll(/things\.(\w+)|'(\w+)'/g)].map(m=>m[1]||m[2])))].filter(name=>name in STORY_FIGURES||name in STORY_THINGS);
const rules=motif=>{
  const all=motif.rules.map(name=>STORY_RULES[name]),has=key=>all.some(rule=>rule[key]),weather=all.find(rule=>rule.weather)?.weather;
  return [weather&&'nur bei: '+weather.map(kind=>WEATHER[kind]).join(', '),has('dark')&&!has('sights')&&!has('people')&&'nur nachts',has('day')&&'nicht im Dunkeln',has('once')&&'höchstens einmal je Lauf'].filter(Boolean).join(' · ');
};
const cards=STORY_MOTIFS.map(motif=>{
  const li=document.createElement('li'),button=document.createElement('button'),svg=piece('svg',{'aria-hidden':'true'}),title=document.createElement('b'),kind=document.createElement('small'),[folder]=motif.file.split('/');
  button.type='button';button.ariaPressed='false';title.textContent=motif.title;kind.textContent=KINDS[folder]||folder;
  button.append(svg,title,kind);li.append(button);$('motifs').append(li);
  const card={motif,li,button,svg,folder,text:[motif.title,motif.file,...motif.rules,...motif.figures,...motif.things].join(' ').toLowerCase(),parts:null,visible:false};
  button.onclick=()=>{history.replaceState(null,'','#'+motif.file);choose(card)};
  return card;
});
// The drawings side by side, made only when the card comes into view.
function fillIn(card){
  let names=[...card.motif.figures,...card.motif.things];if(!names.length)names=borrowed(card.motif);
  card.parts=[];let at=0,top=-46;
  for(const name of names.slice(0,4)){
    const g=piece('g',{}),inner=piece('g',{}),f=FIGS[name];let part;
    if(f){
      const body=line('#20242f',3.6),head=piece('circle',{r:5,fill:'#d6006e'}),extra=draw(f.floor+f.air,piece('g',{}));
      inner.append(body,head,extra);part=t=>{const joints=poseAt(f,t);body.setAttribute('d',bodyPath(joints));head.setAttribute('cx',joints[0][0]);head.setAttribute('cy',joints[0][1]);animate(extra,joints,t)};
    }else{draw(STORY_THINGS[name],inner);const pose=poseAt(FIGS.walk,0);part=t=>animate(inner,pose,t)}
    g.append(inner);card.svg.append(g);part(700);card.parts.push(part);
    const box=inner.getBBox();g.setAttribute('transform',`translate(${(at-box.x).toFixed(1)} 0)`);at+=box.width+8;top=Math.min(top,box.y);
  }
  card.svg.setAttribute('viewBox',`-4 ${(top-3).toFixed(1)} ${Math.max(70,at).toFixed(1)} ${(8-top).toFixed(1)}`);card.svg.setAttribute('preserveAspectRatio','xMidYMax meet');
}
const watcher=new IntersectionObserver(all=>{for(const {target,isIntersecting} of all){const card=cards.find(card=>card.li===target);card.visible=isIntersecting;if(isIntersecting&&!card.parts)fillIn(card)}},{rootMargin:'100px'});
for(const card of cards)watcher.observe(card.li);
if(!still)(function move(t){for(const card of cards)if(card.visible&&!card.li.hidden)for(const part of card.parts||[])part(t);requestAnimationFrame(move)})(0);

function choose(card){
  for(const other of cards)other.button.ariaPressed=String(other===card);
  const {motif}=card,shown=[...motif.rules,...motif.figures,...motif.things].some(name=>story.show(name));
  // Without motion there is a picture of the right moment instead.
  if(shown&&!story.playing)for(let i=0,s;i<80;i++){s=story.advance(400);if([...motif.figures,...motif.things].some(name=>s.near.includes(name))){story.advance(2400);break}}
  const more=rules(motif);
  $('about').textContent=`${motif.title}${more?' – '+more:''} – src/motive/${motif.file}.js${shown?'':' – kommt nicht einzeln vor'}`;
}
const hash=()=>{const card=cards.find(card=>card.motif.file===decodeURIComponent(location.hash.slice(1)));if(card){choose(card);card.li.scrollIntoView({block:'center'})}};
onhashchange=hash;hash();

for(const [value,text] of Object.entries(KINDS))$('kind').add(new Option(text,value));
const filter=()=>{
  const words=$('word').value.toLowerCase().split(/\s+/).filter(Boolean),kind=$('kind').value;let n=0;
  for(const card of cards){card.li.hidden=!!kind&&card.folder!==kind||words.some(word=>!card.text.includes(word));if(!card.li.hidden)n++}
  $('count').textContent=n===1?'1 Motiv':n+' Motive';$('none').hidden=n>0;
};
$('word').oninput=$('kind').onchange=filter;$('find').onsubmit=e=>e.preventDefault();filter();
