// Grandpa with his stick and grandma with her handbag.
// Hand in hand with time enough.
motif('Oma und Opa',{
  figures:{
    grandpa:{time:1900,poses:[
      '4,-35 1.5,-28 0,-15 5,-23 9,-19 -3.2,-23 -4.8,-17 3.2,-8 5.6,0 -1.6,-7 -5.6,0',
      '4,-34 1.5,-27 0,-14 5,-23 9,-19 0,-21 1.6,-16 0.8,-7 0,0 0.8,-8 -2.4,-3',
      '4,-35 1.5,-28 0,-15 5,-23 9,-19 3.2,-23 6.4,-18 -1.6,-7 -5.6,0 3.2,-8 5.6,0',
      '4,-34 1.5,-27 0,-14 5,-23 9,-19 0,-21 2.4,-16 0.8,-8 -2.4,-3 0.8,-7 0,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-5.6-1.2Q-5.5-6.5 0-6.5 5-6.5 5.5-2.5L9-1.5V-.5H-5.6Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><path d="M-3.5-1.5Q-3-5 0-4.5 2-4 2 0V18.5" fill="none" stroke="#8a5a33" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>'},
    grandma:{time:1900,poses:[
      '4,-35 1.5,-28 0,-15 5,-23 8,-18 -3.2,-23 -4.8,-17 3.2,-8 5.6,0 -1.6,-7 -5.6,0',
      '4,-34 1.5,-27 0,-14 5,-23 8,-18 0,-21 1.6,-16 0.8,-7 0,0 0.8,-8 -2.4,-3',
      '4,-35 1.5,-28 0,-15 5,-23 8,-18 3.2,-23 6.4,-18 -1.6,-7 -5.6,0 3.2,-8 5.6,0',
      '4,-34 1.5,-27 0,-14 5,-23 8,-18 0,-21 2.4,-16 0.8,-8 -2.4,-3 0.8,-7 0,0'
    ],
      air:'<g data-do="follow" data-j="0"><circle cx="-4.6" cy="-3.2" r="3" fill="#c3c7d0" stroke="#20242f" stroke-width="1.1"/><path d="M-5-1Q-4-5.5 1-5.2" fill="none" stroke="#c3c7d0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><g data-do="follow" data-j="2"><path d="M-4.5-2H4L6.5 5H-6.5Z" fill="#d6006e" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><path d="M-3 4Q0-4 3 4" fill="none" stroke="#20242f" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 3.5H5L4 10H-4Z" fill="#6f7bf0" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'}
  },
  rules:{
    GRANDPARENTS:{people:2,once:true,group:true,slow:true,
      scene(x,{person}){person(x,'grandma',{v:8,size:.93});person(x+23,'grandpa',{v:8})}
    },
    grandpa:{foot:true},
    grandma:{foot:true}
  }
});
