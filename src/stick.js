// Draws the figures from figures.js, and knows the looks of the letters.
const svgPart=(name,values)=>{
  const part=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const key in values)part.setAttribute(key,values[key]);
  return part;
};
// The looks of the letters above. A part may bring its own width.
const FIGURE_LOOK={b:['none','#20242f',3.6],x:['none','#20242f',2],l:['none','#3a45d6',2.2],r:['none','#d6006e',2.2],a:['none','#8b90a0',2],f:['#20242f','none',0],w:['white','#20242f',1.8]};
// Returns the figure at a place. Its move(t) shows the moment t, in milliseconds. Without a call it stands still in its first pose.
function stickFigure(name,x,y,{left=false,size=1}={}){
  const {time,poses,extra=''}=FIGURES[name],keys=poses.map(p=>p.split(' ').map(q=>q.split(',').map(Number)));
  const figure=svgPart('g',{'data-figure':name,transform:`translate(${x} ${y}) scale(${left?-size:size} ${size})`});
  const body=svgPart('path',{class:'b'}),head=svgPart('circle',{r:5,fill:'#d6006e'});
  // Only our own constants from above are read here.
  const parts=document.importNode(new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+extra+'</svg>','image/svg+xml').documentElement,true);
  figure.append(body,head,...parts.childNodes);
  for(const e of figure.querySelectorAll('[class]')){
    const [fill,stroke,width]=FIGURE_LOOK[e.getAttribute('class')];
    for(const [key,value] of Object.entries({fill,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'}))if(!e.hasAttribute(key))e.setAttribute(key,value);
    e.removeAttribute('class');
  }
  const marked=key=>[...figure.querySelectorAll('[data-'+key+']')].map(e=>[e,...e.dataset[key].split(',').map(Number)]);
  const at=marked('at'),pulse=marked('pulse'),tail=marked('tail'),bob=marked('bob'),wag=marked('wag');
  const place=t=>{
    const n=keys.length,q=t%time/time*n,i=Math.floor(q),part=q-i,s=n>2?part:(1-Math.cos(part*Math.PI))/2;
    const joints=keys[i].map((p,k)=>p.map((v,d)=>+(v+(keys[(i+1)%n][k][d]-v)*s).toFixed(2))),[h,sh,hip,e1,h1,e2,h2,k1,f1,k2,f2]=joints;
    body.setAttribute('d',`M${sh}L${hip}L${k1}L${f1}M${hip}L${k2}L${f2}M${sh}L${e1}L${h1}M${sh}L${e2}L${h2}`);
    head.setAttribute('cx',h[0]);head.setAttribute('cy',h[1]);
    for(const [e,joint] of at)e.setAttribute('transform',`translate(${joints[joint].join(' ')})`);
  };
  figure.move=t=>{
    place(t);
    for(const [e,start] of pulse){const q=(t/1500-start+1)%1;e.style.opacity=q<.5?1-q*1.4:.15}
    for(const [e] of tail)e.setAttribute('transform',`rotate(${(9*Math.sin(4*Math.PI*t/time)).toFixed(1)} -4 -1.5)`);
    for(const [e] of bob)e.setAttribute('transform',`translate(0 ${(-Math.abs(Math.sin(t/420))*1.3).toFixed(2)})`);
    for(const [e,cx,cy] of wag)e.setAttribute('transform',`translate(${cx} ${cy}) rotate(${(18*Math.sin(t/90)).toFixed(1)})`);
  };
  place(0);
  for(const [e,cx,cy] of wag)e.setAttribute('transform',`translate(${cx} ${cy})`);
  return figure;
}
