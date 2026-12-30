motif('Surfer',{
  figures:{
    surfer:{time:1500,poses:[
      '6,-34 3,-27 -3,-15 11,-28 18,-31 -6,-28 -13,-26 6,-13 9,-5 -9,-11 -10,-4',
      '4,-32 2,-25 -3,-13 10,-24 18,-23 -7,-28 -13,-32 6,-12 9,-5 -9,-10 -10,-4'
    ],
      air:'<path d="M-20-6Q0-3 22-8 18-2 0-1T-20-6Z" fill="#f2c230" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M-22-3q-7-1-10-7M-24 0q-8 0-13-4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>'}
  },
  rules:{
    SURFER:{sights:2,weather:['sun','mixed'],day:true,once:true,wide:true,
      scene(x,{put,person,things}){put(x+110,things.sea,{back:true,room:190});person(x+40,'surfer',{v:34,back:true,shore:[x+34,x+186]});return 230}
    }
  }
});
