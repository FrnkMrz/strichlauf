motif('UFO',{
  things:{
    ufo:'<path data-do="beam" d="M-6-38H6L16 0H-16Z" fill="#f2c230" fill-opacity=".5"/><g data-do="ship"><path d="M-8-47a8 8 0 0 1 16 0Z" fill="#3a45d6" fill-opacity=".3" stroke="#20242f" stroke-width="1.6"/><circle cx="0" cy="-49" r="2.8" fill="#1d8a5f"/><ellipse class="f" cx="0" cy="-43" rx="19" ry="5"/><circle cx="-11" cy="-43" r="1.6" fill="#f2c230"/><circle cx="0" cy="-42" r="1.6" fill="#d6006e"/><circle cx="11" cy="-43" r="1.6" fill="#f2c230"/></g>'
  },
  rules:{
    ufo:{sights:1,dark:1,weather:['sun','rain','mixed'],once:true,
      scene(x,{put,things}){put(x+20,`<g data-do="lifted">${things.sheep}</g>${things.ufo}`,{name:'ufo',back:true,age:0,lives:true});return 110}
    }
  }
});
