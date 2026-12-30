motif('Mit Bügelbrett',{
  figures:{
    ironing:{time:700,poses:[
      '4,-38 2,-30 0,-16 -2,-23 4,-18 7,-24 10,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 -2,-21 4,-16 7,-22 10,-16 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -2,-23 4,-18 7,-24 10,-18 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 -2,-21 4,-16 7,-22 10,-16 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M-20 3 8 8M-16 8 14 3" stroke="#8b90a0" stroke-width="1.8" stroke-linecap="round"/><path d="M-26-3H16Q25-3 27 0 25 3 16 3H-26Z" fill="#9fb0f5" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/></g>'}
  },
  rules:{
    IRONING:{people:1,once:true,moves:true,
      scene(x,{person,behind,random}){random()<.5?behind('ironing',90):person(x+90,'ironing',{v:-58,left:true})}
    },
    ironing:{foot:true}
  }
});
