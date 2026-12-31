// Hero slaps a high five with roadside spectators while jogging past.
motif('High Five im Lauf',{
  figures:{
    highFive:{time:540,poses:[
      '3,-37 1,-29 0,-15 9,-35 14,-44 -6,-23 -10,-17 6,-8 10,0 -6,-8 -11,-2',
      '4,-36 2,-28 0,-14 10,-36 15,-45 -4,-22 -7,-16 0,-7 -1,0 1,-8 -4,-3',
      '3,-37 1,-29 0,-15 9,-35 14,-44 -6,-23 -10,-17 -6,-8 -11,-2 6,-8 10,0',
      '4,-36 2,-28 0,-14 10,-36 15,-45 -4,-22 -7,-16 1,-8 -4,-3 0,-7 -1,0'
    ],
      air:'<g data-do="pulse" data-p="0"><path d="M16-48L19-51M18-44L22-45M16-40L19-38" fill="none" stroke="#f2b824" stroke-width="1.8" stroke-linecap="round"/></g>'}
  },
  rules:{
    highFive:{shown:'HIGHFIVE'},
    HIGHFIVE:{weather:['sun','mixed','rain','winter']}
  }
});
