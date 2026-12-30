motif('Influencer',{
  figures:{
    influencer:{time:1300,poses:[
      '1,-37 0,-29 -2,-15 8,-31 12,-39 -7,-23 -2,-17 4,-8 6,0 -4,-8 -4,0',
      '-2,-37 0,-29 2,-15 8,-26 14,-32 -7,-23 0,-17 5,-8 5,0 -3,-8 -6,0',
      '2,-38 0,-30 -1,-15 6,-38 10,-46 -7,-36 -10,-44 4,-8 6,0 -4,-8 -5,0'
    ],
      air:'<g data-do="pulse" data-p="0"><path d="M20-52q-3-4-5-1-1 3 5 6 6-3 5-6-2-3-5 1Z" fill="#d6006e"/></g><g data-do="pulse" data-p=".5"><path d="M46-49q-2.5-3-4-1-1 2.5 4 5 5-2.5 4-5-1.5-2-4 1Z" fill="#d6006e"/></g>'}
  },
  things:{
    ringlight:'<path class="x" stroke-width="2" d="M0-24V-7M0-9-8 1M0-9 8 1M0-9V0"/><circle cx="0" cy="-34" r="9.5" fill="none" stroke="#20242f" stroke-width="4.6"/><circle cx="0" cy="-34" r="9.5" fill="none" stroke="#ffe27a" stroke-width="2.6"/><path class="f" d="M-2.5-39H2.5V-29H-2.5Z"/>'
  },
  rules:{
    INFLUENCER:{people:1,weather:['sun','mixed'],once:true,
      scene(x,{put,person,things}){put(x+34,things.ringlight);person(x,'influencer')}
    }
  }
});
