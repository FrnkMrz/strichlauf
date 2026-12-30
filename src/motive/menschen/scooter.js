motif('Tretroller',{
  figures:{
    scooter:{time:900,poses:[
      '5,-37 3,-30 -1,-17 9,-27 13,-25 8,-24 13,-24 3,-10 2,-4 -6,-10 -10,-2',
      '6,-36 4,-29 0,-16 9,-26 13,-25 8,-24 13,-24 3,-10 2,-4 4,-9 -1,0'
    ],
      air:'<path class="x" stroke-width="2.6" d="M-9-3H9L13-25M10-25H17"/><path class="r" d="M10-25H16"/><circle class="f" cx="-10" cy="-2" r="3"/><circle class="f" cx="11" cy="-2" r="3"/>'}
  },
  rules:{
    SCOOTER:{people:1,weather:['sun','mixed'],moves:true,
      scene(x,{behind}){behind('scooter',108,.8)}
    }
  }
});
