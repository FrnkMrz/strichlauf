motif('Stabhochsprung',{
  figures:{
    poleVault:{time:1700,once:true,poses:[
      '5,-37 3,-29 0,-15 -3,-22 0,-19 8,-24 11,-22 8,-10 5,0 -5,-9 -13,-7',
      '5,-37 3,-29 0,-15 9,-36 9,-44 12,-29 15,-36.5 8,-10 6,-1 -5,-9 -12,-6',
      '3,-44 1,-37 -3,-23 8,-43 9,-51 8,-37 12,-43 5,-22 2,-13 -7,-14 -13,-7',
      '-2,-39 -2,-32 3,-21 2,-41 5,-49 1,-33 6,-41 9,-29 12,-39 11,-26 17,-34',
      '-13,-40 -8,-44 3,-46 -8,-36 -7,-29 -2,-51 5,-54 12,-42 19,-35 10,-40 16,-32',
      '-1,-52 0,-44 2,-31 8,-48 14,-53 -8,-49 -14,-54 6,-23 8,-14 0,-22 1,-13',
      '2,-34 0,-26 -3,-13 7,-24 14,-26 -7,-24 -13,-27 7,-17 13,-12 6,-14 11,-11',
      '5,-43 3,-35 0,-21 10,-29 15,-33 -4,-29 -9,-25 7,-17 7,-9 -4,-15 -8,-10',
      '4,-37 2,-29 0,-15 7,-21 12,-25 -4,-23 -7,-17 7,-9 4,0 -4,-8 -11,-5'
    ],
      air:'<path data-do="pole" stroke="#f2c230" stroke-width="2.4" stroke-linecap="round" d="M0 0V1"/>'}
  },
  things:{
    vaultbar:'<path d="M10 1V-10H58V1Z" fill="#6f7bf0" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M10-5.5H58" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 1V-43M6-3V-47" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7-37 7-41" fill="none" stroke="#d21f2b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 1-6-2V1Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/>'
  },
  rules:{
    POLEVAULT:{ten:true},
    poleVault:{over:[-62,64]}
  }
});
