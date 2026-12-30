// A silent story. A figure prepares, runs ten kilometres, stops here and there and goes home to bed.
// Every round is put together anew. What happens belongs to its part of the day: before the run, on the way or after it.
// strip: the button the story plays in, a click stops it and goes on. watch: an element with two children for distance and time, optional.
// start: what the figure is made of at the beginning, optional. Without it the figure runs in from the left and leaves to the right.
//   mark is the svg on the page with a viewBox of 100 by 100, strokes are its five lines in the order of LIMBS, dot is its head, weight and radius are their sizes.
// units and language are asked again and again, so they may change on the way. label names the button.
function strichlauf({strip,watch,start,units=()=>'km',language=()=>document.documentElement.lang||'de',label=playing=>playing?'Geschichte anhalten':'Geschichte weitererzählen',calm=matchMedia('(prefers-reduced-motion: reduce)').matches}){
  const logo=start?.mark;
  // The colours have names, so that night can fall. By day everything is as in figures.js.
  const COLOURS={'#20242f':['ink','#eef0ff'],white:['paper','#1c2242'],'#3a45d6':['blue','#97a0ff'],'#d6006e':['pink','#ff5fa8'],'#dfe2ea':['far','#3c456f'],'#c3c7d0':['way','#7780a8'],'#cfd8f7':['water','#2c3a7a']};
  const tint=e=>{
    for(const key of ['fill','stroke']){const colour=COLOURS[e.getAttribute(key)];if(colour)e.style[key]=`var(--${colour[0]},${e.getAttribute(key)})`}
    return e;
  };
  const piece=(name,attributes)=>tint(svgPart(name,attributes));
  // Only our own constants from story-figures.js are read here.
  const draw=(html,target)=>{
    const parts=document.importNode(new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+html+'</svg>','image/svg+xml').documentElement,true);
    for(const e of parts.querySelectorAll('[class]')){
      const [fill,stroke,width]=FIGURE_LOOK[e.getAttribute('class')];
      for(const [key,value] of Object.entries({fill,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'}))if(!e.hasAttribute(key))e.setAttribute(key,value);
      e.removeAttribute('class');
    }
    target.replaceChildren(...parts.childNodes);
    target.querySelectorAll('[fill],[stroke]').forEach(tint);
    // Everything that moves within, found once.
    target.moving=[...target.querySelectorAll('[data-do]')].map(e=>[e,e.dataset.do,e.dataset]);
    return target;
  };
  const line=(color,width)=>piece('path',{fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'});
  const points=pose=>pose.split(' ').map(p=>p.split(',').map(Number));
  const FIGS=Object.fromEntries(Object.entries(STORY_FIGURES).map(([name,f])=>[name,{floor:'',air:'',...f,name,keys:f.poses.map(points)}]));
  const poseAt=(f,t)=>{
    const n=f.keys.length,at=t%f.time/f.time*n,i=Math.floor(at),part=at-i,s=n>2?part:(1-Math.cos(part*Math.PI))/2;
    return f.keys[i].map((p,k)=>p.map((v,d)=>v+(f.keys[(i+1)%n][k][d]-v)*s));
  };
  // Torso, two legs, two arms. A pose has the joints in the order of figures.js.
  const LIMBS=[[1,2],[2,7,8],[2,9,10],[1,3,4],[1,5,6]];
  const strokes=lines=>lines.map(l=>'M'+l.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')).join('');
  const bodyPath=joints=>strokes(LIMBS.map(l=>l.map(i=>joints[i])));
  const smooth_=(t,a,b)=>{const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q)};
  // Where each of the three cups stands after every swap.
  const SHUFFLE=[[0,1,2]];
  for(let i=0;i<6;i++){const [a,b]=[[0,1],[1,2],[0,2]][i%3];SHUFFLE.push(SHUFFLE[i].map(k=>k===a?b:k===b?a:k))}
  const ALONG={};
  const animate=(target,joints,t)=>{
    for(const [e,what,d] of target.moving||[]){
      const p=+d.p||0;
      if(what==='follow'){const [x,y]=(d.from||'0,0').split(','),j=joints[d.j];e.setAttribute('transform',`translate(${(j[0]-x).toFixed(1)} ${(j[1]-y).toFixed(1)})`)}
      else if(what==='pulse'){const q=(t/1500-p+1)%1;e.style.opacity=q<.5?1-q*1.4:.15}
      else if(what==='fall'){const slow=d.slow?3:1,q=(t/(900*slow)+p)%1;e.setAttribute('transform',`translate(${(-q*(d.slow?4:14)).toFixed(1)} ${(q*46).toFixed(1)})`);e.style.opacity=Math.min(1,(1-q)*4,q*6)}
      else if(what==='spin')e.setAttribute('transform',`translate(${d.x} ${d.y}) rotate(${(t*3.42/d.r%360).toFixed(1)})`);
      else if(what==='bob')e.setAttribute('transform',`translate(0 ${(-Math.abs(Math.sin(t/160))*2).toFixed(1)})`);
      else if(what==='tail')e.setAttribute('transform',`rotate(${(9*Math.sin(4*Math.PI*t/d.t)).toFixed(1)} -4 -1.5)`);
      else if(what==='drift')e.setAttribute('transform',`translate(${(6*Math.sin(t/1500)).toFixed(1)} 0)`);
      else if(what==='toss'){const q=t/1700%2,there=q<1?q:2-q,up=4*(q%1)*(1-q%1);e.setAttribute('transform',`translate(${(d.w*there).toFixed(1)} ${(-d.h*up).toFixed(1)})`)}
      // Table tennis: over the net, once onto the other half of the table, up to the bat, and back again.
      else if(what==='rally'){
        const q=t/850%2,back=q>=1,u=q%1,first=u<.7,v=first?u/.7:(u-.7)/.3,x=first?-27+41*v:14+13*v,y=first?-23+6.4*v-26*v*(1-v):-16.6-6.4*v-9*v*(1-v);
        e.setAttribute('transform',`translate(${(back?-x:x).toFixed(1)} ${y.toFixed(1)})`);
      }
      // Shoots in from above, brakes, hovers and lifts a sheep a little, puts it down again and is gone.
      else if(what==='ship'){
        const come=1-(1-Math.min(1,t/900))**3,leave=Math.max(0,(t-3300)/1100)**2,wait=come*(1-Math.min(1,leave));
        e.setAttribute('transform',`translate(${(300*(1-come)+520*leave+5*wait*Math.sin(t/420)).toFixed(1)} ${(-80*(1-come)-46*leave+1.5*wait*Math.sin(t/260)).toFixed(1)}) rotate(${(-16*(1-come)+Math.min(16,60*leave)).toFixed(1)} 0 -43)`);
      }
      else if(what==='beam')e.style.opacity=Math.max(0,Math.min(1,(t-900)/250,(3250-t)/250)).toFixed(2);
      else if(what==='lifted')e.setAttribute('transform',`translate(0 ${(-13*smooth((t-1150)/700)*smooth((3050-t)/700)).toFixed(1)}) rotate(${(7*Math.sin(t/260)*smooth((t-1150)/700)*smooth((3050-t)/700)).toFixed(1)} 0 -8)`);
      // Thrown out of the wardrobe in an arc, and there it lies.
      // Into the washing machine and round and round in there.
      // A start with the big booster: both rise, part, the ship flies on and the booster comes back to its tower.
      else if(what==='stack'){
        const rise=25*smooth_(t,1200,5200)**1.6;let x=0,y=-rise,turn=0;
        if(d.part==='ship'&&t>5200){const q=(t-5200)/3400;x=60*q*q;y-=6*q+44*q*q;turn=Math.min(42,46*q)}
        if(d.part==='booster'&&t>5200){const q=Math.min(1,(t-5200)/4800),back=q*q*(3-2*q);x=-16*Math.sin(q*Math.PI);y=-25*(1-back)-5*Math.sin(Math.min(1,q*3)*Math.PI);turn=-46*Math.sin(Math.min(1,q*1.25)*Math.PI);y-=9*back}
        e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)} 0 ${d.part==='ship'?-22:-9})`);
      }
      // The arms of the tower open for the start and close round what comes back.
      else if(what==='arms'){const q=d.part==='ship'?smooth_(t,4300,5300):Math.max(1-smooth_(t,300,1100),smooth_(t,9000,10000));e.setAttribute('transform',`translate(13 0) scale(${(.3+.7*q).toFixed(2)} 1)`)}
      // Later the ship comes back: flat through the air, upright at the last moment, and into the arms.
      else if(what==='return'){
        const q=Math.min(1,t/5200),fall=q*(2-q),up_=smooth_(t,2500,4200),x=-70*(1-smooth_(t,0,4400)),y=-62*(1-fall)-9*smooth_(t,3600,5200);
        e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(78*(1-up_)).toFixed(1)} 0 -9)`);
      }
      // The yo-yo goes down its string and comes up again.
      else if(what==='yoyo'){const y=1+19*Math.abs(Math.sin(t/900*Math.PI));e.setAttribute('transform',d.part==='string'?`scale(1 ${y.toFixed(2)})`:`translate(0 ${(y+3).toFixed(1)})`)}
      // Six swaps, then one cup is lifted. The pea is below it.
      else if(what==='cups'){
        const q=Math.min(6,t%4400/480),i=Math.min(5,Math.floor(q)),u=smooth(q-i),[a,b]=[SHUFFLE[i][d.n],SHUFFLE[i+1][d.n]],up_=+d.n===2?smooth((t%4400-3100)/250)*smooth((4250-t%4400)/250):0;
        e.setAttribute('transform',`translate(${((a+(b-a)*u-1)*11.5).toFixed(1)} ${(-9*up_-(a<b?3*Math.sin(u*Math.PI):0)).toFixed(1)})`);
      }
      else if(what==='pea'){e.setAttribute('transform','translate(11.5 0)');e.style.opacity=t%4400>3100&&t%4400<4250?1:0}
      else if(what==='blaze')e.setAttribute('transform',`translate(${d.x} ${d.y}) scale(${(1+.09*Math.sin(t/110+p)).toFixed(2)} ${(1+.16*Math.sin(t/83+p)).toFixed(2)}) translate(${-d.x} ${-d.y})`);
      // Lifts the axe slowly and lets it come down fast.
      else if(what==='chop'){const q=t/1500%1;e.setAttribute('transform',`rotate(${(q<.75?105*smooth(q/.75):105*(1-smooth((q-.75)/.12))).toFixed(1)})`)}
      else if(what==='buzz')e.setAttribute('transform',`translate(${(4*Math.sin(t/170+p)).toFixed(1)} ${(3*Math.sin(t/110+p*2)).toFixed(1)})`);
      // From one point of its path to the next, over and over. It appears at the first and is gone after the last.
      else if(what==='along'){
        const keys=ALONG[d.path]||=d.path.split('|').map(k=>k.split(' ').map(Number)),at=t%d.t,i=keys.findLastIndex(k=>k[0]<=at),[a,b]=[keys[i],keys[i+1]];
        e.style.opacity=a&&b?1:0;
        if(a&&b){const q=(at-a[0])/(b[0]-a[0]),[x,y,turn]=[1,2,3].map(k=>(a[k]+(b[k]-a[k])*q).toFixed(1));e.setAttribute('transform',`translate(${x} ${y}) rotate(${turn})`)}
      }
      else if(what==='phase')e.style.opacity=t%d.t>=d.a&&t%d.t<d.b?1:0;
      // The pole goes through both hands and down to the ground. It is let go as soon as they part.
      else if(what==='pole'){
        const [x,y]=joints[4],[u,v]=joints[6],far=Math.hypot(u-x,v-y)||1,long=v>y?Math.min(52,-y*far/(v-y)):48;
        e.style.opacity=far<13&&(v>y||y>-35)?1:0;e.setAttribute('d',`M${x.toFixed(1)} ${y.toFixed(1)}L${(x+(u-x)/far*long).toFixed(1)} ${(y+(v-y)/far*long).toFixed(1)}`);
      }
      else if(what==='nod')e.setAttribute('transform',`translate(${(-1.5+1.5*Math.sin(t/900)).toFixed(1)} 0)`);
      // Up in an arc and down onto the ground. There the piece stays.
      else if(what==='shard'){const u=Math.min(1,t/800);e.style.opacity=t>0?1:0;e.setAttribute('transform',`translate(${(d.x*u).toFixed(1)} ${(-20+19*u*u+4*u*(1-u)*(+d.y+10)).toFixed(1)}) rotate(${(d.r*u).toFixed(0)})`)}
      // Over the bridge from one end to the other.
      else if(what==='cross'){const q=t/5200%1.6;e.style.opacity=Math.max(0,Math.min(1,q*9,(1-q)*9)).toFixed(2);e.setAttribute('transform',`translate(${(-d.w+2*d.w*Math.min(1,q)).toFixed(1)} 0)`)}
      // From its place over to whoever gets dressed. What does not please flies back.
      else if(what==='fetch'){
        const there=smooth((t-p)/500)*(d.back?1-smooth((t-p-900)/500):1),x=-36,y=d.low?-3:-22,gone=!d.back&&t>p+(d.low?900:480);
        e.style.opacity=gone?0:1;e.setAttribute('transform',`translate(${(+d.x+(x-d.x)*there).toFixed(1)} ${(+d.y+(y-d.y)*there-44*there*(1-there)).toFixed(1)}) rotate(${(360*there*(d.low?0:1)).toFixed(0)})`);
      }
      else if(what==='relight')e.style.opacity=t>2700&&t<5250?.7+.3*Math.sin(t/35):0;
      else if(what==='flame'){const on=d.part==='ship'?t>5350:t>900&&t<5200||t>8300&&t<10050;e.style.opacity=on?.7+.3*Math.sin(t/35):0}
      else if(what==='smoke'){const q=Math.max(smooth_(t,700,2600)*(1-smooth_(t,3800,6500)),.6*smooth_(t,9000,9900)*(1-smooth_(t,10300,12000)));e.style.opacity=q.toFixed(2);e.setAttribute('transform',`scale(${(.4+.6*q).toFixed(2)})`)}
      else if(what==='flicker')e.setAttribute('transform',`translate(51 -36) scale(${(1+.12*Math.sin(t/90)).toFixed(2)} ${(1+.2*Math.sin(t/70)).toFixed(2)}) translate(-51 36)`);
      else if(what==='during')e.style.opacity=t>+d.a&&t<+d.b?1:0;
      else if(what==='stuff'){const u=(t-p)/650;e.style.opacity=u>0&&u<1?1:0;e.setAttribute('transform',`translate(${(-36+36*u).toFixed(1)} ${(-24+8*u-66*u*(1-u)).toFixed(1)}) rotate(${(300*u).toFixed(0)}) scale(${(1-.35*u).toFixed(2)})`)}
      else if(what==='tumble'){const q=Math.max(0,Math.min(1,(t-2300)/3000));e.style.opacity=t>900&&t<5500?1:0;e.setAttribute('transform',`translate(0 -15) rotate(${(2160*q*q*(3-2*q)).toFixed(0)})`)}
      else if(what==='fling'){const u=Math.max(0,Math.min(1,(t-p)/750));e.style.opacity=u?1:0;e.setAttribute('transform',`translate(${(d.x*u).toFixed(1)} ${(-24+18*u-88*u*(1-u)).toFixed(1)}) rotate(${(400*u).toFixed(0)})`)}
      // Too fast to be seen turning: the blades only get shorter and longer.
      else if(what==='rotor'){const x=+d.x||5;e.setAttribute('transform',`translate(${x} 0) scale(${(.35+.65*Math.abs(Math.cos(t/38))).toFixed(2)} 1) translate(${-x} 0)`)}
      // The disc flies over, is held for a while and comes back. The other one does the same half a round later.
      else if(what==='disc'){
        const T=5200,AIR=1400,q=t%T,here=poseAt(FIGS.frisbee,q)[4],there=poseAt(FIGS.frisbee,(q+T/2)%T)[4],far=[d.w-there[0],there[1]];
        const s=q<AIR?q/AIR:q<T/2?1:q<T/2+AIR?1-(q-T/2)/AIR:0;
        e.setAttribute('transform',`translate(${(here[0]+(far[0]-here[0])*s).toFixed(1)} ${(here[1]+(far[1]-here[1])*s-28*s*(1-s)).toFixed(1)})`);
      }
      // To and fro in the half-pipe.
      else if(what==='pipe')e.setAttribute('transform',`rotate(${(56*Math.cos(t/520)).toFixed(1)} 0 ${-d.r})`);
      // The train comes from far away and goes far away.
      else if(what==='ride')e.setAttribute('transform',`translate(${(d.w*((t/6500)%1)).toFixed(1)} 0)`);
      // Waiting on the tower, a dive head first, gone below the water.
      else if(what==='dive'){const q=Math.max(0,Math.min(1,(t%5200-1900)/900));e.setAttribute('transform',`translate(${(d.w*q).toFixed(1)} ${(d.h*q*(1.9*q-.9)).toFixed(1)}) rotate(${(180*smooth(q/.7)).toFixed(0)} -24 -43)`);e.style.opacity=q<.97?Math.min(1,t%5200/500):0}
      else if(what==='drop'){const q=(t%5200-2620)/950;e.style.opacity=q>0&&q<1?1:0;e.setAttribute('transform',`translate(${(9+d.x*q).toFixed(1)} ${(-8-4*d.h*q*(1-q)).toFixed(1)})`)}
      else if(what==='splash'){const q=(t%5200-2620)/600;e.style.opacity=q>0&&q<1?1-q:0}
      else if(what==='tilt')e.setAttribute('transform',`rotate(${(40*Math.cos(2*Math.PI*t/d.t)).toFixed(1)})`);
      else if(what==='spill')e.style.opacity=Math.max(0,d.s*Math.cos(2*Math.PI*t/620)*1.4-.3);
      else if(what==='roll'){const q=t%d.t/d.t,x=-28+56*q,y=-38+5*Math.sin(q*Math.PI*4),s=Math.cos(q*Math.PI*6);e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1 ${(Math.abs(s)<.15?(s<0?-.15:.15):s).toFixed(2)})`)}
    }
  };
  // The same seed tells the same story. From every bag everything comes once before anything comes again.
  let seed=0,bags=new Map();
  const random=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const pick=(bag,list)=>{
    let left=bags.get(bag);
    if(!left?.length){left=[...list];for(let i=left.length;i-->1;){const j=Math.floor(random()*(i+1));[left[i],left[j]]=[left[j],left[i]]}bags.set(bag,left)}
    return left.pop();
  };

  // Several different ones: four or five before the run, two or three after it.
  const some=(bag,list,least)=>{const all=new Set(),count=Math.min(new Set(list).size,least+Math.floor(random()*2));while(all.size<count)all.add(pick(bag,list));return [...all]};

  // ---- What may happen when ----
  // There is far more than one round shows, so that there is always something new to discover. Chance decides, but only within what belongs together: a cup needs a water station, whoever drank has to go some time later and then finds a tree, a bush or a toilet at once, and the satellites are looked for before the run only.
  const BEFORE={
    plan:['think','draw','heights','desk'],
    warm:['lunge','toes','thigh','yoga','bend','arms','jack','sideLunge','knees','legSwing'],
    strong:['squat','pushup','burpee'],
    start:['press','forgotStart','satellite'],
    people:['lunge','toes','yoga','thigh','squat','jack','bend','arms','sideLunge','knees','legSwing','satellite','press','wave']
  };
  const DEPTHS=[[.42],[1.36],[.7,1.2],[.26],[.6,1.34],[1.36,.4],[.7,.3,.8],[.4,.8,.28],[1.3,.75,1.36],[.55,.9,.5,1.25],[1.2,.62,1.1,.35],[.34,.62,.3]],GENTLE=[[.74,1.14],[1.16,.7],[.66,.95,.72],[.6]];
  // CITY is a whole row of streets, one close to the next.
  // The landscape changes from region to region, so that what stands next to each other belongs together.
  const REGIONS=[
    ['oak','cottage','village','mobile','barn','pasture','fields','apple','hedge','cloud'],['wood','mountains','mobile','pine','birches','cloud','cottage'],['rothenberg','pasture','schnaittach','fields','glatzenstein','wood','cloud'],['hohenstein','pasture','moritzberg','village','lauf','nuernberg','oak'],['skyBerlin','skyHamburg','skyKoeln','skyFrankfurt','skyMuenchen','skyDresden','skyUlm'],['skyWien','skySalzburg','skyInnsbruck','skyZuerich','skyBern','skyLuzern','skyGenf'],['skyParis','skyStrassburg','skyLondon','skyDublin','skyEdinburgh','skyAmsterdam','skyBruessel'],['skyRom','skyVenedig','skyFlorenz','skyPisa','skyBarcelona','skyMadrid','skyBilbao','skyLissabon'],['skyPrag','skyBudapest','skyKrakau','skyWarschau','skyBukarest','skyAthen','skyIstanbul'],['skyKopenhagen','skyMalmoe','skyStockholm','skyOslo','skyHelsinki','skyReykjavik','skyMoskau'],['forest','lumberjack','forest'],['chargers','tree'],['chargers','billboard'],['brewery','fields','hotel'],['sawmill','forest'],['greenhouse','fields','greenhouse'],['hotel','brewery'],['sawmill','oak'],['village','cemetery','oak'],['lowlands','billboard','vineyard','ruin','oak','lowlands'],['harbour','oilrig','beach'],['alps','pine','alps','cottage'],['factory','billboard','stadium','billboard','tree'],['willow','campsite','pond','poplars','shrubs','bush','broom'],
    ['windfarm','mobile','powerplant','pylon','solarfarm','fields','tree','cloud'],['tree','cottage','autumn','shrubs','village','oak'],['pasture','barn','tree','willow'],['railway','tree','barn'],['CITY']
  ],WARM=[['cottage','washday','apple'],['beach','volleyball','palms'],['campsite','festival'],['bonfire','birches'],['beach','palms','oilrig'],['billboard','soccer','billboard','beach'],['palms','pool','cactus','palm'],['soccer','tennis','padel','pingpong','skatepark']],WINTER=[['hotel','alps'],['rothenberg','pine','schnaittach','glatzenstein','wood'],['hohenstein','moritzberg','pine','lauf','nuernberg'],['skyInnsbruck','pine','skySalzburg','skyWien','skyZuerich'],['skyBerlin','skyMuenchen','skyPrag','skyStockholm','skyOslo','skyHelsinki','skyReykjavik','skyMoskau'],['sawmill','pine','brewery'],['trickSki','pine','snowboard'],['skiJump','pine'],['biathlon','snowboard'],['skiJump','trickSki'],['forest','lumberjack'],['village','cemetery','pine'],['alps','pine','alps','lowlands'],['factory','billboard','stadium'],['pine','cottage','mountains','wood','cloud'],['village','birches','mobile','pine','barn','cloud'],['mountains','pine','wood'],['railway','pine','cottage'],['CITY']];
  // Every run has its weather from beginning to end, and only what belongs to it happens on the way.
  const WEATHER=['sun','rain','winter','mixed'];
  const FROST=['FIGURESKATER','yeti','SKIER','SNOWMAN','XMAS','SLED','PENGUINS','IGLOO','PLOUGH','SNOWMOBILE','GROOMER','POLAR','ICE','SNOWBALL','MULLED'];
  const FINE=['WINDSURFER','LEMONADE','SHELLGAME','yoyo','bees','LINE','KITESURFER','SURFER','STRINGS','GRILL','BUBBLES','CHESS','STILTS','UNICYCLE','WAITER','INFLUENCER','PELOTON','BIKEFAMILY','deckchair','kite','BEER','PLAYGROUND','BANANA','WEDDING','FRISBEE','butterflies','beehive','hotAir','tent','KAYAK','fountainJets','FLOWERS','painter','gardener','hoop','balloons','SKATER','SKATEBOARD','SCOOTER','WHEELIE','RACE','FAIR','ROCK','DEMO'];
  const GREEN=['slurry','easterWell','CAMPING','SHOTPUT','DISCUS','JAVELIN','SPRINTSTART','RELAY','motorbike','simson','turtle','FIBRE','LINE','mower','KINDERGARTEN','FLORIST','BIKETOUR','bales','frog','snail','hedgehog','mole','ducks','goose','angler','farmer','cow','sheep','scarecrow','dogTree','puddle','rain','fountain','fountainMarket','fountainWell','fountainTrough','KIDS','lifter','rope','caravan','ufo','gnome','tractor','BROKEN'];
  // Ice cream tastes best in the sun.
  const SUMMER=['GELATO','gelato'];
  const UNFIT={sun:new Set([...FROST,'rain','freeze','rainbow']),rain:new Set([...FROST,...FINE,...SUMMER]),winter:new Set([...FINE,...SUMMER,...GREEN,'rainbow']),mixed:new Set([...FROST,...SUMMER])};
  // Chooses from the bag until it finds something that goes with the weather.
  const choose=(bag,list,weather)=>{let it;do it=pick(bag,list);while([it].flat().some(what=>UNFIT[weather].has(what)));return it};
  // Half the width of what is wider than a tree.
  const HALF={rothenberg:94,glatzenstein:86,schnaittach:84,hohenstein:84,moritzberg:88,lauf:90,nuernberg:96,skyAmsterdam:92,skyAthen:92,skyBarcelona:86,skyBerlin:88,skyBern:92,skyBilbao:92,skyBruessel:86,skyBudapest:92,skyBukarest:86,skyDresden:92,skyDublin:92,skyEdinburgh:92,skyFlorenz:92,skyFrankfurt:88,skyGenf:92,skyHamburg:92,skyHelsinki:86,skyInnsbruck:94,skyIstanbul:92,skyKoeln:92,skyKopenhagen:92,skyKrakau:90,skyLissabon:92,skyLondon:88,skyLuzern:94,skyMadrid:86,skyMalmoe:92,skyMoskau:86,skyMuenchen:92,skyOslo:92,skyParis:88,skyPisa:84,skyPrag:92,skyReykjavik:94,skyRom:88,skySalzburg:94,skyStockholm:92,skyStrassburg:88,skyUlm:92,skyVenedig:92,skyWarschau:88,skyWien:86,skyZuerich:92,brewery:68,sawmill:72,hotel:52,greenhouse:56,chargers:80,trickSki:96,skiJump:96,snowboard:92,biathlon:80,volleyball:64,bonfire:72,forest:150,lumberjack:66,washday:52,cemetery:68,festival:90,billboard:32,alps:92,lowlands:92,beach:86,oilrig:62,factory:70,harbour:84,vineyard:74,ruin:62,stadium:70,powerplant:64,campsite:80,mobile:26,pasture:98,windfarm:94,solarfarm:86,wood:56,village:58,mountains:92,fields:72,shrubs:44,cactus:48,soccer:84,tennis:84,padel:84,pingpong:62,skatepark:68,pool:76,railway:345,palms:54,hedge:48};
  const STREETS=['gables','towers','townhall','shops','crane','dome','towers','gables'];
  const RUN={
    // At first there is only running, with a jump at most.
    easy:[['puddle'],['WARNING','trip','limp'],['HILL'],['log'],['barrier']],
    faster:[['sprint','spent'],['drone'],['drone','stitch'],['chased','spent'],['watch','sprint'],['sprint','stitch']],
    // The watch is stopped at the red light. Sometimes nobody thinks of it when it turns green.
    light:[['LIGHT'],['RED','STOP','GREEN','RECORD'],['RED','STOP','GREEN','GAP','forgotStart','RECORD']],
    jump:[['LEAP'],['LEAP','RUN','log'],['puddle','log'],['bales'],['bales','RUN','log'],['barrier','RUN','log'],['WARNING','trip','limp','blister'],['rain','puddle','freeze'],['WARNING','trip','limp','lace']],
    place:[['LEMONADE','straw'],['SPAETI','drink'],['UNDERPASS'],['PANE'],['PANEROLL'],['CROSSING'],['BARRIER','STOP','TRAIN','GAP','forgotStart','RECORD'],['BRIDGE'],['BARRIER','STOP','TRAIN','RECORD'],['SIGNPOST','map'],['BAKERY','banana'],['CHURCH','watch'],['BRIDGE','bench'],['SNACK','sausage'],['PIZZA','slice'],['DONER','kebab'],['FLORIST','bouquet'],['GELATO','cone'],['GELATO','cone'],['CROWD'],['bales'],['WEDDING','photo'],['TUNNEL'],['TUNNEL']],
    snow:[['SKIER','SNOWMAN','XMAS','FAR'],['XMAS','FAR','SKIER','freeze'],['FAR','SNOWMAN','XMAS']],
    water:[['WATER','drink'],['WATER','cup'],['WATER','banana','drink']],
    photo:[['FLOWERS','photo'],['phone'],['phoneCall'],['phoneSearch'],['phoneDeep'],['FLOWERS','photo'],['music'],['withDog'],['withDog','wave'],['pram']],
    relief:[['urgent','behindTree'],['urgent','behindBush'],['urgent','TOILET']],
// Whoever stands there, is overtaken, overtakes or comes the other way.
    // The second half of every kilometre.
    extra:[['LEAP'],['LEAP'],['LEAP'],['UNDERPASS'],['PANE'],['PANEROLL'],['log'],['barrier'],['HILL'],['FAR'],['drone'],['chased'],['LIGHT'],['phone'],['withDog'],['SIGNPOST','map'],['WARNING','trip','limp'],['bales'],['puddle'],['lace'],['wave']],
    people:['RELAY','GRANDPARENTS','GRANDPARENTS','SHELLGAME','SHELLGAME','yoyo','yoyo','pramTwin','pramDog','handcart','PRAMJOG','FIGURESKATER','FIGURESKATER','KINDERGARTEN','DRUMS','STRINGS','BRASS','GRILL','TREX','WAITER','UNICYCLE','STILTS','BUBBLES','CHESS','PINEAPPLE','JOGGLER','IRONING','GUIDE','INFLUENCER','FAMILY','LAOLA','BIKETOUR','PELOTON','BIKEFAMILY','pram','dog','hike','read','bench','phone','phoneCall','phoneSearch','phoneDeep','phoneWalk','photo','PAIR','behindBush','RUNNER','JOGGER','OVERTAKER','ONCOMING','FASTER','TOWARDS','BACKWARDS','wave','BUS','SKATER','SKATEBOARD','SCOOTER','SUPERHERO','BANANA','poles','rollator','astronaut','CYCLIST','RACE','WHEELIE','lace','juggler','balloons','angler','gardener','painter','hoop','kite','lifter','rope','trumpet','BAND','deckchair','handstand','farmer','KIDS','SNOWBALL','SLED','ICE','PENGUINS','SNOWBALL','SLED','ICE','PLAYGROUND','CHASE','TEAM','TEAM'],
    // Animals, vehicles and what the landscape has to offer.
    sights:['BANK','ATM','WORKSHOP','RADAR','GAS','firehouse','RECYCLING','woodpile','CAMPING','easterWell','camper','suv','slurry','spaeti','BANK','WORKSHOP','RADAR','GAS','camper','suv','slurry','SHOTPUT','DISCUS','JAVELIN','SPRINTSTART','motorbike','simson','motorbike','simson','LEMONADE','LEMONADE','WINDSURFER','WINDSURFER','FIBRE','FIBRE','turtle','turtle','SURFER','KITESURFER','SURFER','KITESURFER','JAM','CRASH','JAM','CRASH','yeti','yeti','mower','mower','cat','hedgehog','ducks','goose','cow','sheep','rabbit','frog','butterflies','fox','snail','hotAir','plane','windmill','turbine','tent','scarecrow','fountain','fountainJets','fountainMarket','fountainWell','fountainTrough','postbox','bin','bin','gelato','POLAR','SNOWMOBILE','GROOMER','PENGUINS','IGLOO','PLOUGH','MULLED','SNOWMAN','XMAS','hydrant','dogTree','snack','castle','lighthouse','beehive','ufo','pizza','doner','FRISBEE','rainbow','gnome','mole','tractor','car','omnibus','caravan','truck','fire','WORKS','BROKEN','KAYAK','ROCK','DEMO','WEDDING','BEER','FAIR','deer','boars'],
    // After dark there are others about.
    dark:['NIGHTCALL','NIGHTCALL','spaeti','RADAR','camper','suv','motorbike','simson','GHOST','GHOSTS','lamp','bats','owl','deer','boars','fox','hedgehog','cat','ufo','tent','lighthouse','FAIR','BEER','fire','truck','car','omnibus','hydrant']
  };
  // Sooner or later it strikes the hero that the watch stands still, each time in another way.
  const NOTICE=['forgotStart','slapHead','hammerWatch','pressRunning','lookBack','freakOut'];
  // What may sit on the way, and the ways to get over that or over a kilometre stone.
  const LEAPS=['hedgehog','mole','fox','frog','bees','cat','hydrant','turtle'],JUMPS=['bales','splitLeap','salto'],VAULTS=['leapfrog','salto','splitLeap','statue','twirl','bales'];
  // Other drones and other prams in the same place.
  const DRONES=['drone','droneParcel','droneDrink','droneParty'],PRAMS=['pram','pramTwin','pramJog','pramDog'];
  // What the hero tries of the decathlon. The others throw, start and run beside the way.
  const TEN=['LONGJUMP','HIGHJUMP','POLEVAULT','HURDLES'];
  // Where the clothes come from.
  const WEAR=['WARDROBE','CHAIR','HAMPER','LINE'];
  const HALTS=['straw','drink','map','banana','watch','bench','sausage','slice','kebab','cone','bouquet','photo','phone','phoneCall','phoneSearch','phoneDeep','freeze','lace','blister','spent','stitch','wave','CROSSING','behindTree','behindBush','TOILET'];
  const AFTER={
    cool:['toes','thigh','bend','lunge','yoga','squat','sideLunge','pushup'],
    finish:[['selfie'],['won'],['cheer'],['BAND','dance']],
    rest:[['SNACK','sausage'],['SPAETI','drink'],['GELATO','cone'],['PIZZA','slice'],['DONER','kebab'],['WATER','drink'],['massage'],['massage'],['flat'],['WATER','drink','talk'],['WATER','banana']],
    // Not everybody goes home at once.
    outside:[['deckchair'],['bench'],['WATER','drink','deckchair'],['SNACK','sausage','bench'],['deckchair','read']],
    home:['eat','bed','read','eat','bed'],
    people:['clap','wave','sign','photo','bell']
  };
  // From the first idea to the evening at home. The run has ten kilometres, and something happens on each.
  function round(){
    const weather=pick('weather',WEATHER),choice=(bag,list)=>choose(bag,list,weather),snowy=weather==='winter',fine=weather!=='rain'&&!snowy;
    const start=pick('start',BEFORE.start),light=pick('light',RUN.light).flatMap(what=>['LIGHT','GREEN'].includes(what)&&random()<.35?[what,'ZEBRA']:[what]),stopLate=random()<.3;
    const effort=pick('effort',['HILL','faster','jump','FAR']),middle=[light,effort==='HILL'?['HILL',...(random()<.5?['cheer']:[])]:effort==='FAR'?['FAR']:choice(effort,RUN[effort]),snowy?pick('snow',RUN.snow):['FAR'],choice('photo',RUN.photo),choice('place',RUN.place)];
    for(let i=middle.length;i-->1;){const j=Math.floor(random()*(i+1));[middle[i],middle[j]]=[middle[j],middle[i]]}
    // Water comes in the first half, what follows from it at least two kilometres later.
    const water=choice('water',RUN.water),at=Math.floor(random()*3);
    middle.splice(at,0,water);
    const relief=water.includes('drink')?choice('relief',RUN.relief):choice('place',RUN.place);
    middle.splice(at+3+Math.floor(random()*2),0,relief);
    const kilometres=[['FAR','RUN'],[...choice('easy',RUN.easy)],...middle.slice(0,7).map(what=>[...what]),['talk','GROUP']];
    // Wherever the hero stands, the watch may have been stopped and forgotten, but no more than twice on a run.
    let lapses=2-middle.filter(what=>what.includes('GAP')).length;
    for(const what of kilometres.slice(2,9))if(lapses>0&&HALTS.includes(what.at(-1))&&!what.includes('STOP')&&random()<.3){what.push('STOP','GAP','forgotStart','RECORD');lapses--}
    // A chat makes forgetful, too.
    if(lapses>0&&random()<.4)kilometres[9]=['talk','STOP','GAP','forgotStart','RECORD','GROUP'];
    // Hay to jump over on every run without snow, a ghost on many a run in the dark, and something else in the second half of every other kilometre.
    const hour=pick('hour',['day','morning','day','evening','day']),bright=2+Math.floor(random()*2),late=7+Math.floor(random()*2),spots=[2,3,4,5,6,7,8].filter(i=>kilometres[i+1][0]!=='urgent');
    const add=(i,what)=>{kilometres[i].push('HALF',...what);spots.splice(spots.indexOf(i),1)};
    if(!snowy&&!kilometres.flat().includes('bales'))add(spots[Math.floor(random()*spots.length)],['bales']);
    if(!snowy&&random()<.6)add(spots[Math.floor(random()*spots.length)],[pick('ten',TEN)]);
    if(hour==='evening'&&spots.includes(8)&&random()<.75)add(8,['haunted']);
    for(const i of [...spots]){let what,n=0;do what=choice('extra',RUN.extra);while(kilometres.flat().some(it=>it!=='FAR'&&it!=='HILL'&&what.includes(it))&&n++<20);if(n<20)add(i,what)}
    // Puddles where it rains all day, and a shower now and then where the weather is mixed.
    const dry=[2,3,4,5,6,7,8].filter(i=>!kilometres[i].includes('TUNNEL')&&kilometres[i+1][0]!=='urgent');
    const wetter=()=>kilometres[dry.splice(Math.floor(random()*dry.length),1)[0]];
    if(weather==='rain')for(let i=0;i<2&&dry.length;i++)wetter().push('puddle');
    else if(weather==='mixed'&&random()<.6&&dry.length&&!kilometres.flat().includes('rain'))wetter().push('rain','puddle');
    const broad=[2,3,4,5,6,7,8].filter(i=>kilometres[i+1][0]!=='urgent').sort((a,b)=>a*7%5-b*7%5);broad.splice(0,Math.floor(random()*(broad.length-1)));broad.length=Math.min(2,broad.length);
    // The longer it takes, the more there is to see. Nobody stands around where somebody is in a hurry.
    const about=i=>i<2||kilometres[i+1]?.[0]==='urgent'?[]:broad.includes(i)?i<5?['WIDE']:['PEOPLE','WIDE']:i<5?[i%2?'PEOPLE':'SIGHT']:['PEOPLE','SIGHT'];
    // Whatever the watch has missed is put right at the computer in the evening.
    const missed=start==='forgotStart'||kilometres.some(what=>what.includes('GAP'))||stopLate;
    // On every run, for the sheer joy of it: cartwheels, and somewhere else a somersault or a handstand.
    // Not where a stop has already taken its time.
    const heavy=i=>kilometres[i].filter(what=>['STOP','BARRIER','drink','urgent'].includes(what)).length+(kilometres[i+1]?.[0]==='urgent'?1:0);
    const easy=[2,3,4,5,6,7].map(i=>[heavy(i)+random()*.9,i]).sort((a,b)=>a[0]-b[0]).map(it=>it[1]),flip=random()<.5?1:0,wheel=easy[flip],trick=easy[1-flip],joy=pick('joy',['somersault','handstand','twirl']);
    // No child sells lemonade in the dark.
    kilometres.forEach((what,i)=>{const at=what.indexOf('LEMONADE');if(at>=0&&(hour==='evening'&&i>=late||hour==='morning'&&i<bright))what.splice(at,2,'SIGNPOST','map')});
    // One or two of the stones are not only passed, each in another way.
    const vaults=easy.slice(2).filter(i=>kilometres[i+1]?.[0]!=='urgent').slice(0,1+Math.floor(random()*2));
    // Coffee either before the start or at the finish.
    const early=random()<.5;
    // The way winds into the depth once more, somewhere else than in the middle of something.
    const wind=3+Math.floor(random()*6);
    // Now and then the run begins before sunrise, or it gets dark towards the end.
    return [
      ...(hour==='morning'?['NIGHT']:[]),pick('plan',BEFORE.plan),...(early?['COFFEE']:[]),...(random()<.8?[choice('wear',WEAR)]:[]),...(random()<.4?['SHOES']:[]),...(random()<.6?['load']:[]),...some('warm',BEFORE.warm,3),pick('strong',BEFORE.strong),
      ...(start==='forgotStart'?['START','PEOPLE','forgotStart','RECORD']:[start,'START','RECORD']),{sun:'SUN',rain:'WET',winter:'SNOW',mixed:'RUN'}[weather],
      ...kilometres.flatMap((what,i)=>[...(hour==='evening'&&i===late?['NIGHT']:hour==='morning'&&i===bright?['DAY']:[]),...what,...(i<9?['STONE']:[]),...(vaults.includes(i)?['VAULT']:[]),...(i===wheel?['cartwheel']:i===trick?[joy]:[]),...(i===wind&&kilometres[i+1]?.[0]!=='urgent'&&!what.includes('FAR')?['FAR']:[]),...about(i)]),'LAST','CROWD','sprint',
      ...(stopLate?['FINISH',...pick('finish',AFTER.finish),'forgotStop','STOP']:['FINISH','STOP',...pick('finish',AFTER.finish)]),...(random()<.65?some('cool',AFTER.cool,2):[]),
      // The shower belongs to the finish, everything else comes after it.
      'shower','PEOPLE',...(early?[]:['COFFEE']),...choice('rest',AFTER.rest),...(!fine||random()<.5?['house',...(random()<.5?['kiss']:[]),...(random()<.8?['LAUNDRY']:[]),...(missed?['draw']:[]),pick('home',AFTER.home)]:[...(missed?['draw']:[]),...choice('outside',AFTER.outside)]),'END'
    ].filter((what,i,all)=>what!==all[i-1]).map(what=>what==='forgotStart'?pick('notice',NOTICE):what==='drone'?pick('drones',DRONES):what==='pram'?pick('prams',PRAMS):what);
  }

  // ---- The stage ----
  // One unit is a little more than a pixel. The hero stays at the same place, the world passes.
  const SCALE=1.05,HEIGHT=71,GROUND=2.6,RISE=66;
  let width=600,heroX=250;
  const svg=piece('svg',{'aria-hidden':'true'}),clip=piece('clipPath',{id:'strichlaufFloor'}),world=piece('g',{'clip-path':'url(#strichlaufFloor)'}),ground=piece('path',{fill:'#c3c7d0'}),recorded=piece('g',{}),missing=piece('path',{class:'missed',fill:'#d6006e'}),tipDot=piece('circle',{r:4.2,fill:'#d6006e'});
  const stage=piece('g',{'clip-path':'url(#strichlaufFloor)'}),hero=piece('g',{}),effects=piece('g',{}),body=line('#20242f',3.6),head=piece('circle',{r:5,fill:'#d6006e'});
  clip.append(piece('rect',{x:-50,y:-90,width:4000,height:92.6}));
  hero.append(body,head,effects);stage.append(hero);
  // In front of the hero: a bush to sit behind, a hill to run through.
  const land=piece('g',{});
  world.append(land);
  const front=piece('g',{'clip-path':'url(#strichlaufFloor)'});
  const flakes=piece('g',{opacity:0,fill:'#8fa3d8'});
  for(let i=0;i<46;i++)flakes.append(piece('circle',{r:1+i%3*.35}));
  const drops=piece('path',{opacity:0,stroke:'#6f86dd','stroke-width':1.5,'stroke-linecap':'round',fill:'none'});
  const dark=piece('rect',{x:-50,y:-90,width:4000,height:140,fill:'white',opacity:0}),stars=piece('g',{opacity:0,fill:'#f2c230'}),beam=svgPart('path',{fill:'#ffe873',d:'M4-1 74-17V21Z',opacity:0});
  for(let i=0;i<40;i++)stars.append(piece('circle',{cx:i*61.8%1240,cy:-57+i*23.7%34,r:.6+i%3*.3}));
  hero.prepend(beam);
  // A woolly hat in winter, a cap in the sun.
  const hats=piece('g',{opacity:0}),wool=draw('<path d="M-5.6-1Q-5.8-7.4 0-7.6T5.6-1Z" fill="#3640d6"/><path d="M-5.8-1.2H5.8" stroke="white" stroke-width="2.4" stroke-linecap="round"/><circle cx="0" cy="-9" r="2.2" fill="white" stroke="#3640d6" stroke-width="1"/>',piece('g',{})),cap=draw('<path d="M-5.2-1.4Q-5.4-6.8 0-6.8T5.2-1.4H10.5" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>',piece('g',{}));
  hats.append(wool,cap);hero.append(hats);
  const sun=draw('<circle r="7" fill="#f8d45c"/><path d="M0-11V-14M0 11V14M11 0H14M-11 0H-14M7.8-7.8 9.9-9.900M-7.8 7.8-9.9 9.9M7.8 7.8 9.9 9.9M-7.8-7.8-9.9-9.9" stroke="#f8d45c" stroke-width="2.2" stroke-linecap="round"/>'.replace('.900','.9'),piece('g',{opacity:0}));
  // What passes in front of the sun has the colour of the sky, so that a crescent stays. At the darkest moment only a ring is left.
  const shade=piece('circle',{r:8.4,fill:'white',opacity:0}),ring=svgPart('circle',{r:8.4,fill:'none',stroke:'#ffe873','stroke-width':1.6,opacity:0});
  svg.append(clip,dark,stars,sun,shade,ring,world,ground,recorded,missing,tipDot,stage,front,flakes,drops);strip.append(svg);
  // The beginning takes place left of the strip: over the mark and past whatever stands beside it.
  const prologue=piece('svg',{'aria-hidden':'true',class:'strichlauf-start'}),thread=line('#c3c7d0',3.4*SCALE),threadDot=piece('circle',{r:4.4,fill:'#d6006e'}),letter=line('#20242f',5.2),letterDot=piece('circle',{fill:'#d6006e'});
  prologue.append(thread,letter,letterDot,threadDot);if(logo)strip.before(prologue);

  // ---- Things and people ----
  let things=[],hills=[],X=0,end=0,tip=0,tipOn=1,up=0,upTo=1,now=null,plan=[],record=null,done=[],missed=[],streets=[],region=[],marks=[],lampOn=0,lamp=0,nextFlight=0,ship='starship',eclipse=0,eclipseAt=0,eclipses=0,running=false,gait=FIGS.walk,fig=FIGS.walk,figTime=0,time=0,speed=0,lift=0,mix=1,from=null,pose=poseAt(FIGS.walk,0),grove=0,part='before',visible=true,opening=0,arrived=false,told=[],met=[];
  // Everything that is put up together is one scene. Each has its own ground, together with the way it still walks while it can be seen.
  let scene=0;
  const FAST=40,stays=o=>!o.gone&&!o.land&&!o.grove&&!o.sky&&!o.air&&!o.stone&&!o.act&&Math.abs(o.v)<=FAST;
  const ground_=o=>{
    if(o.shore)return [o.shore[0]-20,o.shore[1]+20];
    if(o.street)return [o.x+o.street[0],o.x+o.street[1]];
    const w=(o.room||o.long||(o.f?30:64))/2,on=o.v*(o.up?9:16);
    return [o.x-w+Math.min(0,on),o.x+w+Math.max(0,on)];
  };
  // The wider the picture, the further apart.
  const space=()=>Math.max(60,Math.min(130,width*.1));
  // Is there still room for one more before the next stone? At the start and at the finish nothing is in the way.
  const roomy=()=>!running||!marks.length||end+430<stoneAt(Math.min(10,told.filter(what=>what==='STONE').length+1));
  const crowd=(from=-heroX,to=width)=>new Set(things.filter(o=>!o.land&&!o.grove&&!o.sky&&!o.stone&&!o.gone&&!o.minor&&o.x>X+from&&o.x<X+to&&o.x<X+width-heroX+(Math.abs(o.v)>FAST?80:0)).map(o=>o.scene)).size;
  // Puts up a scene and moves it on until nothing else stands there. Gives back where it ends.
  const apart=(make,gap)=>{
    const before=new Set(things);scene++;make();
    const mine=things.filter(o=>!before.has(o)&&stays(o));
    if(!mine.length)return 0;
    const lo=Math.min(...mine.map(o=>ground_(o)[0])),hi=Math.max(...mine.map(o=>ground_(o)[1]));let on=0;
    const taken=[...[...before].filter(stays).map(o=>[ground_(o),gap]),...hills.filter(h=>!h.far).map(h=>[[h.x,h.x+h.length],20]),...(marks.length?[1,2,3,4,5,6,7,8,9].map(n=>[[stoneAt(n),stoneAt(n)],14]):[]),...(now?.x>X?[[[now.x-20,now.x+40],20]]:[])];
    for(let i=0,hit;i<60&&(hit=taken.find(([[a,b],g])=>lo+on<b+g&&hi+on>a-g));i++)on=hit[0][1]+hit[1]-lo+.1;
    for(const o of mine){o.x+=on;if(o.shore)o.shore=o.shore.map(x=>x+on)}
    return hi+on;
  };
  const put=(x,html,more={})=>{
    const g=piece('g',{}),thing={x,g,v:0,up:0,scene,src:html,...more};
    draw(html,g);
    if(thing.land||thing.sky)land.append(g);else if(thing.back)land.after(g);else(thing.front?front:world).append(g);
    things.push(thing);
    return thing;
  };
  // What people hold up beside the way, and what the aeroplane pulls behind it: never the same twice in a row.
  const word=(text,size=9,fill='#d6006e',y=-12.8)=>`<text y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}">${text}</text>`;
  const star=(x,y,n)=>`M${Array.from({length:10},(_,i)=>{const a=Math.PI*i/5,d=i%2?n*.45:n;return (x+d*Math.sin(a)).toFixed(1)+' '+(y-d*Math.cos(a)).toFixed(1)}).join('L')}Z`;
  const BOARDS=[word('GO!',10),word('TOP',9,'#3a45d6'),word('10',11),word('BRAVO',5.3,'#3a45d6',-14.1),word('HOPP!',5.5,'#e8602c',-14.1),
    `<path d="${star(0,-15.6,6.5)}" fill="#f2c230" stroke="#20242f" stroke-width="1"/>`,
    '<circle cy="-16" r="6" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><circle cx="-2.1" cy="-17.6" r=".9" fill="#20242f"/><circle cx="2.1" cy="-17.6" r=".9" fill="#20242f"/><path d="M-3-14.800q3 3 6 0" fill="none" stroke="#20242f" stroke-width="1.2" stroke-linecap="round"/>',
    '<path d="M2-22.5-5-15H-.5L-2-9.5 5-17.500H.5Z" fill="#f2c230" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/>',
    '<path d="M-7-17.500H-4V-11H-7ZM-3-11V-17L0-22q3 0 1.5 4.500H6q1.5 0 1 2L5.5-11Z" fill="#3a45d6"/>',
    '<path d="M-8-18H1V-22L8-16 1-10V-14H-8Z" fill="#2f7d4f"/>'];
  const BANNERS=[word('GO! GO!',9),word('10 KM',9.5,'#3a45d6'),word('BRAVO!',9.5,'#e8602c'),`<path d="${star(-13,-15.8,4.2)}${star(0,-15.8,4.2)}${star(13,-15.8,4.2)}" fill="#f2c230" stroke="#20242f" stroke-width=".9"/>`];
  // Posters beside the way, as pale as everything in the background. Pictures only, no brands.
  const pale=(d,rest='')=>`<path d="${d}" fill="#c3c7d0"/>${rest}`,POSTERS=[
    // A shoe, a banana, a cup, an ice cream, a bicycle, a palm on an island, a burger and a guitar.
    pale('M-17-24V-38Q-12-33-6-37L4-29Q16-28 17-24Z','<path d="M-17-22H17" stroke="#8b90a0" stroke-width="2.4"/><path d="M-3-33-6-30M1-30-2-27" stroke="white" stroke-width="1.4"/>'),
    pale('M-14-37Q-10-24 6-25 14-26 16-33 8-28-2-31-10-34-11-39Z'),
    pale('M-10-37H7L5-23H-8Z','<path d="M7-34q7 0 5 5-2 3-6 2" fill="none" stroke="#c3c7d0" stroke-width="2"/><path d="M-5-40q-2-2 0-4M1-40q-2-2 0-4" fill="none" stroke="#c3c7d0" stroke-width="1.5"/>'),
    pale('M-6-31H6L0-20Z','<circle cx="-3.5" cy="-34" r="4.5" fill="#dfe2ea"/><circle cx="3.5" cy="-34" r="4.5" fill="#c3c7d0"/><circle cx="0" cy="-39" r="4.5" fill="#dfe2ea"/>'),
    '<path d="M-10-26-4-35H6L0-26H-10M0-26-5-37M6-35 10-26M4-38H8" fill="none" stroke="#c3c7d0" stroke-width="1.7" stroke-linejoin="round"/><circle cx="-10" cy="-26" r="4.8" fill="none" stroke="#c3c7d0" stroke-width="1.7"/><circle cx="10" cy="-26" r="4.8" fill="none" stroke="#c3c7d0" stroke-width="1.7"/>',
    pale('M-15-21Q0-29 15-21Z','<path d="M0-25Q2-33 0-38" fill="none" stroke="#c3c7d0" stroke-width="2"/><path d="M0-38Q-8-43-11-36M0-38Q8-43 11-36M0-38Q-4-34-6-31M0-38Q4-34 6-31" fill="none" stroke="#c3c7d0" stroke-width="2"/><circle cx="-13" cy="-38" r="3" fill="#dfe2ea"/>'),
    pale('M-12-31Q-11-41 0-41T12-31ZM-12-24H12Q12-20 8-20H-8Q-12-20-12-24Z','<path d="M-14-27.500H14" stroke="#8b90a0" stroke-width="3" stroke-linecap="round"/>'),
    pale('M-14-26q-1-7 5-6 3 1 5-2 4-1 4 3 0 3-2 4-1 7-7 6-5-1-5-5Z','<path d="M-2-31 14-42" stroke="#8b90a0" stroke-width="2.2" stroke-linecap="round"/>')];
  const plane=()=>STORY_THINGS.plane+`<g transform="translate(-26 -31)">${pick('banners',BANNERS)}</g>`;
  const person=(x,name,{left=false,size=1,...more}={})=>{
    const f=FIGS[name],thing=put(x,'',{f,shift:random()*2000,...more}),inner=piece('g',{transform:`scale(${left?-size:size} ${size})`}),extra=piece('g',{});
    if(more.back&&thing.g.previousSibling)things.findLast(o=>o.back&&!o.land&&o!==thing)?.g.after(thing.g);
    thing.body=line('#20242f',3.6);thing.head=piece('circle',{r:5,fill:'#d6006e'});thing.extra=draw(f.floor+(name==='sign'?f.air.replace('</g>',`<g${left?' transform="scale(-1 1)"':''}>${pick('boards',BOARDS)}</g></g>`):f.air),extra);
    thing.inner=inner;inner.append(thing.body,thing.head,extra);thing.g.append(inner);
    return thing;
  };
  // A place where nobody stands, and nobody slow will come along while the hero stays there.
  const free=(x,room=46)=>{
    for(let i=0;i<40;i++){
      const soon=Math.max(0,x-X)/55,near=things.map(o=>[o,o.x+o.v*soon,o.x+o.v*(soon+4)].map((v,k)=>k?v:o)).find(([o,a,b])=>!o.back&&Math.abs(o.v)<40&&x>Math.min(a,b)-room&&x<Math.max(a,b)+room);
      if(near){x=Math.max(near[1],near[2])+room+1;continue}
      if(running&&marks.length&&Math.abs(x-nearest(x))<Math.min(room,60)){x=nearest(x)+Math.min(room,60)+1;continue}
      // Nobody stops on the zebra crossing, on the tracks, on a bridge or on a slope, but behind it.
      const busy=[...things.filter(o=>o.street).map(o=>[o.x+o.street[0],o.x+o.street[1]]),...hills.filter(h=>!h.far).map(h=>[h.x,h.x+h.length])].find(([a,b])=>x>a-30&&x<b+30);
      if(!busy)return x;
      x=busy[1]+31;
    }
    return x;
  };
  // What the one with the green bicycle can do, always several of them and in another order.
  const TRICKS=['wheelie','stoppie','hop','flip','turn','spin'],TAKES={come:6000,ride:500,wheelie:1700,stoppie:1300,hop:1100,flip:1100,turn:3200,spin:1000};
  const behind=(name,v,size=1,back=0)=>person(X-heroX-30-back,name,{v,size});
  const RUNNERS=['runCap','runMusic','runBeard','runBun','runPack','runNumber','runShades','runCurls','runJacket','runBand'],BUILD=[1,.95,1.05,.92,1.02,.98];
  const overtaker=()=>behind(pick('runners',RUNNERS),88+random()*28,pick('build',BUILD)),oncoming=x=>person(x+90,pick('runners',RUNNERS),{v:-42-random()*26,left:true,size:pick('build',BUILD)});
  const ONES={
    // Hand in hand with time enough.
    GRANDPARENTS:x=>{person(x,'grandma',{v:8,size:.93});person(x+23,'grandpa',{v:8})},
    // One plays, one wins on purpose, one falls for it and one keeps a lookout.
    SHELLGAME:x=>{person(x,'decoy',{size:.96});person(x+34,'shellGame');person(x+68,'ponder',{left:true});person(x+104,'lookout',{left:true,size:1.03})},
    // The long distances of the decathlon, all with their numbers on.
    RELAY:()=>{for(let i=0;i<4;i++)behind('runNumber',106+i%2*4,BUILD[i],i*34)},
    PRAMJOG:()=>behind('pramJog',92),
    FIGURESKATER:x=>{put(x+40,STORY_THINGS.ice,{back:true});person(x+40,'iceDancer')},
    // All on one rope, a grown-up in front and one behind.
    KINDERGARTEN:x=>{for(let i=0;i<7;i++){const big=i===0||i===6;person(x+(6-i)*19,big?'nursery':'nurseryKid',{v:13,size:big?1:.6+i%3*.05})}},
    // Three groups of musicians, each on its own.
    DRUMS:x=>{for(const [i,name] of ['drummer','bigDrum','bongo','drummer'].entries())person(x+i*32,name,{left:true,size:[1,1,.95,.9][i]})},
    STRINGS:x=>{for(const [i,name] of ['violin','violin','bass'].entries())person(x+i*31,name,{left:true,size:[.94,1,1][i]})},
    BRASS:x=>{for(let i=0;i<3;i++)person(x+i*30,'trumpet',{left:true,size:[1,.9,1.04][i]})},
    GRILL:x=>{person(x,'cook');put(x+27,STORY_THINGS.grill)},
    TREX:()=>behind('trex',92),WAITER:()=>behind('waiter',96),UNICYCLE:()=>behind('unicycle',104),
    STILTS:x=>person(x+90,'stilts',{v:-24,left:true}),
    BUBBLES:x=>{person(x,'bubbles',{size:.8});person(x+44,'kid',{size:.6,left:true})},
    CHESS:x=>{person(x-22,'think');put(x,STORY_THINGS.chess);person(x+22,'listen',{left:true})},
    PINEAPPLE:()=>behind('pineapple',88),JOGGLER:()=>behind('joggling',84),IRONING:x=>random()<.5?behind('ironing',90):person(x+90,'ironing',{v:-58,left:true}),
    // Two on one tether: who sees runs ahead of who does not, both in step.
    GUIDE:()=>{person(X-heroX-30,'guide',{v:86,shift:0});person(X-heroX-54,'blind',{v:86,shift:0})},
    INFLUENCER:x=>{put(x+34,STORY_THINGS.ringlight);person(x,'influencer')},
    // Umbrellas only when it rains.
    FAMILY:x=>{for(const [i,size] of [1,.6,.94,.52].entries())person(x+i*(raining?31:22),['stroll','strollKid','strollWoman','strollKid'][i]+(raining?'Wet':''),{v:17,size})},
    // The wave goes along the way with the hero.
    LAOLA:x=>{for(let i=0;i<8;i++)person(x+i*18,'ola',{rest:FIGS.listen,busy:0,ola:true,back:true,size:[1,.92,1.04,.7,.96,1,.75,1][i]})},
    BIKETOUR:()=>{for(const [i,size] of [1,.94,1,.9,1,.96,.92].entries())behind(i%3===1?'racer':'cyclist',112+i%2*3,size,i*52)},
    PELOTON:()=>{for(let i=0;i<13;i++)behind('racer',178+i%3*5,1,i*42)},
    BIKEFAMILY:()=>{for(const [i,size] of [1,.62,.55,.95].entries())behind('cyclist',98,size,i*46)},
    PAIR:x=>{person(x-16,'talk');person(x+16,'listen',{left:true})},
    BUS:x=>{put(x-4,STORY_THINGS.bus);person(x+18,'phone',{left:true})},
    // Who is faster comes from behind, who is slower gets overtaken.
    SKATER:x=>random()<.6?person(X-heroX*.8,'skate',{v:135}):person(x+90,'skate',{v:-70,left:true}),
    SKATEBOARD:()=>behind('skateboard',118),SCOOTER:()=>behind('scooter',108,.8),SUPERHERO:()=>behind('hero',125),BANANA:x=>person(x+90,'bananaRunner',{v:-48,left:true}),BACKWARDS:()=>person(X-heroX*.8,'jog',{v:86,left:true,reverse:true}),
    CYCLIST:()=>behind('cyclist',150),WHEELIE:()=>{const it=behind('trick',130);it.act=['come',...some('trick',TRICKS,2+Math.floor(random()*4)).flatMap(what=>random()<.5?[what]:[what,'ride'])];it.at=0;it.face=1},RACE:()=>{for(let i=0;i<5;i++)behind('racer',190+i%2*8,1,i*48)},
    KIDS:x=>{person(x-6,'kid',{size:.68});put(x+4,STORY_THINGS.ball);person(x+58,'kid',{size:.68,left:true})},
    PLAYGROUND:x=>{person(x-10,'swing',{size:.85});put(x+42,STORY_THINGS.slide)},
    // Only in winter.
    SLED:()=>{const it=put(X-heroX-40,STORY_THINGS.sled,{v:128})},
    SNOWBALL:x=>{person(x,'snowball',{shift:0,size:.8});const other=person(x+77,'snowball',{left:true,size:.8,shift:2600});other.extra.replaceChildren();other.extra.moving=[]},
    ICE:x=>{put(x+40,STORY_THINGS.ice,{back:true});person(x+20,'skate',{v:34,back:true,shore:[x-4,x+84]})},
    PENGUINS:x=>put(x+20,STORY_THINGS.penguins,{v:-7}),
    CHASE:()=>[0,26,48].forEach((back,i)=>behind(i%2?'jogWoman':'jog',96,.62,back)),
    // Ordinary runners: some come past from behind, others come the other way, each at a pace of their own.
    OVERTAKER:()=>overtaker(),FASTER:()=>overtaker(),ONCOMING:x=>oncoming(x),TOWARDS:x=>oncoming(x),
    // The running group, this time the other way.
    TEAM:x=>{for(const [i,name] of ['jog','jogWoman','jog','jogWoman','jog'].entries())person(x+80+i*34,name,{v:-60,left:true,size:[1,.94,1.04,.88,1][i]})},
    BAND:x=>{person(x-14,'drummer',{left:true});person(x+18,'trumpet',{left:true})},
    CROWD:x=>{
      put(x+30,STORY_THINGS.barrier,{crowd:true});
      for(const [i,name] of ['clap','sign','bell'].entries())person(x+4+i*26,name,{left:i>0,size:i===1&&random()<.5?.75:1,crowd:true});
    },
    RUNNER:()=>overtaker(),
    JOGGER:x=>oncoming(x)
  };
  const ON_FOOT=['grandpa','grandma',...RUNNERS,'trex','waiter','nursery','nurseryKid','pineapple','joggling','ironing','blind','guide','stroll','strollWoman','strollKid','jog','jogWoman','run','sprint','bananaRunner','hero','hike'];
  const PACE={pramTwin:14,pramDog:12,handcart:13,phoneWalk:15,pram:14,dog:12,hike:13,poles:18,rollator:7,astronaut:16},FACING=['yoyo','wave','clap','sign','bell','juggler','balloons','hoop','trumpet','lifter','rope','farmer','cheer','photo','map','listen'];
  // How fast a sight moves, to the left with a minus. Vehicles come from behind or towards the hero.
  const DRIVE={camper:135,suv:195,slurry:88,motorbike:235,simson:112,car:210,omnibus:125,caravan:150,truck:140,fire:260,tractor:84},ROAM={boars:13,hedgehog:4,ducks:11,goose:15,rabbit:85,fox:-60,snail:1.5,turtle:1.2,mower:7,polar:9,frog:9,hotAir:-9,plane:55};
  const mirrored=html=>'<g transform="scale(-1 1)">'+html+'</g>';
  // Whoever throws and whoever measures, with the same clock.
  const throwing=(x,name,far)=>{person(x+12,name,{shift:0});person(x+12+far,'judge',{left:true,shift:0});return far+60};
  const SIGHTS={
    WINDSURFER:x=>{put(x+110,STORY_THINGS.sea,{back:true,room:190});person(x+40,'windsurfer',{v:34,back:true,shore:[x+38,x+178]});return 230},
    SHOTPUT:x=>throwing(x,'shotPut',98),DISCUS:x=>throwing(x,'discus',128),JAVELIN:x=>throwing(x,'javelin',146),
    BANK:x=>{put(x+30,STORY_THINGS.bank,{room:80});return 120},
    // Out come the notes.
    ATM:x=>{put(x+34,STORY_THINGS.atm);person(x+6,'reach');return 90},
    WORKSHOP:x=>{put(x+46,STORY_THINGS.workshop,{back:true,room:100});person(x+46,'mechanic',{size:.88});return 150},
    RADAR:x=>{put(x+16,STORY_THINGS.radar,{age:0,trap:true});person(x+46,'officer',{left:true});return 110},
    GAS:x=>{put(x+60,STORY_THINGS.gasstation,{back:true,room:130});person(x+30,'reach');return 170},
    RECYCLING:x=>{person(x,'toss');put(x+66,STORY_THINGS.recycling,{room:110});return 170},
    CAMPING:x=>{put(x+50,STORY_THINGS.awning,{back:true,room:100});person(x+100,'deckchair');return 160},
    // Only when it is dark: a bin is burning, and help is there already.
    NIGHTCALL:x=>{put(x+48,STORY_THINGS.nightcall,{back:true,room:110,name:'nightcall'});person(x+110,'fireman');return 220},
    SPRINTSTART:x=>{person(x,'starter');for(const i of [0,1]){put(x+36+i*42,STORY_THINGS.startblock,{back:true});person(x+36+i*42,'blocks',{shift:0,sprint:{at:0,wait:850+i*140,stage:0}})}return 150},
    LEMONADE:x=>{put(x+20,STORY_THINGS.lemonade);person(x+19,'kid',{size:.7,back:true});return 100},
    FIBRE:x=>{put(x+50,STORY_THINGS.fibre,{room:140});person(x+58,'worker',{back:true});put(x+140,STORY_THINGS.fence);return 190},
    SURFER:x=>{put(x+110,STORY_THINGS.sea,{back:true,room:190});person(x+40,'surfer',{v:34,back:true,shore:[x+34,x+186]});return 230},
    KITESURFER:x=>{put(x+110,STORY_THINGS.sea,{back:true,room:190});person(x+40,'kitesurfer',{v:34,back:true,shore:[x+34,x+170]});return 230},
    // Nothing moves on the road behind.
    JAM:x=>{put(x+100,STORY_THINGS.jam,{back:true,room:216});return 230},
    // Only a dent: a warning triangle, and the two of them swap addresses.
    CRASH:x=>{put(x+50,STORY_THINGS.crash,{back:true,room:140});person(x+42,'note');person(x+66,'listen',{left:true});return 180},
    WORKS:x=>{put(x-26,STORY_THINGS.fence);person(x+6,'worker');put(x+58,STORY_THINGS.digger);return 170},
    SNOWMOBILE:()=>{put(X-heroX-50,STORY_THINGS.snowmobile,{v:165,long:80});return 30},GROOMER:x=>{put(x+100,STORY_THINGS.groomer,{v:-26,ride:true,back:true,long:120});return 150},
    POLAR:x=>{put(x+30,STORY_THINGS.polar,{v:9,back:true});return 110},
    GHOST:x=>{put(x+30,STORY_THINGS.ghost,{v:-14});return 60},GHOSTS:x=>{put(x+20,STORY_THINGS.ghosts,{v:-9,back:true});return 110},
    BROKEN:x=>{put(x+16,STORY_THINGS.tractor);put(x+16,STORY_THINGS.smoke);person(x-28,'farmer');return 120},
    PENGUINS:x=>{ONES.PENGUINS(x);return 90},IGLOO:x=>{put(x+16,STORY_THINGS.igloo);return 80},PLOUGH:()=>{put(X-heroX-60,STORY_THINGS.plough,{v:118,ride:true,back:true});return 30},MULLED:x=>{put(x+20,STORY_THINGS.mulled);return 90},SNOWMAN:x=>{put(x,STORY_THINGS.snowman);return 60},XMAS:x=>{put(x+8,STORY_THINGS.xmas);return 80},
    KAYAK:x=>{put(x+110,STORY_THINGS.stream,{back:true,room:140});person(x+30,'kayak',{v:34,back:true,shore:[x+8,x+212]});return 270},
    ufo:x=>{put(x+20,`<g data-do="lifted">${STORY_THINGS.sheep}</g>${STORY_THINGS.ufo}`,{back:true,age:0,lives:true});return 110},
    FRISBEE:x=>{person(x,'frisbee',{shift:0});const other=person(x+96,'frisbee',{left:true,shift:2600});other.extra.replaceChildren();other.extra.moving=[];return 150},
    DEMO:x=>{for(let i=0;i<4;i++)person(x+i*27,i===3?'drummer':'protest',{v:-13,left:true});return 150},
    WEDDING:x=>{put(x+4,STORY_THINGS.church,{back:true});person(x+46,'bride');person(x+76,'groom',{left:true});put(x+61,STORY_THINGS.heart);return 150},
    BEER:x=>{put(x+24,STORY_THINGS.chestnut,{back:true});person(x,'toast');put(x+24,STORY_THINGS.beer);person(x+48,'toast',{left:true});return 130},
    FAIR:x=>{put(x+12,STORY_THINGS.ferris,{back:true});put(x+58,STORY_THINGS.stall,{back:true});person(x+92,'balloons',{left:true});return 170},
    ROCK:x=>{put(x+10,STORY_THINGS.rock,{back:true});person(x-1,'climber',{back:true});return 130}
  };
  // What needs a lot of room gets it twice on every run.
  const WIDE=['BANK','WORKSHOP','GAS','RECYCLING','CAMPING','SHOTPUT','DISCUS','JAVELIN','SPRINTSTART','WINDSURFER','FIBRE','SURFER','KITESURFER','JAM','CRASH','KAYAK','FAIR','DEMO','FRISBEE','BEER','ROCK','WORKS','BROKEN','POLAR','GROOMER','IGLOO','yeti','MULLED'];
  const sight=(x,wide)=>{
    const name=wide&&!night?fitting('wide',WIDE):night?met.includes('GHOSTS')||halting()?fitting('dark',RUN.dark):'GHOSTS':fitting('sights',RUN.sights);
    met.push(name);
    if(SIGHTS[name])return SIGHTS[name](x);
    const html=name==='plane'?plane():STORY_THINGS[name];
    if(DRIVE[name]){
      const left=random()<.4;
      put(left?x+110:X-heroX-60,left?mirrored(html):html,{name,v:left?-DRIVE[name]*.6:DRIVE[name],ride:true,back:true,long:120});
      return 30;
    }
    const v=ROAM[name]||0;
    put(v>50?X-heroX-40:x,v<-20||name==='cow'&&random()<.5?mirrored(html):html,{name,v,ride:!!v,back:true,air:['plane','hotAir'].includes(name),...(name==='plane'&&{fly:true,hold:true,up:1})});
    return 95;
  };
  // Nobody sunbathes or paints in the dark.
  const DAYLIGHT=['RECYCLING','CAMPING','SHOTPUT','DISCUS','JAVELIN','SPRINTSTART','RELAY','LEMONADE','WINDSURFER','SHELLGAME','yoyo','KINDERGARTEN','SURFER','KITESURFER','BUBBLES','CHESS','mower','deckchair','kite','painter','gardener','PLAYGROUND','KIDS','balloons','read'];
  // Nothing comes twice on the same run, least of all the big scenes. Only small things may, when there is nothing else left.
  const BIG=new Set(['bank','atm','workshop','radar','gas','firehouse','recycling','woodpile','camping','easterwell','camper','suv','slurry','spaeti','nightcall','shotput','discus','javelin','sprintstart','relay','motorbike','simson','lemonade','grandparents','shellgame','yoyo','pramtwin','pramdog','handcart','pramjog','figureskater','windsurfer','fibre','turtle','pair','bus','kindergarten','drums','strings','brass','grill','trex','waiter','unicycle','stilts','bubbles','chess','surfer','kitesurfer','jam','crash','yeti','mower','pineapple','joggler','ironing','guide','influencer','family','laola','biketour','peloton','bikefamily','polar','snowmobile','groomer','gelato','demo','wedding','beer','fair','works','broken','team','chase','race','band','crowd','ufo','castle','fire','lighthouse','snack','pizza','doner','xmas','snowman','igloo','plough','mulled','playground','rock','superhero','astronaut','banana','tent','kayak','frisbee','wheelie','rainbow','ghost','ghosts']);
  const before_=what=>{what=what.toLowerCase();return [...met,...told,...plan].some(it=>it.toLowerCase()===what)};
  // No more than three wait at the lights or at the barrier. That is why groups do not even set out shortly before, nor anybody else when there are enough.
  const GROUPS=new Set(['RELAY','GRANDPARENTS','KINDERGARTEN','GUIDE','RACE','CHASE','TEAM','FAMILY','BIKETOUR','PELOTON','BIKEFAMILY','DEMO','PENGUINS','GHOSTS','KAYAK']),HALTING=['LIGHT','RED','CROSSING','BARRIER'];
  const onTheMove=o=>!o.sky&&!o.air&&!o.land&&!o.shore&&!o.gone&&(o.act||Math.abs(o.v)>3);
  const halting=()=>red||HALTING.includes(plan[0])&&(now?.pass??0)-X<900||HALTING.includes(plan[1]);
  const moves=name=>GROUPS.has(name)||name in PACE||name in DRIVE||name in ROAM&&!['plane','hotAir'].includes(name)||/^(RELAY|PRAMJOG|TREX|WAITER|UNICYCLE|STILTS|PINEAPPLE|JOGGLER|IRONING|RUNNER|JOGGER|OVERTAKER|FASTER|ONCOMING|TOWARDS|BACKWARDS|SKATER|SKATEBOARD|SCOOTER|SUPERHERO|BANANA|CYCLIST|WHEELIE|SLED|PLOUGH|SNOWMOBILE|GROOMER|POLAR|GHOST)$/.test(name);
  const tooMany=name=>halting()&&(GROUPS.has(name)||moves(name)&&things.filter(onTheMove).length>1);
  // Only whoever rushes past has to wait until there is less going on. Who is slow gets ground of its own.
  const SLOW=new Set([...Object.keys(PACE),...Object.keys(ROAM).filter(name=>Math.abs(ROAM[name])<=FAST),'KINDERGARTEN','GRANDPARENTS','FAMILY','STILTS','PENGUINS','POLAR','GHOST','GHOSTS','DEMO','KAYAK','GROOMER']);
  const rushes=(name,lax)=>{
    if(!moves(name)||SLOW.has(name))return false;
    const quick=things.filter(o=>Math.abs(o.v)>FAST&&!o.sky&&!o.air&&!o.gone&&!o.shore&&o.x<X+width-heroX);
    // A vehicle is gone again at once, so it only minds other vehicles.
    if(DRIVE[name])return crowd()>2||quick.some(o=>o.long);
    return crowd(-heroX*.6)>2||new Set(quick.map(o=>o.scene)).size>(lax&&!quick.some(o=>o.x<X+width*.42)?1:0);
  };
  const fitting=(bag,list)=>{
    const now_=raining&&weather==='mixed'?'rain':weather,later=[],lax=random()<.07;let name,n=0;
    for(;;){
      name=choose(bag,list,now_);
      // Not now, but it keeps its turn.
      if(tooMany(name)||rushes(name,lax)||night&&DAYLIGHT.includes(name)){if(!later.includes(name))later.push(name);continue}
      if((before_(name)||resting.has(name)&&bag!=='wide')&&(n++<60||n<400&&(BIG.has(name.toLowerCase())||resting.has(name))))continue;
      break;
    }
    const left=bags.get(bag);for(const it of later)if(!left.includes(it))left.push(it);
    return name;
  };
  const somebody=x=>{const name=fitting('people '+part,{before:BEFORE,run:RUN,after:AFTER}[part].people);met.push(name);if(ONES[name])ONES[name](x);else person(x,name,{v:PACE[name]||0,left:FACING.includes(name)})};
  // Height above the ground, the slope and the size: a hill has straight sides, a bridge is an arch, and now and then the way leads into the distance and back.
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const BEND=[150,230];
  const heightAt=x=>{
    for(const h of hills){
      const d=x-h.x;
      if(d<=0||d>=h.length)continue;
      if(h.bridge)return [17*Math.sin(d/h.length*Math.PI),0,1];
      if(h.far){
        // From one depth to the next in waves, nowhere straight.
        const all=[1,...h.far,1],i=Math.min(all.length-2,Math.floor(d/h.bend)),q=(1-Math.cos((d/h.bend-i)*Math.PI))/2,size=all[i]+(all[i+1]-all[i])*q;
        return [Math.max(0,1-size)*43,0,size];
      }
      if(d<56)return [d*.3,1,1];
      if(d<86)return [16.8,0,1];
      return [(h.length-d)*.3,-1,1];
    }
    return [0,0,1];
  };

  // ---- The next event ----
  const ahead=()=>(width-heroX)*.78;
  const RUSH={twirl:1250,droneParcel:7000,droneDrink:7000,droneParty:7000,pramTwin:6000,pramJog:6000,pramDog:6000,rain:4200,music:4600,cup:3200,chased:3600,haunted:4200,sprint:2600,withDog:6500,pram:6000,cartwheel:1300,somersault:900,limp:5200,pressRunning:2600,drone:7000},OVER={longJump:[-44,48],highJump:[-36,62],poleVault:[-62,64],leapfrog:[-38,38],salto:[-38,38],splitLeap:[-38,38],twirl:[-38,38],puddle:[-32,16],log:[-40,13],barrier:[-50,16],bales:[-46,16],trip:[-6,26]},LONG=['behindTree','think','draw','load','read'];
  const pace=()=>running?random()<.35?FIGS.run:FIGS.jog:FIGS.walk;
  // Every kilometre is equally long and takes about as long as the others. The stones stand where they belong, and everything else makes room for them.
  const KILOMETRE=2200,LAP=45;
  const stoneAt=n=>marks[0]+KILOMETRE*n,nearest=x=>stoneAt(Math.max(1,Math.min(9,Math.round((x-marks[0])/KILOMETRE))));
  let lap=0,lapTime=0,laps=[];
  // The watch beside the story shows what has been recorded, eight times as fast: 45 seconds are a kilometre in six minutes. Stopped it is pink.
  const [far_,clock]=watch?.children||[];
  let run=0,seconds=0,lost=false,repaired=false,shownWatch='';
  function count(dt){
    if(told.at(-1)==='draw'&&part==='after'&&now?.t>2000)repaired=true;
    if(record||lost){run+=speed*dt/1000/KILOMETRE;seconds+=dt/1000*360/LAP}
  }
  function showWatch(){
    const [value,taken]=repaired?[10,3600]:[run,seconds],two=n=>String(Math.floor(n)).padStart(2,'0');
    // The stones count miles where miles are shown, so it is ten of them then. The time follows the unit, also when it is changed on the way.
    const time_=taken*(units()==='mi'?1.61:1);
    const h=Math.floor(time_/3600),text=[value.toLocaleString(language(),{minimumFractionDigits:2,maximumFractionDigits:2})+' '+units(),(h?h+':'+two(time_/60%60):Math.floor(time_/60))+':'+two(time_%60),running&&!record&&!lost].join('|');
    if(text===shownWatch)return;
    shownWatch=text;
    if(!watch)return;
    const parts=text.split('|');far_.textContent=parts[0];clock.textContent=parts[1];watch.classList.toggle('paused',parts[2]==='true');
  }
  function setStones(){
    while(running&&marks.length&&marks.length<10&&stoneAt(marks.length)<X+ahead()+40){
      const s=put(stoneAt(marks.length),STORY_THINGS.stone),n=piece('text',{y:-6,'text-anchor':'middle','font-size':9,'font-weight':700,fill:'#20242f'});
      n.textContent=marks.length;s.stone=true;s.g.append(n);marks.push(s.x);
    }
  }
  // Whatever would stand where a stone belongs comes behind it.
  const makeRoom=length=>{
    if(!running||!marks.length)return;
    for(let n=1;n<10;n++)if(end<stoneAt(n)+34&&end+length>stoneAt(n)-34)end=stoneAt(n)+36;
  };
  // How fast the hero has to be to get to the next stone in time. Whoever stood around for long has to hurry.
  function timing(dt){
    const n=Math.max(0,Math.min(9,Math.floor((X-marks[0])/KILOMETRE)));
    if(n!==lap){laps.push(lapTime/1000);lap=n;lapTime=0}
    lapTime+=dt;
    return Math.max(46,Math.min(122,(stoneAt(n+1)-X)/Math.max(4,LAP-1.5-lapTime/1000)));
  }
  // The way is closed, but only at the top: there is room to roll through below the beam.
  const closure=long=>`<path d="M0 1V-38M${long} 1V-38M-7 1H7M${long-7} 1H${long+7}" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/><path d="M-4-39H${long+4}V-30H-4Z" fill="white"/><path d="${Array.from({length:Math.floor((long-2)/14)},(_,i)=>`M${i*14-2}-30l6-9h7l-6 9Z`).join('')}" fill="#d21f2b"/><path d="M-4-39H${long+4}V-30H-4Z" fill="none" stroke="#20242f" stroke-width="1.7" stroke-linejoin="round"/><circle data-do="pulse" data-p="0" cx="0" cy="-42" r="3" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><circle data-do="pulse" data-p=".5" cx="${long}" cy="-42" r="3" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/>`;
  // Where something is eaten or drunk there is a bin.
  const LITTER=['lemonade','water','snack','pizza','doner','gelato'];
  const place=(name,room=60,more)=>{makeRoom(room+56);const x=spot=end+room/2;put(x,STORY_THINGS[name],more);end+=room;if(LITTER.includes(name)){put(x+68,STORY_THINGS.bin,{back:true,minor:true});end+=36}return x};
  function setLight(thing,on){for(const e of thing.g.querySelectorAll('[data-light]'))e.style.opacity=on.includes(e.dataset.light)?1:.22}
  function setArm(thing,open){const e=thing.g.querySelector('[data-arm]'),[x,y]=e.dataset.arm.split(',');e.setAttribute('transform',`translate(${x} ${y}) rotate(${(-78*open).toFixed(1)})`)}
  // While it is red everybody waits, from both sides, one behind the other.
  let red=null;
  const lights=()=>{end+=110;makeRoom(190);const x=place('light',34),light=things.at(-1);setLight(light,['red']);zebra=place('zebra',76,{back:true,street:[-38,38]});red={left:x-24,right:zebra+46};return [x-24,light]};
  const turnGreen=(light,t)=>{setLight(light,t<2300?['red']:t<2900?['red','amber']:['green']);if(t>=2900)red=null};
  function wait(dt){
    for(const it of things)it.held=false;
    if(red){
      // Whoever comes fourth does not come at all.
      const near=things.filter(o=>onTheMove(o)&&(o.act||o.v>0?o.x<red.left+20:o.x>red.right-34)).map(o=>[o,o.act||o.v>0?red.left-o.x:o.x-red.right]).sort((a,b)=>a[1]-b[1]);
      for(const [it] of near.slice(3))it.gone=true;
    }
    if(red)for(const side of [1,-1]){
      let line=side>0?red.left-14:red.right;
      for(const it of things.filter(o=>onTheMove(o)&&(o.act?9:o.v)*side>3&&(o.x-line)*side<34).sort((a,b)=>(b.x-a.x)*side)){
        const half=(it.long||(!it.f?70:ON_FOOT.includes(it.f.name)?30:52))/2,spot=line-side*half;
        it.held=(it.x-spot)*side>=-1;line=spot-side*(half+4);
      }
    }
    // Whoever strolls along stops in front of others instead of walking into them, and a group stops together.
    const calm_=things.filter(o=>stays(o)&&!o.gone),strolling=calm_.filter(o=>o.f&&!o.hold&&Math.abs(o.v)>3),full=new Set();
    for(const o of strolling)if(!full.has(o.scene)&&calm_.some(q=>{const d=(q.x-o.x)*Math.sign(o.v);return q.scene!==o.scene&&!q.minor&&d>0&&d<(q.f?32:46)}))full.add(o.scene);
    for(const o of strolling)o.rests=full.has(o.scene);
    // Who waits stands still, legs and wheels too.
    for(const it of things)if(it.held||it.rests||it.calm){if(it.held||it.rests)it.shift=(it.shift||0)-dt;it.calm=toward(it.calm||0,it.held||it.rests?1:0,dt/300)}
  }

  const clear=(x,length)=>{things=things.filter(it=>{const gone=it.back&&!it.up&&it.x>x-20&&it.x<x+length+20;if(gone)it.g.remove();return !gone})};
  let spot=0,waiting=null,zebra=0,snowing=0,snow=0,raining=0,wet=0,weather='mixed',sunny=0,hatOn=0,night=0,dusk=0,shown=-1;
  // A level crossing: the barrier is down, the train comes and goes, the barrier opens.
  let gate=null,train=null;
  const barrier=()=>{
    end+=110;makeRoom(220);const x=place('crossing',64,{street:[-20,62]});red={left:x-30,right:x+74};
    gate=things.at(-1);train=put(x+40,STORY_THINGS.train,{up:0,hold:true,back:true});setArm(gate,0);
    // Whatever comes next stands well behind the barrier.
    end+=70;
    return x;
  };
  const passing=since=>t=>{t+=since;const q=Math.max(0,Math.min(1,(t-900)/700,(3300-t)/500));train.up=q;train.shake=q>.9?Math.sin(t/28)*.7:0;setArm(gate,Math.max(0,Math.min(1,(t-3700)/700)));if(t>4200)red=null};
  const dressing=name=>{
    const x=free(X+80,90),box=put(x+36,STORY_THINGS[name],{age:0,back:true});end=Math.max(end,x+100);
    now={stop:FIGS.reach,x,ms:4000,during(t){box.age=t;if(t>3100)become(FIGS.cheer,fig!==FIGS.cheer)}};
  };
  const discipline=(what,how,long)=>{makeRoom(long+40);const x=end+70;put(x,STORY_THINGS[what]);end=x+long-60;now={over:FIGS[how],x:x+(how==='longJump'?40:0),range:OVER[how]}};
  const pane=(who,what)=>{
    makeRoom(150);const x=end+50,first=person(x-22,who,{back:true}),glass=put(x,STORY_THINGS[what],{front:true,age:0}),second=person(x+22,who,{left:true});
    end=x+80;return [x,glass,first,second];
  };
  const EVENTS={
    PEOPLE(){if(!roomy())return;makeRoom(110);end=Math.max(end+40,apart(()=>somebody(end+20),space())+70)},
    RUN(){now={pass:X+520,then(){}}},
    BAND(){makeRoom(110);spot=end+20;ONES.BAND(spot);end+=80},
    WIDE(){if(!roomy()){now={pass:X+20,then(){}};return}makeRoom(330);end=Math.max(end+30,apart(()=>sight(end+30,true),space())+70)},
    SIGHT(){if(!roomy())return;makeRoom(130);end=Math.max(end+30,apart(()=>sight(end+30),space())+70)},
    // The couple stands in front of the church, so that there is a picture to take.
    WEDDING(){makeRoom(170);spot=end+50;person(spot,'bride');person(spot+30,'groom',{left:true});put(spot+15,STORY_THINGS.heart);put(spot+74,STORY_THINGS.church,{back:true});end+=180},
    XMAS(){makeRoom(90);put(end+30,STORY_THINGS.xmas);end+=78},
    SNOWMAN(){makeRoom(70);put(end+20,STORY_THINGS.snowman);end+=70},
    CROWD(){makeRoom(130);ONES.CROWD(end+16);end+=120},
    // The kilometre goes on until its stone, however little has happened in it, and the second half begins in the middle.
    STONE(){EVENTS.until(told.filter(what=>what==='STONE').length)},
    HALF(){EVENTS.until(told.filter(what=>what==='STONE').length+.5)},
    // Those at the finish stand close to it.
    LAST(){end=Math.max(end,stoneAt(10)-160);now={pass:stoneAt(10)-ahead()-170,then(){}}},
    until(n){end=Math.max(end,stoneAt(n)-30);now={pass:stoneAt(n)-ahead(),then(){}}},
    START(){const x=place('start',20);marks=[x];now={pass:x,then(){running=true;part='run';gait=FIGS.jog}}},
    RECORD(){record={a:X}},
    STOP(){if(record)done.push({a:record.a,b:X});record=null},
    // It rains and snows only on the way. Whoever has arrived stays dry, and so does the home.
    FINISH(){snowing=raining=0;end=Math.max(end,marks[0]+KILOMETRE*10-15);const x=place('finish',30);
      // The landscape stays behind: from here on only what happens at the finish counts.
      things=things.filter(it=>{const later=it.land&&it.x>x-90&&!it.up;if(later)it.g.remove();return !later});
      const sign=things.at(-1);
      // And nobody from the way comes along, except for those who have been waiting at the line.
      for(const it of things)if(!it.crowd&&it!==sign){it.way_=true;if(it.x>x-50)it.gone=true}
      now={pass:x,then(){for(const it of things)if(it.land||it.way_)it.gone=true;laps.push(lapTime/1000);running=false;part='after';gait=FIGS.walk}}},
    HILL(){makeRoom(176);const x=end+10,length=142;hills.push({x,length});now={pass:x+length+6,then(){}};end=x+length+24},
    BRIDGE(){makeRoom(144);const x=end+10,length=110;hills.push({x,length,bridge:true});clear(x,length);put(x+length/2,STORY_THINGS.river,{flat:true});now={pass:x+length+6,then(){}};end=x+length+24},
    // In on one side, out on the other. No satellites in there: the watch loses the way, and the blue line gets a gap.
    TUNNEL(){
      makeRoom(240);
      const x=end+110;
      clear(x-110,220);put(x,STORY_THINGS.mouth,{back:true,wide:true});put(x,STORY_THINGS.hill,{front:true,wide:true});end=x+130;
      // The lamp on the head goes on before it gets dark, and off again a little after the end.
      now={pass:x-92,then(){lampOn=1;now={pass:x-68,then(){lost=!!record;EVENTS.STOP();now={pass:x+68,then(){lost=false;EVENTS.RECORD();now={pass:x+165,then(){lampOn=0}}}}}}}};
    },
    // Red: running on the spot. Green comes when it wants to.
    LIGHT(){const [x,light]=lights();now={stop:FIGS.jog,x,ms:3600,during:t=>turnGreen(light,t)}},
    // The same in two steps, with the watch in between.
    RED(){const [x,light]=lights();now={stop:FIGS.press,x,ms:1600};waiting=light},
    GREEN(){const light=waiting;now={stop:FIGS.jog,x:X,ms:3000,during:t=>turnGreen(light,t+600)}},
    // Too good a chance to miss, now and then: a cartwheel right over the zebra crossing.
    ZEBRA(){now={rush:FIGS.cartwheel,x:zebra-46,ms:RUSH.cartwheel}},
    CROSSING(){const x=barrier();now={stop:FIGS.watch,x:x-30,ms:4600,during:passing(0)}},
    // The same in two steps: first the watch is stopped, then the train gets a wave.
    BARRIER(){const x=barrier();now={stop:FIGS.press,x:x-30,ms:1500}},
    TRAIN(){now={stop:FIGS.wave,x:X,ms:4600,during:passing(300)}},
    // Getting changed happens behind closed doors, and not everything fits.
    WARDROBE(){const x=free(X+80,90),box=put(x,STORY_THINGS.wardrobe,{age:0,back:true});end=Math.max(end,x+100);now={stop:FIGS.listen,x,ms:4600,during(t){visible=t<350||t>3900;box.age=t;box.shake=t>500&&t<3700&&t%700<420?Math.sin(t/26)*1.6:0}}},
    // The cup fills, then it is drunk.
    COFFEE(){const x=free(X+80,90),bar=put(x+32,STORY_THINGS.espresso,{age:0});end=Math.max(end,x+90);now={stop:FIGS.press,x,ms:6400,during(t){bar.age=t;if(t>900)become(t<2700?FIGS.listen:FIGS.coffee,t>=2700&&fig!==FIGS.coffee)}}},
    // What has been worn goes into the washing machine, gets spun and comes out clean into the basket.
    LAUNDRY(){
      const x=free(X+80,90),box=put(x+38,STORY_THINGS.washer,{age:0});put(x+82,STORY_THINGS.basket);end=Math.max(end,x+140);
      now={stop:FIGS.toss,x,ms:8400,during(t){box.age=t;box.shake=t>2600&&t<5000?Math.sin(t/19)*1.3:0;if(t>2300)become(t>7600?FIGS.cheer:FIGS.listen)}};
    },
    // From the chair, out of the basket or off the line.
    CHAIR(){dressing('chair')},HAMPER(){dressing('hamper')},LINE(){dressing('line')},
    // Two pairs are tried on and go back, the third one it is.
    SHOES(){
      const x=free(X+80,90),box=put(x+36,STORY_THINGS.shoes,{age:0,back:true,street:[-28,28]});end=Math.max(end,x+100);
      now={stop:FIGS.reach,x,ms:5000,during(t){box.age=t;const f=t>4300?FIGS.cheer:t>1200&&t<2000||t>2600&&t<3400?FIGS.ponder:FIGS.reach;become(f,fig!==f)}};
    },
    // A jump over whoever sits on the way.
    LEAP(){
      const who=choose('leap',LEAPS,weather),f=FIGS[pick('jumps',JUMPS)];met.push(who);
      makeRoom(120);const x=end+40;put(x,STORY_THINGS[who]);end=x+70;now={over:f,x,range:OVER[f.name]};
    },
    // Over the kilometre stone, or onto it.
    VAULT(){
      const x=stoneAt(told.filter(what=>what==='STONE').length),how=pick('vault',VAULTS);met.push('VAULT-'+how);
      now=how==='statue'?{stop:FIGS.statue,x,ms:2600,hop:true}:{over:FIGS[how],x,range:OVER[how]};
    },
    // Into the sand, over the bar and over three hurdles.
    LONGJUMP(){discipline('sandpit','longJump',170)},HIGHJUMP(){discipline('highbar','highJump',150)},POLEVAULT(){discipline('vaultbar','poleVault',150)},
    HURDLES(){makeRoom(290);const x=end+40;for(const i of [0,1,2])put(x+i*82,STORY_THINGS.hurdle);end=x+240;now={over:FIGS.bales,x,range:OVER.bales,more:2,gap:82}},
    // Straight through the pane, or below it.
    PANE(){
      const [x,glass,...men]=pane('glazier','pane');
      now={over:FIGS.burst,x,range:[-38,24],hit(){glass.lives=true;glass.age=1;for(const man of men)man.f=FIGS.glazierGone}};
    },
    PANEROLL(){const [x]=pane('glazierHigh','paneHigh');now={rush:FIGS.somersault,x:x-22,ms:RUSH.somersault}},
    // Below the old bridge. Its pillars stand in front.
    UNDERPASS(){makeRoom(230);const x=end+95;clear(x-84,168);put(x,STORY_THINGS.underpass,{front:true,wide:true,street:[-80,80],name:'underpass'});end=x+115;now={pass:x+86,then(){}}},
    TOILET(){const x=free(X+110,125),hut=put(x,STORY_THINGS.toilet);end=Math.max(end,x+150);now={stop:FIGS.listen,x,ms:4200,during(t){visible=t<500||t>3500;hut.shake=t>900&&t<3000&&t%900<350?Math.sin(t/30):0}}},
    // Into the distance, where everything gets smaller and higher up, or towards the reader, where it gets bigger.
    FAR(){
      const x=end+10,first=!told.slice(0,-1).includes('FAR'),far=first?pick('gentle',GENTLE):pick('depth',DEPTHS),bend=BEND[0]+random()*(BEND[1]-BEND[0]),length=(far.length+1)*bend;
      hills.push({x,length,far,bend});
      for(let d=150;d<length-110;d+=130)if(!things.some(o=>o.land&&Math.abs(o.x-x-d)<o.half+44))put(x+d,STORY_THINGS[weather==='winter'?pick('white',['pine','pine','tree']):pick('grove',['tree','bush','pine','shrubs','tree','broom'])],{back:true,grove:true});
      now={pass:x+length+6,then(){}};end=x+length+24;
    },
    // Off without the watch. It takes a while until that is noticed.
    GAP(){now={pass:X+240,then(){}}},
    SNOW(){snowing=Infinity},WET(){raining=Infinity},SUN(){sunny=.01},
    SLED(){ONES.SLED();end+=30},
    NIGHT(){night=1},
    DAY(){night=0},
    SKIER(){person(X-heroX*.8,'ski',{v:112});person(end+70,'ski',{v:-46,left:true});end+=60;now={pass:X+110,then(){}}},
    // They stand along the way. What happens there comes next.
    WATER(){place('water',70)},WARNING(){place('warning',40)},SIGNPOST(){place('signpost',56)},BAKERY(){place('bakery',74)},LEMONADE(){const x=place('lemonade',80);person(x-1,'kid',{size:.7,back:true})},SNACK(){place('snack',84)},SPAETI(){place('spaeti',84)},PIZZA(){place('pizza',84)},DONER(){place('doner',84)},GELATO(){place('gelato',84)},FLORIST(){place('florist',84)},CHURCH(){place('church',60,{back:true})},FLOWERS(){place('flowers',66)},
    GROUP(){
      for(const [away,size,name,shift] of [[-78,.88,'jog',250],[-40,1,'jogWoman',420],[42,.94,'jog',90],[80,1.04,'jogWoman',610]])person(X+away,name,{v:62,size,shift,group:true});
      now={rush:FIGS.jog,group:true,x:X,ms:6500};
    },
    END(){tipOn=0;night=snowing=raining=0;for(const it of things)it.gone=true;now={end:true,t:0}}
  };
  // After a kilometre and a half nobody runs alone for long: wherever a piece of the way stays empty, somebody or something turns up.
  // On every run some of the big scenes stay at home, so that no two runs are alike.
  let resting=new Set();
  // Where nothing can stand, on a hill for example, one of the ordinary runners comes past instead.
  let alone=0;
  const met_=()=>!!now?.t&&now.pass===undefined||things.some(o=>!o.land&&!o.sky&&!o.grove&&!o.stone&&!o.flat&&!o.gone&&Math.abs(o.x-X)<240);
  const visit=dt=>{
    if(!running||!marks.length||X<marks[0]+KILOMETRE*1.5||told.at(-1)==='urgent'||told.includes('FINISH')||met_()){alone=0;return}
    if((alone+=dt)>3000){alone=-4000;scene++;overtaker()}
  };
  let lonely=0,launch=0,rockets=0,flights=0,landing=0,landings=0;
  const company=o=>!o.land&&!o.sky&&!o.grove&&!o.flat&&Math.abs(o.v)<40;
  function fill(dt){
    if((lonely-=dt)>0||crowd(-60,330)>2||!running||!marks.length||X<marks[0]+KILOMETRE*.55||told.at(-1)==='urgent'||told.includes('FINISH'))return;
    const most=Math.max(end,now?.pass||0)-(plan[0]==='urgent'?260:HALTING.includes(plan[0])?250:90),limit=Math.min(most,X+ahead()+60);
    for(let x=X+170;x<limit;x+=30){
      if(red&&x+30>red.left-170&&x+30<red.right+60||Math.abs(x+30-nearest(x))<100||things.some(o=>company(o)&&Math.abs(o.x-x-30)<(o.stone?75:o.wide?330:180)||o.street&&Math.abs(o.x-x-30)<190)||hills.some(h=>!h.far&&x+90>h.x&&x-30<h.x+h.length))continue;
      const before=things.length;
      const seen_=met.length,to=apart(()=>{if(limit-x>120&&random()<.68)sight(x+20);else somebody(x+20)},space());
      // Where there is no room before what is planned next, nobody comes.
      if(to>most+60){for(const it of things)if(it.scene===scene)it.g.remove();things=things.filter(it=>it.scene!==scene);met.length=seen_;lonely=300;return}
      end=Math.max(end,to);
      // Whoever only rushes past is no company for long.
      lonely=things.slice(before).some(company)?500:2200;
      return;
    }
    lonely=300;
  }
  function next(){
    if(!plan.length){plan=round();weather=plan.includes('SNOW')?'winter':plan.includes('WET')?'rain':plan.includes('SUN')?'sun':'mixed'}
    const what=plan.shift(),f=FIGS[what];
    told.push(what);scene++;
    end=Math.max(end,X+(running?ahead()+12:110));
    if(!f)return EVENTS[what]();
    // One to five in a row.
    // The way is closed: rolling through below the beam, as many times as it is long.
    if(what==='somersault'){
      const turns=2+Math.floor(random()*2),long=turns*40-24;
      makeRoom(long+130);
      const from=end+44;
      put(from,closure(long),{front:true});
      now={rush:f,x:from-14,ms:RUSH[what]*turns};end=from+long+100;return;
    }
    if(what==='cartwheel'){now={rush:f,x:X+20,ms:RUSH[what]*(1+Math.floor(random()*5))};return}
    // Half a cartwheel up, stay there for a while, and the other half down again.
    if(what==='handstand'){
      const wheel=FIGS.cartwheel,half=wheel.time/2;
      now={stop:wheel,x:free(X+30),ms:half*2+2300,during(t){if(t>=half&&t<half+2300)become(f);else if(t>=half+2300&&fig!==wheel){become(wheel);figTime=half}}};
      return;
    }
    if(what==='rain'&&weather!=='rain')raining=11000;
    if(RUSH[what]){now={rush:f,x:what==='cup'?spot+32:X+20,ms:RUSH[what]};return}
    if(OVER[what]){
      // Barriers come in twos or threes, as in a hurdle race, and so do bales of hay. The farmer stands behind those with the tractor.
      const field=what==='bales',row=field?2:what==='barrier'?2+Math.floor(random()*2):1,gap=98;
      if(field)makeRoom(row*gap+130);else makeRoom(row*gap+40);
      const from=end+(row>1?30:10);
      for(let i=0;i<row;i++)put(from+i*gap,f.floor);
      now={over:f,x:from,range:OVER[what],more:row-1,gap};end=from+(row-1)*gap+60;
      if(field){put(end+30,STORY_THINGS.tractor);person(end+72,'farmer',{left:true});end+=100}
      return;
    }
    // At home somebody has been waiting.
    if(what==='kiss'){
      // Afterwards she goes back into the house.
      const wife=person(X+63,'wife',{left:true}),door=X-8;
      now={stop:f,x:X+44,ms:3600,during(t){if(t>3400&&!wife.v){wife.f=FIGS.walk;wife.v=-52;wife.until=door}}};
      return;
    }
    // First the fright, then the finger on the button.
    if(NOTICE.includes(what)&&what!=='forgotStart'){
      now={stop:f,x:told.at(-2)==='GAP'?X:free(X+70),ms:3100,during(t){if(t>1700&&fig!==FIGS.press)become(FIGS.press)}};
      return;
    }
    // Room for two: whoever stops for a chat does not stand inside somebody else, not even behind the way.
    if(what==='talk'){
      let x=free(X+70,80);
      for(let i=0,q;i<8&&(q=things.find(o=>stays(o)&&o.x>x-24&&o.x<x+84));i++)x=free(q.x+75,80);
      now={stop:f,x,ms:3600};person(x+34,'listen',{left:true});return;
    }
    // Behind the curtain only the head can be seen.
    if(what==='shower'){const x=free(X+80,70);put(x,STORY_THINGS.curtain,{front:true,cabin:true});end=Math.max(end,x+80);now={stop:f,x,ms:5200};return}
    // First sit down on the table, then swing the legs up and lie down. Afterwards the same way back.
    if(what==='massage'){
      const x=free(X+80,90);
      put(x,f.floor,{own:true});const masseur=person(x+6,'masseur',{back:true,rest:FIGS.masseurWaits,busy:0});end=Math.max(end,x+80);
      now={stop:FIGS.tableSit,x,ms:8600,slow:650,during(t){
        become(t<1100||t>7700?FIGS.tableSit:t<2000||t>6900?FIGS.tableTurn:f);
        // Waves the hero nearer and starts only when somebody lies there.
        masseur.busy=smooth((t-2650)/400)*(1-smooth((t-6450)/400));
      }};
      return;
    }
    // What stands on the ground comes along with the world. At a place just passed on the way the hero stops beside it.
    const beside={dance:'BAND',drink:told.at(-2)==='SPAETI'?'SPAETI':'WATER',banana:told.at(-2)==='WATER'?'WATER':'BAKERY',photo:told.at(-2)==='WEDDING'?'WEDDING':'FLOWERS',map:'SIGNPOST',sausage:'SNACK',slice:'PIZZA',kebab:'DONER',cone:'GELATO',straw:'LEMONADE',bouquet:'FLORIST',watch:'CHURCH'}[what]===told.at(-2)&&told.length>1;
    // In a hurry: the bush or the tree is close by, with nobody around.
    const hurry=told.at(-2)==='urgent';
    const x=hurry?free(X+110,125):beside?spot+({dance:58,photo:told.at(-2)==='WEDDING'?-42:-29,drink:told.at(-2)==='SPAETI'?46:36,sausage:46,slice:46,kebab:46,cone:46,straw:46,bouquet:48,map:24,watch:0,banana:42}[what]):what==='drink'&&told.at(-2)==='banana'||NOTICE.includes(what)&&told.at(-2)==='GAP'?X:!told[1]?X:running?free(f.floor?end:X+70):free(X+(['bed','eat','draw'].includes(what)?70:48),what==='house'?82:62);
    if(f.floor||beside)end=Math.max(end,x+(hurry?150:70));
    if(what==='behindBush'){put(x,f.air.replace(/<g data-do="follow".*?<\/g>/,''),{front:true});now={stop:{...f,air:''},x,ms:4200};end=Math.max(end,x+150);return}
    now={stop:f,x,slow:what==='bed'?650:0,ms:what==='house'?1500:what==='bed'||what==='eat'?7000:LONG.includes(what)?4200:what==='burpee'?5600:BEFORE.strong.includes(what)?4200:BEFORE.warm.includes(what)?2600:3000};
    // No shower is left standing where the house is: it has gone before the house grows.
    if(what==='house')for(const it of things)if(it.cabin)it.gone=true;
    if(f.floor)put(what==='house'?x-14:x,f.floor,{own:true,home:what==='house',up:what==='house'&&things.some(it=>it.cabin)?-1.2:0});
  }
  // Changes from one figure to the next without a jump.
  const become=(f,withAir)=>{
    if(fig===f&&!withAir)return;
    from=pose;mix=0;fig=f;figTime=0;
    draw(withAir?f.air:'',effects);
  };
  function begin(){
    for(const it of things)it.g.remove();
    things=[];hills=[];done=[];missed=[];streets=[];region=[];marks=[];nextFlight=9000+random()*14000;alone=0;lampOn=lamp=0;lonely=0;red=null;launch=random()<.7?2+random()*6:0;eclipse=eclipses=0;eclipseAt=random()<.6?3.2+random()*3:0;rockets=0;landing=landings=0;resting=new Set([...RUN.people,...RUN.sights].filter(name=>(BIG.has(name.toLowerCase())||moves(name)&&!DRIVE[name]&&!ROAM[name])&&random()<.42));run=seconds=0;lost=repaired=false;lap=lapTime=0;laps=[];record=null;plan=[];told=[];met=[];now=null;
    X=0;end=0;grove=200;tip=-heroX-10;tipOn=1;up=0;upTo=1;speed=0;lift=0;running=false;visible=true;part='before';
    gait=FIGS.walk;become(gait);from=null;opening=0;closing=0;arrived=false;snowing=0;snow=0;raining=0;wet=0;sunny=0;hatOn=0;night=0;
  }

  // ---- The mark gets up ----
  // Five strokes in the order of LIMBS: torso, two legs, two arms. The dot is the head.
  // First it is only the mark. Then it wakes up, waves, and runs over to its story.
  const WAKE=2600,CHANGE=3600,CHANGED=5400,OFF=6700,PACE_OUT=.135;
  // At the end it waves, runs back the same way and turns into the letter again.
  const FAREWELL=1500,TURN=350,BACK=1700,REST=250;
  let opened=OFF+3500,closing=0,closed=9000;
  // Without a mark the figure comes in from the left and leaves to the right, that far from its place.
  const aside=()=>logo?0:opening<opened?(opening-opened)*PACE_OUT/SCALE:Math.max(0,closing-FAREWELL)*PACE_OUT/SCALE;
  function drawOpening(){
    if(!logo){opened=(heroX+40)*SCALE/PACE_OUT;closed=FAREWELL+(width-heroX+60)*SCALE/PACE_OUT;return}
    const t=opening,c=closing,on=t<opened+600||c>0;
    prologue.style.display=on?'':'none';
    if(!on){logo.style.opacity=1;logo.style.transform='';return}
    const box=prologue.parentElement.getBoundingClientRect(),l=logo.parentElement.getBoundingClientRect(),place=strip.getBoundingClientRect(),size=logo.clientWidth||36,left=l.left-box.left+(l.width-size)/2,top=l.top-box.top+(l.height-size)/2;
    const zero=place.top-box.top+60.5*SCALE,home=left+size/2,goal=place.left-box.left+heroX*SCALE,way=(goal-home)/PACE_OUT,there_=FAREWELL+way;
    opened=OFF+way;closed=there_+TURN+BACK+REST;
    // How far the figure is, how much it is one, how much it runs and which way it looks.
    const x=c?Math.max(home,goal-Math.max(0,c-FAREWELL)*PACE_OUT):Math.min(goal,home+Math.max(0,t-OFF)*PACE_OUT);
    const q=c?1-smooth((c-there_-TURN)/BACK):smooth((t-CHANGE)/(CHANGED-CHANGE));
    const go=c?smooth((c-FAREWELL)/300)*(1-smooth((c-there_)/TURN)):smooth((t-OFF)/350);
    const side=c?1-2*smooth((c-FAREWELL+150)/300)+2*smooth((c-there_)/TURN):1;
    // When the figure has left, a new letter grows in the empty place. It makes room when the figure comes back.
    const grow=c?1-smooth((c-there_+900)/700):smooth((t-OFF-700)/900);
    logo.style.opacity=grow?1:0;
    logo.style.transform=grow&&grow<1?`translateY(${(1-grow)*30}px) scaleY(${.1+.9*grow})`:'';
    // Awake: first the dot looks around, then the strokes let go of each other.
    const wave=poseAt(FIGS.wave,c||Math.max(0,t-CHANGED)),jog=poseAt(FIGS.jog,Math.max(0,c?c-FAREWELL:t-OFF)),k=size/100;
    const now=wave.map((p,i)=>p.map((v,d)=>v+(jog[i][d]-v)*go)),mixed=(a,b)=>a.map((v,d)=>v+(b[d]-v)*q);
    const there=p=>[x+p[0]*side*SCALE,zero+p[1]*SCALE],here=p=>[left+p[0]*k,top+p[1]*k];
    const hop=q>0&&q<1?-Math.sin(q*Math.PI)*7:0;
    letter.setAttribute('d',strokes(start.strokes.map((l,i)=>l.map((p,j)=>{const m=mixed(here(p),there(now[LIMBS[i][Math.min(j,LIMBS[i].length-1)]]));return [m[0],m[1]+hop]}))));
    letter.setAttribute('stroke-width',(start.weight*k+(3.6*SCALE-start.weight*k)*q).toFixed(2));
    const look=!c&&t>WAKE&&t<CHANGE?-Math.abs(Math.sin((t-WAKE)/(CHANGE-WAKE)*Math.PI*2))*3:0,dot=mixed(here(start.dot),there(now[0]));
    letterDot.setAttribute('cx',dot[0].toFixed(1));letterDot.setAttribute('cy',(dot[1]+look+hop*1.6).toFixed(1));letterDot.setAttribute('r',(start.radius*k+(5*SCALE-start.radius*k)*q).toFixed(2));
    // The line runs ahead, below the name and on into the strip. On the way back it follows and is gone in the end.
    const lead=c?26-40*smooth((c-there_)/TURN):26*smooth((t-OFF+500)/500),end=x+lead,floor=zero+GROUND*SCALE,line=c?c<there_+TURN:t>OFF-500;
    letter.style.opacity=letterDot.style.opacity=c?1:t<opened?1:0;
    threadDot.style.opacity=line&&(c||t<opened)?1:0;
    thread.setAttribute('d',line?`M${home-14} ${floor}H${end.toFixed(1)}`:'M-99 0h0');
    thread.style.opacity=c?1:1-smooth((t-opened)/600);
    threadDot.setAttribute('cx',end.toFixed(1));threadDot.setAttribute('cy',floor);
  }

  // ---- Time ----
  const ECLIPSE=16000;
  const toward=(value,goal,most)=>value+Math.max(-most,Math.min(most,goal-value));
  function step(dt){
    opening+=dt;
    if(opening<opened){
      if(!logo){up=1;pose=poseAt(FIGS.jog,opening);tip=X+aside()+26/SCALE}
      return;
    }
    // It arrives as it left the mark, still running.
    if(!arrived){arrived=true;up=1;tip=26/SCALE;pose=poseAt(FIGS.jog,logo?opened-OFF:opened);from=pose;mix=0;speed=PACE_OUT*1000/SCALE}
    time+=dt;figTime+=dt;setStones();
    snowing=Math.max(0,snowing-dt);snow=toward(snow,snowing?1:0,dt/1500);raining=Math.max(0,raining-dt);wet=toward(wet,raining?1:0,dt/900);if(sunny)sunny=Math.min(1,sunny+dt/1500);
    hatOn=toward(hatOn,(weather==='winter'||weather==='sun')&&(running||part==='before'&&told.slice(0,-1).some(what=>WEAR.includes(what)))?1:0,dt/300);dusk=toward(dusk,night,dt/2600);lamp=toward(lamp,lampOn,dt/260);
    while(!now)next();
    const [,slope,size]=heightAt(X),act=now;
    let want=gait===FIGS.run?100:gait===FIGS.jog?62:30;
    if(running){want=timing(dt);if(want>86)gait=FIGS.run;else if(want<74)gait=FIGS.jog}
    if(slope>0)want=30;else if(slope<0)want=70;
    let own=false;
    if(act.stop){
      // Hops onto the stone instead of walking into it.
      if(act.hop&&!act.t&&act.x-X<13){own=true;become(act.stop,true)}
      if(!act.t&&act.x-X<=.6){act.t=1;become(act.stop,act.stop!==FIGS.jog)}
      if(act.t){own=true;want=speed=0;if(up>.98)act.t+=dt;act.during?.(act.t);if(act.t>act.ms){visible=true;now=null;own=false;gait=pace()}}
      else want=Math.min(want,Math.max(14,(act.x-X)*3.2));
    }else if(act.pass!==undefined){if(X>=act.pass){now=null;act.then()}}
    else if(act.end){
      own=true;want=speed=0;act.t+=dt;
      if(!act.t0){act.t0=1;become(FIGS.wave)}
      // As soon as the stage is empty, the figure goes home into the mark, or away.
      if(closing||act.t>1300&&Math.abs(tip-X-26/SCALE)<1){
        closing+=dt;
        if(!logo&&closing>FAREWELL&&fig!==FIGS.jog)become(FIGS.jog);
        if(closing>=closed)return begin();
      }
    }
    else if(act.over){
      own=X-act.x>act.range[0];
      if(X-act.x>act.range[1]){if(act.more){act.more--;act.x+=act.gap}else now=null;own=false}else if(own){
        if(fig!==act.over)become(act.over,act.over.once);
        want=act.gap?115:60;
        // Some jumps go along with the way: hands on the stone when the hero is above it.
        if(act.over.once){const n=act.over.keys.length,[a,b]=act.range;figTime=Math.max(0,Math.min(1,(X-act.x-a)/(b-a)))*act.over.time*(n-1)/n}
      }
      if(act.hit&&X>act.x-7){act.hit();act.hit=null}
    }else if(act.rush){
      if(!act.t&&X>=act.x){act.t=1;become(act.rush,!act.group);if(act.rush===FIGS.music)fig={...FIGS.jog,air:FIGS.music.air}}
      if(act.t){
        own=true;act.t+=dt;want={withDog:78,pram:58,chased:130,haunted:126,sprint:130,cup:95,cartwheel:70,somersault:44,limp:34,drone:92,droneParcel:88,droneDrink:88,droneParty:88,pramTwin:56,pramJog:88,pramDog:58,twirl:66}[act.rush.name]||62;
        // The dog comes from behind and gives up again.
        if(act.rush===FIGS.chased||act.rush===FIGS.haunted)effects.setAttribute('transform',`translate(${(-150*Math.max(0,1-act.t/900)-190*Math.max(0,(act.t-act.ms+700)/700)).toFixed(1)} 0)`);
        // The drone comes from behind, films for a while and flies ahead.
        if(DRONES.includes(act.rush.name))effects.setAttribute('transform',`translate(${(-170*Math.max(0,1-act.t/1500)**2+420*Math.max(0,(act.t-act.ms+1300)/1300)**2).toFixed(1)} 0)`);
        // This one keeps company for a while and then runs ahead.
        if(act.rush===FIGS.withDog)effects.setAttribute('transform',`translate(${(-190*Math.max(0,1-act.t/1300)+230*Math.max(0,(act.t-act.ms+1000)/1000)).toFixed(1)} 0)`);
        if(act.t>act.ms){now=null;own=false;effects.removeAttribute('transform');
          // Somebody else takes the pram and goes ahead with it.
          if(PRAMS.includes(act.rush.name))person(X+20,act.rush.name,{v:125}).up=1;
          for(const it of things)if(it.group)it.gone=true}
      }
    }
    speed+=(want*(.45+.55*size)-speed)*Math.min(1,dt/160);
    X+=speed*dt/1000;count(dt);
    // Running without the watch: this piece will be missing.
    if(running&&!record){const last=missed.at(-1);if(last?.open)last.b=X;else missed.push({a:X,b:X,open:true})}
    else if(missed.at(-1)?.open){missed.at(-1).b=X;missed.at(-1).open=false}
    const [height,rise]=heightAt(X);
    if(!own)become(rise>0?FIGS.uphill:rise<0?FIGS.downhill:gait);
    mix=Math.min(1,mix+dt/(now?.slow||280));
    const q=smooth(mix),next_=poseAt(fig,figTime);
    pose=from&&mix<1?next_.map((p,i)=>p.map((v,d)=>from[i][d]+(v-from[i][d])*q)):next_;
    // The poses for up and down bring half a step of height themselves.
    lift+=(Math.max(0,height-(rise?8.5:0))-lift)*Math.min(1,dt/90);
    // Whoever is slow does not stay in front of a hero who has stopped.
    const stay=now?.stop&&now.t;
    wait(dt);
    for(const it of things)if(it.distant)it.x+=speed*dt/1000*.72;
    // An aeroplane passes the runner at the same pace, whether the runner stands or hurries.
    for(const it of things)if(it.fly)it.x+=speed*dt/1000;
    // Whoever overtakes really gets past, however fast the hero runs.
    const past=v=>v>60&&v<200?Math.max(v,speed+58):v;
    for(const it of things)if(it.ola)it.busy=smooth(1.25-Math.abs(it.x-X-14)/36);
    // Whoever has run away over the end of the line does not wait there to be met again.
    for(const it of things)if(!it.hold&&it.x>tip+4&&it.v>FAST&&(it.passed||=it.up>.5))it.gone=true;
    for(const it of things){if(it.x<=it.until){it.gone=true;it.up=0}if(it.lives&&(it.distant||it.x<tip-30))it.age+=dt;// What stands further ahead sets off when the way has got there.
      it.x+=it.held||it.rests||!it.hold&&!it.up&&it.x>tip+4?0:(stay&&it.f&&it.v>0&&it.v<40&&Math.abs(it.x-X)<52?it.v+45:it.act||it.hold?it.v:past(it.v))*dt/1000;if(!it.hold||it.gone)it.up=toward(it.up,!it.gone&&it.x<=tip+4?1:0,dt/420)}
    // Sprinters take off from the blocks, accelerate into a run and finish in a full sprint.
    for(const it of things)if(it.sprint&&!it.held&&!red&&it.up>.8&&(it.sprint.at>0||it.x-X<260)){
      const sp=it.sprint;sp.at+=dt;
      if(sp.stage===0&&sp.at>=sp.wait){sp.stage=1;it.f=FIGS.runNumber;draw(it.f.floor+it.f.air,it.extra)}
      if(sp.stage===1){it.v=Math.min(125,65+(sp.at-sp.wait)/8);if(sp.at>=sp.wait+700){sp.stage=2;it.f=FIGS.sprint;draw(it.f.floor+it.f.air,it.extra);it.v=190}}
    }
    for(const it of things)if(it.act){
      const what=it.act[0],long=TAKES[what]||0;it.at+=dt;
      if(what==='come'&&it.x>X-heroX*.55)it.at=long;
      const q=long?Math.min(1,it.at/long):1,bow=Math.sin(q*Math.PI),keep=smooth(Math.min(q,1-q)*4);let turn='',high=0;it.face=1;
      if(what==='wheelie')turn=`rotate(${(-40*keep).toFixed(1)} -14 0)`;
      else if(what==='stoppie')turn=`rotate(${(34*keep).toFixed(1)} 14 0)`;
      else if(what==='hop')high=9*Math.abs(Math.sin(q*Math.PI*2));
      else if(what==='flip'){high=9*bow;turn=`rotate(${(-360*smooth(q)).toFixed(1)} 0 -23)`}
      // Turns round, rides back for a while and turns again. The spin goes on the rear wheel, twice.
      else if(what==='turn')it.face=1-2*smooth(Math.min(q,1-q)*7);
      else if(what==='spin'){it.face=Math.cos(q*Math.PI*4);turn=`rotate(${(-34*keep).toFixed(1)} -14 0)`}
      // Stays near the hero for the show and then rides off.
      it.v=speed+(what==='come'?95:what==='turn'?10+55*it.face:what?24:100);
      it.inner.setAttribute('transform',`translate(0 ${(-high).toFixed(1)}) scale(${(Math.abs(it.face)<.05?.05:it.face).toFixed(2)} 1) ${turn}`);
      if(it.at>=long&&it.act.length){it.act.shift();it.at=0}
    }
    // A boat needs water. At the shore it turns round and paddles back.
    for(const it of things)if(it.shore){
      const [a,b]=it.shore;
      it.way??=1;it.face??=1;
      if(it.x>=b)it.way=-1;else if(it.x<=a)it.way=1;
      it.x=Math.max(a,Math.min(b,it.x));
      it.face=toward(it.face,it.way,dt/350);it.v=34*it.face;
      it.inner.setAttribute('transform',`scale(${(it.face||.01).toFixed(2)} 1)`);
    }
    const goal=tipOn?X+ahead():X+aside()+26/SCALE;
    tip+=Math.max(-dt*.55,Math.min(dt*.45,goal-tip));
    if(tip>=X||!upTo)up=toward(up,upTo,dt/450);
    if(up<.98&&upTo)figTime=Math.min(figTime,1);
    fill(dt);visit(dt);
    // Once on a run at most a rocket starts far away, where there is a gap in the landscape.
    if(launch&&running&&weather!=='rain'&&X>marks[0]+KILOMETRE*launch){
      // The landscape waits until it has the sky to itself. Far away as it is, it stays in view for long.
      const x=X+ahead()-60,edge=X+width-heroX+30;
      grove=Math.max(grove,edge+10);
      if(!red&&!things.some(o=>(o.land||o.grove)&&o.x+(o.half||20)>x-45)){ship=pick('rockets',['starship','falcon']);put(x,STORY_THINGS[ship],{sky:true,flat:true,up:1,hold:true,distant:true,age:950,lives:true});launch=0;rockets++;grove=edge+430;nextFlight=Math.max(nextFlight,14000);
        // The ship needs its time in space. Only what has started can come back.
        const back=(X-marks[0])/KILOMETRE+1.2+random()*.8;if(back<9.2)landing=back;
      }
    }
    if(landing&&running&&X>marks[0]+KILOMETRE*landing){
      const x=X+ahead()-60,edge=X+width-heroX+30;
      grove=Math.max(grove,edge+10);
      if(!red&&!things.some(o=>(o.land||o.grove)&&o.x+(o.half||20)>x-45)){put(x,STORY_THINGS[ship==='falcon'?'capsule':'catcher'],{sky:true,flat:true,up:1,hold:true,distant:true,age:0,lives:true});landing=0;landings++;grove=edge+(ship==='falcon'?380:330);nextFlight=Math.max(nextFlight,12000)}
    }
    // On a sunny day the sun may go dark for a moment, once on a run at most.
    if(eclipseAt&&running&&weather==='sun'&&!night&&X>marks[0]+KILOMETRE*eclipseAt){eclipse=1;eclipseAt=0;eclipses++}
    if(eclipse&&(eclipse+=dt)>ECLIPSE)eclipse=0;
    // Flashes once somebody comes past.
    for(const it of things)if(it.trap&&!it.lives&&X>it.x-46){it.lives=true;it.age=1}
    // Now and then something flies past high above, in one direction or the other. Not in the snow, and not at the finish.
    if(running&&!snowing&&weather!=='rain'&&marks.length<9&&(nextFlight-=dt)<0){
      const name=pick('sky',['glider','jet','heli','aerobat','aerobatRoll']),back=random()<.4,v={glider:26,jet:340,heli:62,aerobat:30,aerobatRoll:38}[name];
      put(back?X+width-heroX+90:X-heroX-50,back?mirrored(STORY_THINGS[name]):STORY_THINGS[name],{sky:true,up:1,hold:true,flat:true,fly:!back,v:back?-v*.6:v});
      nextFlight=26000+random()*22000;
    }
    // The landscape behind, piece after piece with a gap in between. Only a town stands close together.
    const edge=X+width-heroX+30;
    if(edge>grove){
      if(!streets.length&&!region.length){
        const kind=weather==='winter'?'WINTER':weather==='rain'||random()<(weather==='sun'?.4:.7)?'REGIONS':'WARM',place=pick(kind,{WINTER,REGIONS,WARM}[kind]);
        region=place.length>3?[...some('region '+place[0]+place[1],place,3)]:[...place];
      }
      let name=streets.shift()||region.shift();
      if(name==='CITY'){streets=STREETS.map(()=>pick('street',STREETS));name=streets.shift()}
      const half=HALF[name]||(STREETS.includes(name)?56:30),x=Math.max(edge,grove)+half,trees=things.find(o=>o.grove&&Math.abs(o.x-x)<half+44);
      // Behind the trees at the way it tries again, never nearer to the piece before.
      if(trees){grove=Math.max(grove+10,trees.x+45);(STREETS.includes(name)?streets:region).unshift(name)}
      else{
        if((running||x>width)&&!now?.end&&!told.includes('FINISH'))put(x,name==='billboard'?STORY_THINGS.billboard+pick('posters',POSTERS):STORY_THINGS[name],{back:true,land:true,name,half});
        grove=x+half+(streets.length?2:170+random()*200);
      }
    }
  }
  function paint(){
    showWatch();
    drawOpening();
    const left=X-heroX;
    things=things.filter(it=>{
      if(it.x<left-Math.max(120,it.half||0)||it.v>0&&it.x>left+width+60||it.gone&&it.up<=0){it.g.remove();return false}
      // Everything grows out of the line. Above the ground it cannot come from below, there it gets bigger.
      const [height,,size]=it.flat?[0,0,1]:heightAt(it.x),high=height>1,k=size*(high?smooth(it.up):1);
      it.g.setAttribute('transform',`translate(${(it.x-left+(it.shake||0)).toFixed(1)} ${(-height+(high?0:(1-it.up)**2*RISE)).toFixed(1)})`+(k<1?` scale(${k.toFixed(3)})`:''));
      if(it.f){
        const at=time+it.shift,t=it.reverse?it.f.time-at%it.f.time:at,own=poseAt(it.f,t),calm=it.calm&&ON_FOOT.includes(it.f.name),rest=calm?poseAt(it.f.name==='joggling'?FIGS.juggler:FIGS.listen,time):it.rest&&poseAt(it.rest,t),busy=calm?1-it.calm:it.busy,joints=rest?rest.map((p,i)=>p.map((v,d)=>v+(own[i][d]-v)*busy)):own;
        it.body.setAttribute('d',bodyPath(joints));
        it.head.setAttribute('cx',joints[0][0].toFixed(1));it.head.setAttribute('cy',joints[0][1].toFixed(1));
        // Whoever juggles keeps the balls in the air, also while waiting.
        animate(it.extra,joints,calm&&it.f.name==='joggling'?time:t);
      }else animate(it.g,pose,it.age??time+(it.shift||0));
      return true;
    });
    // Grey is the way ahead, blue what the watch has recorded, pink dots what it has missed.
    const way=(a,b)=>{
      a=Math.max(a,left-20);b=Math.min(b,left+width+20,tip);
      if(b<=a)return '';
      const xs=[a,b];
      for(const h of hills)for(let d=0;d<=h.length;d+=h.bridge||h.far?10:1)if((h.bridge||h.far||[0,56,86,142].includes(d))&&h.x+d>a&&h.x+d<b)xs.push(h.x+d);
      // An area instead of a stroke, so that it gets thinner in the distance.
      const edge=xs.sort((m,n)=>m-n).map(x=>{const [height,,size]=heightAt(x);return [(x-left).toFixed(1),GROUND-height,1.7*size]});
      return 'M'+edge.map(([x,y,w])=>x+' '+(y-w).toFixed(1)).join('L')+'L'+edge.reverse().map(([x,y,w])=>x+' '+(y+w).toFixed(1)).join('L')+'Z';
    };
    // Where somebody ran without the watch there is no line, only pink dots for what is missing.
    missed=missed.filter(m=>m.b>left-30);
    let at=left-20,line='',dots='';
    for(const {a,b} of missed)if(b-a>6){
      line+=way(at,a);at=b;
      for(let x=Math.ceil((a+4)/9)*9;x<b-2;x+=9)if(x>left-20){const [height,,size]=heightAt(x),r=2*size;dots+=`M${(x-left-r).toFixed(1)} ${(GROUND-height).toFixed(1)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`}
    }
    ground.setAttribute('d',!(closing&&logo)&&line+way(at,tip)||'M-99 0h0');
    missing.setAttribute('d',!(closing&&logo)&&dots||'M-99 0h0');
    tipDot.style.opacity=closing&&logo?0:1;
    tipDot.setAttribute('cx',(tip-left).toFixed(1));tipDot.setAttribute('cy',(GROUND-heightAt(tip)[0]).toFixed(1));
    done=done.filter(r=>r.b>left-30);hills=hills.filter(h=>h.x+h.length>left-60);
    const all=record?[...done,{a:record.a,b:X}]:done;
    while(recorded.children.length<all.length)recorded.append(piece('path',{fill:'#3a45d6'}));
    while(recorded.children.length>all.length)recorded.lastChild.remove();
    all.forEach((r,i)=>recorded.children[i].setAttribute('d',way(r.a,r.b)||'M-99 0h0'));
    body.setAttribute('d',bodyPath(pose));
    head.setAttribute('cx',pose[0][0].toFixed(1));head.setAttribute('cy',pose[0][1].toFixed(1));
    hero.setAttribute('transform',`translate(${(heroX+aside()).toFixed(1)} ${(-lift+(1-up)**2*RISE).toFixed(1)}) scale(${heightAt(X)[2].toFixed(3)})`);
    hero.style.opacity=visible&&(!logo||opening>=opened&&!closing)?1:0;
    effects.style.opacity=mix;
    animate(effects,pose,time);
    // The sky darkens for the eclipse as it does at night.
    const part_=eclipse/ECLIPSE,cover=eclipse?smooth((part_-.32)/.1)*smooth((.68-part_)/.1):0,gloom=Math.max(dusk,.85*cover);
    // Night: light lines on dark ground, neon clothes and a lamp on the head.
    if(gloom!==shown){
      shown=gloom;
      const mixed=(day,late)=>`color-mix(in srgb,${late} ${(gloom*100).toFixed(0)}%,${day})`;
      for(const [day,[name,late]] of Object.entries(COLOURS))gloom?svg.style.setProperty('--'+name,mixed(day,late)):svg.style.removeProperty('--'+name);
      body.style.stroke=gloom?mixed('#20242f','#e6ff3d'):'var(--ink,#20242f)';
      dark.setAttribute('opacity',gloom);stars.setAttribute('opacity',gloom);
    }
    beam.setAttribute('opacity',(running?Math.max(gloom*.38,lamp*(.6-.22*gloom)):0).toFixed(2));
    beam.setAttribute('transform',`translate(${pose[0][0].toFixed(1)} ${pose[0][1].toFixed(1)})`);
    // The hat sits on the head, whichever way that points.
    hats.setAttribute('opacity',hatOn.toFixed(2));
    if(hatOn){
      const [[hx,hy],[nx,ny]]=pose;wool.style.display=weather==='winter'?'':'none';cap.style.display=weather==='sun'?'':'none';
      hats.setAttribute('transform',`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(Math.atan2(hx-nx,ny-hy)*180/Math.PI*.8).toFixed(1)})`);
    }
    sun.setAttribute('opacity',(sunny*(1-dusk)).toFixed(2));
    if(sunny)sun.setAttribute('transform',`translate(${(width*.86).toFixed(1)} -44) rotate(${(time/90%360).toFixed(1)})`);
    shade.setAttribute('opacity',eclipse?1:0);ring.setAttribute('opacity',cover.toFixed(2));
    if(eclipse)for(const e of [shade,ring])e.setAttribute('transform',`translate(${(width*.86+(e===shade?44*(.5-part_)*(Math.abs(part_-.5)<.12?.25:1):0)).toFixed(1)} -44)`);
    drops.setAttribute('opacity',(wet*(weather==='rain'?.72+.28*Math.sin(time/5200):1)).toFixed(2));
    if(wet){
      let d='';
      for(let i=0;i<width/13;i++){
        const fall=(time/(620+i%4*90)+i*.618)%1,x=((i*61.7-X-fall*16)%(width+20)+width+20)%(width+20)-10;
        d+=`M${x.toFixed(1)} ${(fall*66-66).toFixed(1)}l-1.8 6`;
      }
      drops.setAttribute('d',d);
    }
    flakes.setAttribute('opacity',(snow*(.7+.3*Math.sin(time/6100))).toFixed(2));
    if(snow)[...flakes.children].forEach((e,i)=>{
      const fall=(time/(2600+i%5*500)+i*.618)%1,x=((i*97.3-X*.8+Math.sin(time/900+i)*5)%(width+20)+width+20)%(width+20)-10;
      e.setAttribute('cx',x.toFixed(1));e.setAttribute('cy',(fall*64-62).toFixed(1));
    });
  }

  // ---- Playing ----
  let playing=!calm,frame=0,before=0,seen=false;
  const cover_=()=>eclipse>0;
  // Everything in the picture by its name, for the tools. The landscape and the sky are part of it.
  const nameOf=o=>o.f?.name||o.name||Object.keys(STORY_THINGS).find(k=>STORY_THINGS[k].length>30&&o.src===STORY_THINGS[k])||'';
  const near_=()=>[...new Set([fig.name,...(eclipse>ECLIPSE*.35&&eclipse<ECLIPSE*.65?['eclipse']:[]),...things.filter(o=>o.up>.8&&o.x>X-heroX*.5&&o.x<X+ahead()*.8).map(nameOf)])];
  const advance=ms=>{for(let i=0;i<ms;i+=16)step(16);paint();return {told:[...told],near:near_(),rockets,landings,ship,eclipses,eclipse:cover_(),figure:fig.name,moved:figTime,crowd:crowd(),who:[...new Map(things.filter(o=>!o.land&&!o.sky&&!o.stone&&!o.gone&&!o.minor&&o.x>X-heroX&&o.x<X+width-heroX).map(o=>[o.scene,(o.f?.name||o.name||Object.keys(STORY_THINGS).find(k=>STORY_THINGS[k].length>30&&o.src===STORY_THINGS[k])||'?')+(Math.abs(o.v)>FAST?'>':'')])).values()].join(' '),crossed:(()=>{const all=things.filter(o=>stays(o)&&!o.minor&&o.up>.5&&o.x>X-heroX*.8&&o.x<X+ahead());return all.flatMap(a=>all.filter(b=>b.scene>a.scene&&Math.abs(a.x-b.x)<(a.f&&b.f?18:30)).map(b=>[a,b].map(o=>o.f?.name||o.name||o.g.innerHTML.length).join('+')))})(),flying:things.filter(o=>o.fly).map(o=>[o.g.dataset.n||=String(++flights),o.x-X]),beside:things.some(o=>o.home&&o.up>.05)&&things.some(o=>o.cabin&&o.up>.05),waiting:things.filter(o=>o.held).length,scene:things.map(o=>o.land?o.name:'').join(' '),stuck:things.some(o=>(o.sky||o.air)&&o.held),umbrellas:things.some(o=>/Wet$/.test(o.f?.name)),wet:wet>0,falling:snow>0||wet>0,watch:(watch?.textContent||''),run,seconds,paused:watch?.classList.contains('paused'),marks:[...marks],laps:[...laps],red:!!red,moving:red?things.filter(o=>!o.sky&&!o.air&&!o.land&&!o.shore&&!o.held&&o.up>.5&&Math.abs(o.v)>3&&(o.v>0?o.x<red.left+20&&o.x>red.left-20:o.x>red.right-10&&o.x<red.right+20)).length:0,strangers:part==='after'&&now&&X>marks[0]+KILOMETRE*10+60?things.filter(o=>!o.gone&&o.way_).length:0,land:things.filter(o=>o.land&&!o.gone).length,packed:things.some(o=>o.land&&things.some(q=>q!==o&&(q.land?Math.abs(q.x-o.x)<o.half+q.half+(STREETS.includes(o.name)&&STREETS.includes(q.name)?0:165):q.grove&&Math.abs(q.x-o.x)<o.half+20))),weather,misfit:[...things.filter(o=>o.land&&(weather==='winter'||weather==='rain')&&WARM.flat().includes(o.name)&&!REGIONS.flat().includes(o.name)).map(o=>o.name),...met.filter(what=>part==='run'&&UNFIT[weather].has(what))].join(),company:!!now?.t&&now.pass===undefined||things.some(o=>!o.land&&!o.sky&&!o.grove&&!o.stone&&!o.flat&&Math.abs(o.x-X)<240),crowded:things.some(o=>o.stone&&things.some(q=>q!==o&&!q.land&&!q.v&&!q.flat&&!q.grove&&Math.abs(q.x-o.x)<22)),met:[...met],now:now?.stop?.name||now?.rush?.name||'',X,part,running,blocked:!!now?.stop&&!!now.t&&(things.some(o=>o.street&&X>o.x+o.street[0]-4&&X<o.x+o.street[1]+4)||hills.some(h=>!h.far&&X>h.x&&X<h.x+h.length)),things:things.length}};
  const loop=at=>{
    const dt=Math.min(50,at-before);
    before=at;
    if(dt>0){step(dt);paint()}
    frame=requestAnimationFrame(loop);
  };
  function play(){
    cancelAnimationFrame(frame);frame=0;
    strip.ariaLabel=strip.title=label(playing);
    if(playing&&strip.clientWidth){before=performance.now();frame=requestAnimationFrame(loop)}
    // The mark is never left halfway when nobody sees the story.
    if(logo&&!strip.clientWidth){logo.style.opacity='';logo.style.transform=''}
  }
  // A number asked for before the strip has its size counts from then on.
  let wanted;
  const restart=number=>{if(!seen)wanted=number;seed=number;bags=new Map();begin();paint()};
  strip.onclick=()=>{playing=!playing;play()};
  // Nothing moves while the page hides the strip.
  new ResizeObserver(()=>{
    if(strip.clientWidth){
      width=strip.clientWidth/SCALE;heroX=width*.42;
      svg.setAttribute('viewBox',`0 -60.5 ${width} ${HEIGHT/SCALE}`);
      if(!seen){seen=true;restart(wanted??Math.floor(Math.random()*1e9));if(calm)advance(15000)}
      paint();
    }
    play();
  }).observe(strip);
  // Only for the tests and tools of this repository, not for pages.
  const inside={FIGS,poseAt,bodyPath,draw,animate,piece,line,RUN,BEFORE,AFTER,ONES,SIGHTS,EVENTS,REGIONS,WARM,WINTER,STREETS,HALF,FROST,FINE,GREEN,SUMMER,WIDE,DAYLIGHT,BIG,GROUPS,DRIVE,ROAM,PACE,FACING,SLOW,RUSH,OVER,HALTS,LEAPS,JUMPS,VAULTS,WEAR,TEN,DRONES,PRAMS,NOTICE,LITTER};
  return {inside,advance,restart,round,get playing(){return playing},get moving(){return !!frame}};
}
