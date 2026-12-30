motif('Skateboard',{
  figures:{
    skateboard:{time:1400,poses:[
      '3,-37 1,-30 -2,-18 9,-29 15,-32 -7,-27 -13,-29 5,-12 6,-5 -7,-12 -7,-5',
      '4,-35 2,-28 -2,-16 9,-26 16,-27 -7,-26 -13,-25 6,-12 6,-5 -8,-11 -7,-5'
    ],
      air:'<path d="M-15-6q2 2 4 2H11q3 0 5-3" fill="none" stroke="#d6006e" stroke-width="2.8" stroke-linecap="round"/><circle class="f" cx="-9" cy="-1.3" r="2.3"/><circle class="f" cx="9" cy="-1.3" r="2.3"/>'}
  },
  rules:{
    SKATEBOARD:{people:1,weather:['sun','mixed'],moves:true,
      scene(x,{behind}){behind('skateboard',118)}
    }
  }
});
