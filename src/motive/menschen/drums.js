motif('Trommelgruppe',{
  figures:{
    bigDrum:{time:760,poses:[
      '0,-37 0,-29 0,-15 6,-27 8,-31 -4,-32 3,-41 -3,-8 -5,0 3,-8 5,0',
      '0,-36.5 0,-29 0,-15 6,-27 8,-31 5,-24 9,-20 -3,-8 -5,0 3,-8 5,0'
    ],
      air:'<circle cx="13" cy="-18" r="12" fill="white" stroke="#20242f" stroke-width="2.6"/><circle cx="13" cy="-18" r="8" fill="none" stroke="#d6006e" stroke-width="1.6"/><g data-do="follow" data-j="6"><circle cx="3" cy="1" r="3" fill="#f2c230" stroke="#20242f" stroke-width="1.2"/></g>'},
    bongo:{time:420,poses:[
      '0,-36 0,-28 -3,-15 6,-24 10,-19 8,-28 19,-27 -4,-8 -5,0 1,-8 2,0',
      '0,-35.5 0,-28 -3,-15 6,-28 9,-29 9,-23 20,-18 -4,-8 -5,0 1,-8 2,0'
    ],
      floor:'<path d="M4-17H15L13 0H6ZM17-15H26L24.5 0H18.5Z" fill="#c58a4a" stroke="#20242f" stroke-width="1.7" stroke-linejoin="round"/><path d="M4-17H15M17-15H26" stroke="white" stroke-width="2.6"/>'}
  },
  rules:{
    DRUMS:{people:1,once:true,
      scene(x,{person}){for(const [i,name] of ['drummer','bigDrum','bongo','drummer'].entries())person(x+i*32,name,{left:true,size:[1,1,.95,.9][i]})}
    }
  }
});
