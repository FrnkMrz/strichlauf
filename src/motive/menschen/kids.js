motif('Kinder mit Ball',{
  things:{
    ball:'<g data-do="toss" data-w="44" data-h="26"><circle cx="0" cy="-20" r="4" fill="#d6006e" stroke="#20242f" stroke-width="1.4"/></g>'
  },
  rules:{
    KIDS:{people:1,weather:['sun','rain','mixed'],day:true,
      scene(x,{put,person,things}){person(x-6,'kid',{size:.68});put(x+4,things.ball);person(x+58,'kid',{size:.68,left:true})}
    }
  }
});
