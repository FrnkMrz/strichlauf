motif('Trickradfahrer',{
  figures:{
    trick:{time:700,poses:[
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 5.6,-17.0 4.0,-7.0 2.4,-17.0 -4.0,-7.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 4.0,-15.0 0.0,-3.0 4.0,-19.0 -0.0,-11.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 2.4,-17.0 -4.0,-7.0 5.6,-17.0 4.0,-7.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 4.0,-19.0 -0.0,-11.0 4.0,-15.0 0.0,-3.0'
    ],
      air:'<circle cx="-14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="-14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><circle cx="14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><path d="M-14-7-6-21H8L0-7H-14M-6-21 0-7M7-23 14-7" fill="none" stroke="#1d8a5f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path class="x" d="M-9-23H-3M7-23 11-25"/>'},
    wheelie:{time:900,poses:[
      '-21.2,-47.1 -19.2,-39.7 -18.2,-25.3 -12.0,-35.2 -6.0,-37.4 -12.0,-35.2 -6.0,-37.4 -4.7,-26.9 0.2,-18.1 -7.2,-25.0 -6.1,-13.2',
      '-21.2,-47.1 -19.2,-39.7 -18.2,-25.3 -12.0,-35.2 -6.0,-37.4 -12.0,-35.2 -6.0,-37.4 -4.7,-24.4 -0.5,-12.5 -7.2,-27.5 -5.4,-18.8',
      '-21.2,-47.1 -19.2,-39.7 -18.2,-25.3 -12.0,-35.2 -6.0,-37.4 -12.0,-35.2 -6.0,-37.4 -7.2,-25.0 -6.1,-13.2 -4.7,-26.9 0.2,-18.1',
      '-21.2,-47.1 -19.2,-39.7 -18.2,-25.3 -12.0,-35.2 -6.0,-37.4 -12.0,-35.2 -6.0,-37.4 -7.2,-27.5 -5.4,-18.8 -4.7,-24.4 -0.5,-12.5'
    ],
      air:'<g transform="rotate(-38 -14 -7)"><circle cx="-14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="-14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><circle cx="14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><path d="M-14-7-6-21H8L0-7H-14M-6-21 0-7M7-23 14-7" fill="none" stroke="#1d8a5f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path class="x" d="M-9-23H-3M7-23 11-25"/></g>'}
  },
  rules:{
    WHEELIE:{people:1,weather:['sun','mixed'],once:true,moves:true,
      scene(x,{behind,random,some}){const it=behind('trick',130);it.act=['come',...some('trick',['wheelie','stoppie','hop','flip','turn','spin'],2+Math.floor(random()*4)).flatMap(what=>random()<.5?[what]:[what,'ride'])];it.at=0;it.face=1}
    }
  }
});
