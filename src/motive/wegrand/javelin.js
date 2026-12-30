motif('Speerwerfen',{
  figures:{
    javelin:{time:3600,poses:[
      '-3,-37 -2,-29 0,-15 -8,-32 -14,-37 6,-31 13,-34 6,-9 9,0 -5,-8 -9,0',
      '-4,-36.5 -3,-28.5 0,-14.5 -9,-31 -16,-36 5,-31 13,-36 6,-9 10,0 -5,-8 -9,0',
      '-3,-37 -2,-29 0,-15 -8,-32 -14,-37 6,-31 13,-34 6,-9 9,0 -5,-8 -9,0',
      '-4,-36.5 -3,-28.5 0,-14.5 -9,-31 -16,-36 5,-31 13,-36 6,-9 10,0 -5,-8 -9,0',
      '-3,-37 -2,-29 0,-15 -8,-32 -14,-37 6,-31 13,-34 6,-9 9,0 -5,-8 -9,0',
      '6,-36 4,-28 0,-15 10,-34 17,-40 -3,-25 -7,-19 8,-9 9,0 -6,-9 -13,-3',
      '6,-36 4,-28 0,-15 10,-34 17,-40 -3,-25 -7,-19 8,-9 9,0 -6,-9 -13,-3',
      '2,-37 0,-29 0,-15 5,-22 8,-17 -5,-22 -4,-15 -2,-8 -4,0 4,-8 6,0',
      '2,-37 0,-29 0,-15 5,-22 8,-17 -5,-22 -4,-15 -2,-8 -4,0 4,-8 6,0',
      '2,-37 0,-29 0,-15 5,-22 8,-17 -5,-22 -4,-15 -2,-8 -4,0 4,-8 6,0',
      '2,-37 0,-29 0,-15 5,-22 8,-17 -5,-22 -4,-15 -2,-8 -4,0 4,-8 6,0',
      '2,-37 0,-29 0,-15 5,-22 8,-17 -5,-22 -4,-15 -2,-8 -4,0 4,-8 6,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 12.5H-6Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3.4 4H2.8L2.3 9.5H-4Z" fill="white" stroke="#20242f" stroke-width="0.8" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><g data-do="phase" data-t="3600" data-a="0" data-b="1560"><g transform="rotate(-14)"><path d="M-17 0H15" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14-1.4 20 0 14 1.4Z" fill="#8b90a0"/><path d="M-3 0H3" fill="none" stroke="#d6006e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g></g><g data-do="along" data-t="3600" data-path="1560 17 -41 -16|1850 72 -55 -10|2150 132 -54 4|2450 188 -36 22|2720 238 -11 42|3500 238 -11 42"><path d="M-17 0H15" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14-1.4 20 0 14 1.4Z" fill="#8b90a0"/><path d="M-3 0H3" fill="none" stroke="#d6006e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>'}
  },
  rules:{
    JAVELIN:{sights:1,weather:['sun','rain','mixed'],day:true,once:true,wide:true,
      scene(x,{throwing}){throwing(x,'javelin',265)}
    }
  }
});
