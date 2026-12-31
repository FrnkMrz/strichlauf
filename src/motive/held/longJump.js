// Into the sand, over the bar with the back first, and over the bar with a pole.
motif('Weitsprung',{
  figures:{
    longJump:{time:680,once:true,poses:[
      '5,-36 3,-28 0,-15 9,-20 14,-25 -4,-25 -9,-19 8,-10 6,0 -4,-9 -13,-7',
      '6,-45 4,-37 0,-23 10,-40 15,-47 -4,-32 -10,-28 11,-22 13,-13 -5,-15 -9,-6',
      '3,-51 2,-43 0,-29 9,-48 16,-51 -5,-45 -9,-50 8,-22 13,-14 -4,-22 -10,-16',
      '5,-40 4,-32 -2,-20 13,-30 20,-25 11,-27 18,-22 10,-22 20,-15 8,-19 18,-12',
      '6,-29 3,-22 -5,-10 11,-19 18,-18 9,-17 15,-14 6,-11 12,0 3,-9 8,0',
      '9,-28 5,-22 -2,-11 12,-19 17,-22 10,-16 15,-17 6,-11 7,0 2,-9 2,0',
      '5,-36 3,-28 0,-15 7,-21 12,-24 -4,-23 -7,-17 7,-9 5,0 -5,-9 -9,-3'
    ]}
  },
  things:{
    sandpit:'<path d="M-4 1V-1.5H6V1Z" fill="white" stroke="#20242f" stroke-width="1.3" stroke-linejoin="round"/><path d="M10 2Q14-5 24-4 40-7 56-4 74-6 82 2Z" fill="#ecc88e"/><path d="M22-1.5H26M38-2.5H43M56-1.5H61" fill="none" stroke="#c58a4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 1V-13M94 1V-17" fill="none" stroke="#8a5a33" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    LONGJUMP:{ten:true},
    longJump:{over:[-26,34]}
  }
});
