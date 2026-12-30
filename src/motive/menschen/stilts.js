motif('Stelzenläufer',{
  figures:{
    stilts:{time:1300,poses:[
      '1,-51 0,-43 0,-29 4,-37 8,-32 -4,-37 -6,-31 4,-22 7,-14 -2,-21 -7,-14',
      '1,-50 0,-42 0,-28 0,-35 3,-30 0,-35 2,-30 1,-21 0,-14 1,-22 -3,-17',
      '1,-51 0,-43 0,-29 -4,-37 -6,-31 4,-37 8,-32 -2,-21 -7,-14 4,-22 7,-14',
      '1,-50 0,-42 0,-28 0,-35 2,-30 0,-35 3,-30 1,-22 -3,-17 1,-21 0,-14'
    ],
      air:'<g data-do="follow" data-j="8"><path d="M0-3V14M-2 0H4" stroke="#f2c230" stroke-width="2.6" stroke-linecap="round"/></g><g data-do="follow" data-j="10"><path d="M0-3V14M-2 0H4" stroke="#f2c230" stroke-width="2.6" stroke-linecap="round"/></g>'}
  },
  rules:{
    STILTS:{people:1,weather:['sun','mixed'],once:true,moves:true,slow:true,
      scene(x,{person}){person(x+90,'stilts',{v:-24,left:true})}
    }
  }
});
