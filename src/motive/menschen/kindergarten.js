// All on one rope, a grown-up in front and one behind.
motif('Kindergartengruppe',{
  figures:{
    nursery:{time:800,poses:[
      '1,-37 0,-29 0,-15 4,-23 8,-18 -4,-23 -6,-17 4,-8 7,0 -2,-7 -7,0',
      '1,-36 0,-28 0,-14 0,-21 3,-16 0,-21 2,-16 1,-7 0,0 1,-8 -3,-3',
      '1,-37 0,-29 0,-15 -4,-23 -6,-17 4,-23 8,-18 -2,-7 -7,0 4,-8 7,0',
      '1,-36 0,-28 0,-14 0,-21 2,-16 0,-21 3,-16 1,-8 -3,-3 1,-7 0,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 11H-5Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="1"><path d="M-9 13H10" stroke="#e8602c" stroke-width="1.7" stroke-linecap="round"/></g>'},
    nurseryKid:{time:640,poses:[
      '1,-37 0,-29 0,-15 4,-23 8,-18 -4,-23 -6,-17 4,-8 7,0 -2,-7 -7,0',
      '1,-36 0,-28 0,-14 0,-21 3,-16 0,-21 2,-16 1,-7 0,0 1,-8 -3,-3',
      '1,-37 0,-29 0,-15 -4,-23 -6,-17 4,-23 8,-18 -2,-7 -7,0 4,-8 7,0',
      '1,-36 0,-28 0,-14 0,-21 2,-16 0,-21 3,-16 1,-8 -3,-3 1,-7 0,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 11H-5Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="1"><path d="M-16 10H16" stroke="#e8602c" stroke-width="2.4" stroke-linecap="round"/></g>'}
  },
  rules:{
    KINDERGARTEN:{people:1,weather:['sun','rain','mixed'],day:true,once:true,group:true,slow:true,
      scene(x,{person}){for(let i=0;i<7;i++){const big=i===0||i===6;person(x+(6-i)*19,big?'nursery':'nurseryKid',{v:13,size:big?1:.6+i%3*.05})}}
    },
    nursery:{foot:true},
    nurseryKid:{foot:true}
  }
});
