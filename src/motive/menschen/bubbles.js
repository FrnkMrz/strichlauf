motif('Seifenblasen',{
  figures:{
    bubbles:{time:1900,poses:[
      '1,-37 0,-29 0,-15 6,-25 11,-31 -5,-22 -3,-15 -3,-8 -4,0 3,-8 4,0',
      '2,-36.5 0,-29 0,-15 6,-26 9,-33 -5,-22 -3,-15 -3,-8 -4,0 3,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M0 0V-5" stroke="#d6006e" stroke-width="1.6"/><circle cy="-7" r="2.2" fill="none" stroke="#d6006e" stroke-width="1.3"/></g><g fill="none" stroke="#6f7bf0" stroke-width="1.4"><circle data-do="pulse" data-p="0" cx="22" cy="-38" r="4"/><circle data-do="pulse" data-p=".3" cx="31" cy="-46" r="5.5"/><circle data-do="pulse" data-p=".6" cx="38" cy="-36" r="3"/><circle data-do="pulse" data-p=".8" cx="45" cy="-49" r="4"/></g>'}
  },
  rules:{
    BUBBLES:{people:1,weather:['sun','mixed'],day:true,once:true,
      scene(x,{person}){person(x,'bubbles',{size:.8});person(x+44,'kid',{size:.6,left:true})}
    }
  }
});
