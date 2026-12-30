// Three cups, one pea, and of course it is never where everybody thinks. One wins on purpose, one keeps a lookout.
// One plays, one wins on purpose, one falls for it and one keeps a lookout.
motif('Hütchenspieler',{
  figures:{
    shellGame:{time:900,poses:[
      '0,-37 0,-29 0,-15 6,-23 5,-18 -6,-23 -5,-18 -2,-8 -4,0 2,-8 4,0',
      '1,-36.5 0,-29 0,-15 8,-24 10,-19 -4,-23 0,-18 -2,-8 -4,0 2,-8 4,0',
      '0,-37 0,-29 0,-15 6,-23 5,-18 -6,-23 -5,-18 -2,-8 -4,0 2,-8 4,0',
      '-1,-36.5 0,-29 0,-15 4,-23 0,-18 -8,-24 -10,-19 -2,-8 -4,0 2,-8 4,0'
    ],
      floor:'<path d="M-13 1-10-14M13 1 10-14" fill="none" stroke="#20242f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19-17H19V-13H-19Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle data-do="pea" cy="-19" r="1.9" fill="#d6006e"/><g data-do="cups" data-n="0"><path d="M-4-17-2.6-25H2.6L4-17Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="cups" data-n="1"><path d="M-4-17-2.6-25H2.6L4-17Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="cups" data-n="2"><path d="M-4-17-2.6-25H2.6L4-17Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>',
      air:'<g data-do="follow" data-j="0"><path d="M-6-2H6V-3.5H4L3.5-9H-3.5L-4-3.5H-6Z" fill="#20242f" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3.6-4.5H3.6" fill="none" stroke="#d6006e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g>'},
    decoy:{time:700,poses:[
      '0,-34 0,-27 0,-13 6,-22 10,-27 5,-20 10,-26 -2,-6 -3,0 2,-6 3,0',
      '0,-34.6 0,-27.4 0,-13 7,-24 11,-32 6,-18 12,-20 -2,-6 -3,0 2,-6 3,0'
    ],
      air:'<g data-do="follow" data-j="4"><g data-do="bob"><path d="M-2-7H9V-1H-2Z" fill="#7fc79b" stroke="#20242f" stroke-width="1.1"/><circle cx="3.5" cy="-4" r="1.5" fill="white"/></g></g><g data-do="follow" data-j="0"><path d="M-5.2-1.4Q-5.4-6.8 0-6.8T5.2-1.4H10" fill="#3640d6" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'},
    lookout:{time:4200,poses:[
      '0,-37 0,-29 0,-15 7,-30 5,-36.5 7,-28 5,-36 -2,-8 -4,0 2,-8 4,0',
      '0,-37 0,-29 0,-15 7,-30 5,-36.5 7,-28 5,-36 -2,-8 -4,0 2,-8 4,0',
      '0,-37 0,-29 0,-15 3.9,-30 2.8,-36.5 3.9,-28 2.8,-36 -2,-8 -4,0 2,-8 4,0',
      '-0,-37 -0,-29 -0,-15 -7,-30 -5,-36.5 -7,-28 -5,-36 -2,-8 -4,0 2,-8 4,0',
      '-0,-37 -0,-29 -0,-15 -7,-30 -5,-36.5 -7,-28 -5,-36 -2,-8 -4,0 2,-8 4,0',
      '0,-37 0,-29 0,-15 3.9,-30 2.8,-36.5 3.9,-28 2.8,-36 -2,-8 -4,0 2,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4"><circle cx="-1.8" cy="0" r="2.6" fill="#20242f"/><circle cx="1.8" cy="0" r="2.6" fill="#20242f"/><circle cx="0" cy="0" r="0.8" fill="#9fb0f5"/></g>'}
  },
  rules:{
    SHELLGAME:{people:2,weather:['sun','mixed'],day:true,once:true,
      scene(x,{person}){person(x,'decoy',{size:.96});person(x+34,'shellGame');person(x+68,'ponder',{left:true});person(x+104,'lookout',{left:true,size:1.03})}
    }
  }
});
