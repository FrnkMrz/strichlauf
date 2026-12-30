// Only a dent: a warning triangle, and the two of them swap addresses.
motif('Blechschaden',{
  figures:{
    note:{time:1000,poses:[
      '1,-37 0,-29 0,-15 6,-22 10,-23 4,-22 11,-20 -3,-8 -4,0 3,-8 4,0',
      '2,-36.5 0,-29 0,-15 6,-22 10,-23 5,-23 13,-22 -3,-8 -4,0 3,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M-1-6H7V4H-1Z" fill="white" stroke="#20242f" stroke-width="1.3"/><path d="M1-3H5M1 0H5" stroke="#8b90a0" stroke-width="1"/></g>'}
  },
  things:{
    crash:'<g transform="translate(-34 0) scale(.8)"><path d="M-32-6V-15Q-32-19-27-19L-17-20-9-32H9L19-20 28-18Q32-17 32-12V-6Z" fill="#9fb0f5" stroke="#20242f" stroke-width="3" stroke-linejoin="round"/><path d="M-14-20H16L8-29H-7Z" fill="white" stroke="#20242f" stroke-width="1.8"/><circle cx="-18" cy="-5" r="6" fill="#20242f"/><circle cx="-18" cy="-5" r="2.4" fill="white"/><circle cx="18" cy="-5" r="6" fill="#20242f"/><circle cx="18" cy="-5" r="2.4" fill="white"/></g><g transform="translate(20 0) scale(-.8 .8)"><path d="M-32-6V-15Q-32-19-27-19L-17-20-9-32H9L19-20 28-18Q32-17 32-12V-6Z" fill="#f2c230" stroke="#20242f" stroke-width="3" stroke-linejoin="round"/><path d="M-14-20H16L8-29H-7Z" fill="white" stroke="#20242f" stroke-width="1.8"/><circle cx="-18" cy="-5" r="6" fill="#20242f"/><circle cx="-18" cy="-5" r="2.4" fill="white"/><circle cx="18" cy="-5" r="6" fill="#20242f"/><circle cx="18" cy="-5" r="2.4" fill="white"/></g><path d="M-8-15-5-11-9-9-4-6M-6-15-9-12-5-9-9-6" fill="none" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><g data-do="pulse" data-p="0"><circle cx="-8" cy="-26" r="4" fill="#c3c7d0"/><circle cx="-4" cy="-33" r="5" fill="#dfe2ea"/></g><path d="M56 0 63-13 70 0Z" fill="white" stroke="#d21f2b" stroke-width="2.6" stroke-linejoin="round"/>'
  },
  rules:{
    CRASH:{sights:2,once:true,wide:true,
      scene(x,{put,person,things}){put(x+50,things.crash,{back:true,room:140});person(x+42,'note');person(x+66,'listen',{left:true});return 180}
    }
  }
});
