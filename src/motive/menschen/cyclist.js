motif('Radfahrer',{
  figures:{
    cyclist:{time:700,poses:[
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 5.6,-17.0 4.0,-7.0 2.4,-17.0 -4.0,-7.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 4.0,-15.0 0.0,-3.0 4.0,-19.0 -0.0,-11.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 2.4,-17.0 -4.0,-7.0 5.6,-17.0 4.0,-7.0',
      '5,-43 2,-36 -6,-24 5,-28 11,-26 5,-28 11,-26 4.0,-19.0 -0.0,-11.0 4.0,-15.0 0.0,-3.0'
    ],
      air:'<circle cx="-14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="-14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><circle cx="14" cy="-7" r="8" fill="none" stroke="#20242f" stroke-width="2"/><path data-do="spin" data-x="14" data-y="-7" data-r="8" d="M-7 0H7M0-7V7" stroke="#8b90a0" stroke-width="1"/><path d="M-14-7-6-21H8L0-7H-14M-6-21 0-7M7-23 14-7" fill="none" stroke="#d6006e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path class="x" d="M-9-23H-3M7-23 11-25"/><path class="l" data-do="pulse" data-p="0" d="M16-30l3-3M18-26h4M13-32v-4"/>'}
  },
  rules:{
    CYCLIST:{people:1,moves:true,
      scene(x,{behind}){behind('cyclist',150)}
    }
  }
});
