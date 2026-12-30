// Starting blocks left on the track when the sprinters shoot off.
motif('Startblöcke',{
  figures:{
    starter:{time:3000,poses:[
      '0,-37 0,-29 0,-15 6,-34 8,-43 -5,-22 -4,-15 -2,-8 -4,0 2,-8 4,0',
      '0,-37 0,-29 0,-15 6,-34 7,-43.5 -5,-22 -4,-15 -2,-8 -4,0 2,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M0 0V-5M0-1 3 0" fill="none" stroke="#20242f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g data-do="pulse" data-p="0"><circle cx="1" cy="-9" r="3" fill="#dfe2ea"/><circle cx="4" cy="-12" r="2.2" fill="#dfe2ea"/></g></g><g data-do="follow" data-j="0"><path d="M-5.2-1.4Q-5.4-6.8 0-6.8T5.2-1.4H10" fill="#d21f2b" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'},
    blocks:{time:3000,poses:[
      '15,-17 8,-18 -6,-13 9,-9 11,0 8,-9 10,0 5,-10 -4,-3 -4,-2 -14,0',
      '15,-17 8,-18 -6,-13 9,-9 11,0 8,-9 10,0 5,-10 -4,-3 -4,-2 -14,0',
      '17,-19 10,-21 -5,-23 10,-10 12,0 9,-10 11,0 4,-13 -4,-3 -5,-12 -14,-2',
      '17,-19 10,-21 -5,-23 10,-10 12,0 9,-10 11,0 4,-13 -4,-3 -5,-12 -14,-2'
    ],
      floor:'<path d="M-19 0H-1M-16 0-11-7M-7 0-2-6" fill="none" stroke="#d6006e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 12.5H-6Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3.4 4H2.8L2.3 9.5H-4Z" fill="white" stroke="#20242f" stroke-width="0.8" stroke-linejoin="round"/></g>'}
  },
  things:{
    startblock:'<path d="M-19 0H-1M-16 0-11-7M-7 0-2-6" fill="none" stroke="#d6006e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    SPRINTSTART:{sights:1,weather:['sun','rain','mixed'],day:true,once:true,wide:true,
      scene(x,{put,person,things}){person(x,'starter');for(const i of [0,1]){put(x+36+i*42,things.startblock,{back:true});person(x+36+i*42,'blocks',{shift:0,sprint:{at:0,wait:850+i*140,stage:0}})}return 150}
    }
  }
});
