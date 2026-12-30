motif('Hochsprung',{
  figures:{
    highJump:{time:1000,once:true,poses:[
      '5,-37 3,-29 0,-15 9,-22 14,-26 -4,-24 -9,-18 8,-10 5,0 -5,-9 -13,-7',
      '3,-41 1,-33 0,-19 7,-39 9,-46 -6,-37 -8,-44 9,-22 6,-13 -2,-10 -5,0',
      '4,-52 1,-45 -2,-31 9,-47 14,-51 -5,-47 -10,-52 5,-33 2,-24 -4,-22 -7,-13',
      '14,-45 7,-46 -5,-47 12,-40 18,-38 8,-40 12,-34 -13,-42 -17,-33 -12,-41 -18,-32',
      '15,-32 9,-37 -1,-45 15,-36 21,-33 11,-31 16,-26 -10,-49 -17,-44 -9,-47 -17,-42',
      '14,-19 8,-21 -4,-26 13,-15 20,-13 9,-15 14,-12 -9,-36 -15,-44 -8,-34 -16,-41',
      '9,-24 5,-18 -5,-14 10,-16 15,-13 0,-14 -5,-12 2,-22 9,-14 1,-20 7,-13',
      '6,-42 4,-34 0,-20 10,-28 15,-31 -4,-28 -9,-24 7,-16 8,-8 -4,-14 -9,-9',
      '4,-37 2,-29 0,-15 7,-21 12,-25 -4,-23 -7,-17 7,-9 4,0 -4,-8 -11,-5'
    ]}
  },
  things:{
    highbar:'<path d="M10 1V-10H58V1Z" fill="#6f7bf0" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M10-5.5H58" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 1V-40M6-3V-44" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7-34 7-38" fill="none" stroke="#d21f2b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    HIGHJUMP:{ten:true},
    highJump:{over:[-36,62]}
  }
});
