motif('Kletterfelsen',{
  figures:{
    climber:{time:2600,poses:[
      '-1,-39 -1,-32 -2,-19 4,-37 7,-43 4,-30 7,-29 4,-19 6,-14 1,-12 4,-6',
      '-1,-43 -1,-36 -2,-23 4,-36 7,-38 4,-38 7,-46 4,-20 6,-15 3,-19 5,-12'
    ],
      air:'<path class="a" stroke-width="1.4" d="M0-50Q-4-40 0-24"/>'}
  },
  things:{
    rock:'<path d="M-6 2-2-20 4-38 14-58H34L42-40 52-28 58 2Z" fill="#dfe2ea" stroke="#8b90a0" stroke-width="2" stroke-linejoin="round"/><path class="a" stroke-width="1.6" d="M18-48l6 9-4 12M36-30l-6 10 5 9M8-14l8 5"/>'
  },
  rules:{
    ROCK:{sights:1,weather:['sun','mixed'],once:true,wide:true,
      scene(x,{put,person,things}){put(x+10,things.rock,{back:true});person(x-1,'climber',{back:true});return 130}
    }
  }
});
