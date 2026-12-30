motif('Läufer im Saurierkostüm',{
  figures:{
    trex:{time:720,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-5 17Q-19 17-29 7-17 10-9 3-8-6-5-14-1-19 6-18L17-17Q20-13 17-9L7-7Q8 0 7 7 6 14 3 17Z" fill="#6f7bf0" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M9-9 10.5-6.5 12-9 13.5-6.5 15-9" fill="white" stroke="#20242f" stroke-width=".8"/><circle cx="6" cy="-14" r="1.5" fill="#20242f"/><circle cx="1" cy="-3" r="4" fill="white" stroke="#20242f" stroke-width="1"/><circle cx="1.2" cy="-2.7" r="2.8" fill="#d6006e"/><path d="M7 2 12 4 11 7" fill="none" stroke="#20242f" stroke-width="1.8" stroke-linecap="round"/></g>'}
  },
  rules:{
    TREX:{people:1,once:true,moves:true,
      scene(x,{behind}){behind('trex',92)}
    },
    trex:{foot:true}
  }
});
