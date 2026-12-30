// Two on one tether. The dark glasses and the three dots are for the one who does not see.
// Two on one tether: who sees runs ahead of who does not, both in step.
motif('Blinder Läufer mit Begleitung',{
  figures:{
    guide:{time:740,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 11H-5Z" fill="#9fb0f5" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'},
    blind:{time:740,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 11H-5Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><circle cx="-2.2" cy="4" r="1.1" fill="#20242f"/><circle cx="1.8" cy="4" r="1.1" fill="#20242f"/><circle cx="-.4" cy="7.5" r="1.1" fill="#20242f"/></g><g data-do="follow" data-j="0"><path d="M-3-1.5H5.5V1.3H1Z" fill="#20242f"/></g><g data-do="follow" data-j="4"><path d="M0 0Q12 8 24 0" fill="none" stroke="#e8602c" stroke-width="1.8" stroke-linecap="round"/></g>'}
  },
  rules:{
    GUIDE:{people:1,once:true,group:true,
      scene(x,{person,edge}){person(edge-30,'guide',{v:86,shift:0});person(edge-54,'blind',{v:86,shift:0})}
    },
    blind:{foot:true},
    guide:{foot:true}
  }
});
