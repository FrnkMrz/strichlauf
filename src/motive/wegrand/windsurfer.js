motif('Windsurfer',{
  figures:{
    windsurfer:{time:1600,poses:[
      '-11,-37 -8,-30 -5,-17 -2,-27 6,-29 0,-24 7,-24 0,-12 4,-6 -9,-11 -9,-5',
      '-13,-35 -9.5,-28.5 -5,-16 -3,-26 5,-29 -1,-23 6,-24 0,-11 4,-6 -9,-10 -9,-5'
    ],
      air:'<path d="M-22-5Q0-2 24-7 19-1 0-1T-22-5Z" fill="white" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M-24-2q-7 0-11-5M-26 1q-8 0-13-3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9-6 13-58Q40-36 35-17L11-13Z" fill="#f2c230" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M12.4-49Q32-37 35-27L11-26Z" fill="#d6006e"/><path d="M9-5 13-58" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5-26.5 34-23" fill="none" stroke="#20242f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'}
  },
  rules:{
    WINDSURFER:{sights:2,weather:['sun','mixed'],day:true,once:true,wide:true,
      scene(x,{put,person,things}){put(x+110,things.sea,{back:true,room:190});person(x+40,'windsurfer',{v:34,back:true,shore:[x+38,x+178]});return 230}
    }
  }
});
