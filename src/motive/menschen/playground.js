motif('Spielplatz',{
  figures:{
    swing:{time:2000,poses:[
      '-14,-27 -13,-21 -11,-10 -8,-22 -5,-26 -8,-21 -5,-26 -5,-9 -7,-3 -5,-9 -7,-3',
      '16,-30 13,-24 9,-13 11,-24 8,-29 11,-24 8,-29 15,-15 21,-16 15,-15 21,-16'
    ],
      floor:'<path class="x" stroke-width="2.6" d="M-16 1-4-50 8 1M-4-50H14M14-50 26 1M14-50 4 1"/>'}
  },
  things:{
    slide:'<path class="x" stroke-width="2.6" d="M-18 1V-32M-8 1V-32M-18-8H-8M-18-16H-8M-18-24H-8"/><path d="M-19-32H-6Q4-30 10-14T26-1H32" fill="none" stroke="#3a45d6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22-44H-4L-13-54Z" fill="#d6006e"/><path class="x" d="M-18-32V-44M-8-32V-44"/>'
  },
  rules:{
    PLAYGROUND:{people:1,weather:['sun','mixed'],day:true,once:true,
      scene(x,{put,person,things}){person(x-10,'swing',{size:.85});put(x+42,things.slide)}
    }
  }
});
