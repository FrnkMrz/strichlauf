motif('Kitesurfer',{
  figures:{
    kitesurfer:{time:1700,poses:[
      '-8,-31 -6,-24 -4,-12 3,-24 11,-24 2,-21 10,-22 5,-11 9,-5 -7,-8 -8,-4',
      '-10,-29 -7,-22 -4,-11 3,-23 11,-24 2,-20 10,-22 5,-10 9,-5 -7,-8 -8,-4'
    ],
      air:'<path d="M-15-5Q0-3 17-7 14-1 0-1T-15-5Z" fill="#d6006e" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M11-24 34-47M11-24 52-41" stroke="#8b90a0" stroke-width="1"/><g data-do="bob"><path d="M28-47Q40-60 56-44 58-40 53-39 42-50 32-44 28-43 28-47Z" fill="#f2c230" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M40-52 42-46" stroke="#20242f" stroke-width="1.2"/></g><path d="M-18-3q-7-1-10-7" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>'}
  },
  rules:{
    KITESURFER:{sights:2,weather:['sun','mixed'],day:true,once:true,wide:true,
      scene(x,{put,person,things}){put(x+110,things.sea,{back:true,room:190});person(x+40,'kitesurfer',{v:34,back:true,shore:[x+34,x+170]});return 230}
    }
  }
});
