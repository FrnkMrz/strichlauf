// The page for looking and trying out. ?ohne leaves out the sign at the beginning, ?lauf=7 shows a certain run.
const $=id=>document.getElementById(id),wanted=new URLSearchParams(location.search);
let units='km';
$('sign').hidden=wanted.has('ohne');
const story=strichlauf({strip:$('story'),watch:$('storyWatch'),units:()=>units,
  start:wanted.has('ohne')?undefined:{mark:$('mark'),strokes:[[[50,32],[50,50]],[[50,50],[32,72],[22,92]],[[50,50],[68,72],[78,92]],[[50,40],[34,52],[20,44]],[[50,40],[66,52],[80,44]]],dot:[50,16],weight:9,radius:11}});
const show=number=>{$('seed').value=number;story.restart(number)};
$('again').onsubmit=e=>{e.preventDefault();show(+$('seed').value)};
$('other').onclick=()=>show(1+Math.floor(Math.random()*999999));
// The story begins by itself with a chance number as soon as it has its width. Here the number should be known.
requestAnimationFrame(()=>requestAnimationFrame(()=>{show(+wanted.get('lauf')||1+Math.floor(Math.random()*999999));if(!story.playing)story.advance(15000)}));
