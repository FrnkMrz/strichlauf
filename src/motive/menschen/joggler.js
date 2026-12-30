motif('Jonglierender Läufer',{
  figures:{
    joggling:{time:760,poses:[
      '4,-38 2,-30 0,-16 8,-22 14,-31 -1,-22 6,-28 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 8,-20 14,-26 -1,-20 6,-22 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 8,-22 14,-31 -1,-22 6,-28 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 8,-20 14,-26 -1,-20 6,-22 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="0"><g data-do="spin" data-x="7" data-y="-8" data-r="8"><circle cx="0" cy="-8" r="2.6" fill="#3a45d6"/><circle cx="7" cy="4" r="2.6" fill="#f2c230"/><circle cx="-7" cy="4" r="2.6" fill="#d6006e"/></g></g>'}
  },
  rules:{
    JOGGLER:{people:1,once:true,moves:true,
      scene(x,{behind}){behind('joggling',84)}
    },
    joggling:{foot:true}
  }
});
