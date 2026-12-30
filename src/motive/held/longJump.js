// Into the sand, over the bar with the back first, and over the bar with a pole.
motif('Weitsprung',{
  figures:{
    longJump:{time:900,once:true,poses:[
      '5,-36 3,-28 0,-15 9,-20 14,-25 -4,-25 -9,-19 8,-10 6,0 -4,-9 -13,-7',
      '6,-44 4,-36 0,-22 10,-39 15,-46 -4,-31 -10,-27 11,-21 13,-12 -5,-14 -9,-5',
      '3,-53 2,-45 0,-31 8,-51 13,-57 -5,-50 -8,-57 6,-23 1,-15 -4,-23 -10,-17',
      '2,-51 2,-43 0,-29 11,-46 19,-46 9,-42 18,-41 9,-25 15,-18 5,-23 11,-17',
      '5,-42 4,-34 -2,-22 13,-32 20,-27 12,-29 19,-24 11,-24 21,-19 10,-21 20,-15',
      '5,-31 2,-24 -6,-12 11,-21 18,-19 10,-19 16,-16 5,-13 14,-3 4,-10 12,-1',
      '10,-28 5,-22 -3,-11 13,-19 18,-23 11,-16 17,-17 6,-12 7,0 3,-9 3,0',
      '5,-36 3,-28 0,-15 7,-21 12,-24 -4,-23 -7,-17 7,-9 5,0 -5,-9 -9,-3'
    ]}
  },
  things:{
    sandpit:'<path d="M-4 1V-1.5H6V1Z" fill="white" stroke="#20242f" stroke-width="1.3" stroke-linejoin="round"/><path d="M10 2Q14-5 24-4 40-7 56-4 74-6 82 2Z" fill="#ecc88e"/><path d="M22-1.5H26M38-2.5H43M56-1.5H61" fill="none" stroke="#c58a4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 1V-13M94 1V-17" fill="none" stroke="#8a5a33" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    LONGJUMP:{ten:true},
    longJump:{over:[-44,48]}
  }
});
