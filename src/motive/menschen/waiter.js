motif('Kellner im Lauf',{
  figures:{
    waiter:{time:640,poses:[
      '4,-38 2,-30 0,-16 7,-29 10,-37 -1,-23 1,-17 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 7,-27 10,-35 -1,-21 1,-15 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 7,-29 10,-37 -1,-23 1,-17 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 7,-27 10,-35 -1,-21 1,-15 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M-8-1.5H9" stroke="#20242f" stroke-width="2.2" stroke-linecap="round"/><path d="M-5-3V-9H-1V-3ZM3-3V-11H6V-3Z" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/></g><g data-do="follow" data-j="1"><path d="M0 2-4 0V4ZM0 2 4 0V4Z" fill="#d6006e"/></g>'}
  },
  rules:{
    WAITER:{people:1,weather:['sun','mixed'],once:true,moves:true,
      scene(x,{behind}){behind('waiter',76)}
    },
    waiter:{foot:true}
  }
});
