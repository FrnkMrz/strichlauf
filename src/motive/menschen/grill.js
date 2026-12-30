motif('Grillen',{
  figures:{
    cook:{time:1500,poses:[
      '1,-37 0,-29 -1,-15 7,-22 12,-26 -5,-22 -2,-16 -3,-8 -5,0 3,-8 4,0',
      '2,-36.5 0,-29 -1,-15 7,-24 12,-31 -5,-22 -2,-16 -3,-8 -5,0 3,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-5-4V-9Q-8-13-4-14 0-17 4-14 8-13 5-9V-4Z" fill="white" stroke="#20242f" stroke-width="1.3" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><path d="M0 0 9 2M9 0V4H13V0" fill="none" stroke="#8b90a0" stroke-width="1.7" stroke-linecap="round"/></g>'}
  },
  things:{
    grill:'<path class="x" stroke-width="2.2" d="M-8-15-11 0M8-15 11 0M0-14V-3"/><path d="M-13-22H13Q12-13 0-13T-13-22Z" fill="#d6006e" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path class="x" stroke-width="1.8" d="M-15-22.5H15"/><path d="M-9-25H-2M2-25H9" stroke="#b5562a" stroke-width="3.4" stroke-linecap="round"/><path data-do="pulse" data-p="0" d="M-5-30q-3-4 0-7t0-7" fill="none" stroke="#c3c7d0" stroke-width="2" stroke-linecap="round"/><path data-do="pulse" data-p=".5" d="M5-30q-3-4 0-7t0-7" fill="none" stroke="#c3c7d0" stroke-width="2" stroke-linecap="round"/>'
  },
  rules:{
    GRILL:{people:1,weather:['sun','mixed'],once:true,
      scene(x,{put,person,things}){person(x,'cook');put(x+27,things.grill)}
    }
  }
});
