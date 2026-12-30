motif('Mit Ananas auf dem Kopf',{
  figures:{
    pineapple:{time:700,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-1-13-5-19-1.5-17 0-22 1.5-17 5-19 1-13Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/><ellipse cx="0" cy="-9" rx="4.8" ry="6" fill="#f2c230" stroke="#20242f" stroke-width="1.3"/><path d="M-4-11 2-4M-2-14 4-7M4-11-2-4M2-14-4-7" stroke="#b9772a" stroke-width=".9"/></g>'}
  },
  rules:{
    PINEAPPLE:{people:1,once:true,moves:true,
      scene(x,{behind}){behind('pineapple',88)}
    },
    pineapple:{foot:true}
  }
});
