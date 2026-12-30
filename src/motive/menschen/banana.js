motif('Banane',{
  figures:{
    bananaRunner:{time:760,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M3-15q9 12 3 24-3 6-10 5 4-13 1-27Z" fill="#f2c230" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6" cy="-5" r="1.2" fill="#20242f"/></g>'},
    banana:{time:1300,poses:[
      '0,-37 0,-29 0,-15 7,-24 7,-33 -5,-22 -4,-14 -2,-8 -4,0 2,-8 4,0',
      '0.8,-36.5 0,-29 0,-15 8,-21 11,-25 -5,-22 -4,-14 -2,-8 -4,0 2,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4" data-from="7,-33"><path d="M6-40Q14-37 13-28Q10-29 9-33Q8-36 6-40Z" fill="#f2c230" stroke="#20242f" stroke-width="1.5"/></g>'}
  },
  rules:{
    BANANA:{people:1,weather:['sun','mixed'],once:true,moves:true,
      scene(x,{person}){person(x+90,'bananaRunner',{v:-48,left:true})}
    },
    banana:{beside:{WATER:42,BAKERY:42},halt:true},
    bananaRunner:{foot:true}
  }
});
