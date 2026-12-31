// One looks through the instrument, the other holds the pole with the reflector and gives a sign when it stands straight. Now and then the beam goes over and back.
motif('Vermessungsteam',{
  figures:{
    vermesser:{time:1200,poses:[
      '3,-35 0,-28 -1,-14 7,-24 12,-28 -5,-22 -7,-16 4,-8 5,0 -4,-8 -5,0',
      '3,-35 0,-28 -1,-14 7,-25 13,-29 -5,-22 -7,-16 4,-8 5,0 -4,-8 -5,0'
    ],
      floor:'<path class="x" d="M10 0 16-26 22 0M16-26V0"/><path d="M12-33H20V-26H12Z" fill="#f2c230" stroke="#20242f" stroke-width="1.4" stroke-linejoin="round"/><path d="M20-29.5H23" stroke="#20242f" stroke-width="2.6"/><path data-do="phase" data-t="3000" data-a="1500" data-b="2300" d="M25-29.5H109" stroke="#d21f2b" stroke-width="1.3" stroke-dasharray="3 2.5"/>'},
    reflektor:{time:3600,poses:[
      '0,-37 0,-29 0,-15 6,-23 12,-20 -5,-22 -5,-14 2,-8 3,0 -2,-8 -3,0',
      '0.6,-36.6 0,-29 0,-15 6,-23 12,-20 -5,-22 -5,-14 2,-8 3,0 -2,-8 -3,0',
      '0,-37 0,-29 0,-15 6,-23 12,-20 -7,-33 -9,-42 2,-8 3,0 -2,-8 -3,0',
      '0,-37 0,-29 0,-15 6,-23 12,-20 -7,-33 -5,-42 2,-8 3,0 -2,-8 -3,0'
    ],
      floor:'<path d="M12 1V-26" stroke="#20242f" stroke-width="4.2" stroke-linecap="round"/><path d="M12 0V-26" stroke="white" stroke-width="2.2"/><path d="M12-2V-7M12-12V-17M12-22V-26" stroke="#d21f2b" stroke-width="2.2"/><circle cx="12" cy="-29.5" r="5" fill="#f2c230" stroke="#20242f" stroke-width="1.6"/><circle cx="12" cy="-29.5" r="2.2" fill="white" stroke="#20242f" stroke-width="1"/>',
      air:'<g data-do="follow" data-j="1"><path d="M-4 0H4L3.5 13H-3.5Z" fill="#e8602c" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3.6 7H3.6" stroke="white" stroke-width="1.8"/></g>'}
  },
  rules:{
    VERMESSER:{people:1,once:true,
      scene(x,{person}){person(x-36,'vermesser');person(x+92,'reflektor',{left:true})}
    }
  }
});
