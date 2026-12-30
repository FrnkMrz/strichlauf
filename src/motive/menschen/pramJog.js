motif('Laufkinderwagen',{
  figures:{
    pramJog:{time:720,poses:[
      '-13,-38 -15,-30 -17,-16 -8,-23 1,-24 -9,-21 0,-23 -10,-10 -13,-1 -20,-8 -28,-5',
      '-13,-36 -15,-28 -17,-14 -8,-23 1,-24 -9,-21 0,-23 -14,-7 -16,0 -14,-8 -22,-7',
      '-13,-38 -15,-30 -17,-16 -8,-23 1,-24 -9,-21 0,-23 -20,-8 -28,-5 -10,-10 -13,-1',
      '-13,-36 -15,-28 -17,-14 -8,-23 1,-24 -9,-21 0,-23 -14,-8 -22,-7 -14,-7 -16,0'
    ],
      air:'<path d="M1-25 13-10 34-7M13-10 22-20" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-19" r="3.8" fill="#d6006e"/><path d="M9-20 14-10Q24-7 29-14L22-15 16-24Z" fill="#e8602c" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M12-22Q14-31 25-28" fill="none" stroke="#e8602c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle class="w" cx="11" cy="-8.5" r="8.5" stroke-width="2.2"/><g data-do="spin" data-x="11" data-r="8.5" data-y="-8.5"><path class="x" d="M-8.5-0H8.5M0-8.5V8.5" stroke-width="1.1"/></g><circle class="w" cx="36" cy="-6" r="6" stroke-width="2.2"/><g data-do="spin" data-x="36" data-r="6" data-y="-6"><path class="x" d="M-6-0H6M0-6V6" stroke-width="1.1"/></g><path d="M36-6 34-24M34-24V-31" fill="none" stroke="#8b90a0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M34-31 42-28.5 34-26Z" fill="#f2c230" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/>'}
  },
  rules:{
    PRAMJOG:{people:1,once:true,moves:true,
      scene(x,{behind}){behind('pramJog',92)}
    },
    pramJog:{rush:6000,speed:88,pram:true}
  }
});
