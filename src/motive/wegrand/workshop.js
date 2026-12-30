motif('Autowerkstatt',{
  figures:{
    mechanic:{time:700,poses:[
      '1,-34 0,-27 0,-13 6,-31 5,-38 -6,-31 -5,-38 -2,-6 -3,0 2,-6 3,0',
      '0,-34 0,-27 0,-13 7,-31 7,-37 -6,-31 -5,-38 -2,-6 -3,0 2,-6 3,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M-4 1H4L3 13H-4Z" fill="#3a45d6" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><path d="M0 2V-6" fill="none" stroke="#8b90a0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2.5-10-1.5-7H1.5L2.5-10" fill="none" stroke="#8b90a0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>'}
  },
  things:{
    workshop:'<path d="M-46 1V-60H46V1Z" fill="#eef0f6" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-46-60H46V-56H-46Z" fill="#e8602c"/><path d="M-26 1V-38M26 1V-38M-28-37H28" fill="none" stroke="#8b90a0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(0 -36) scale(0.66)"><path d="M-32-6V-15Q-32-19-27-19L-17-20-9-32H9L19-20 28-18Q32-17 32-12V-6Z" fill="#f2c230" stroke="#20242f" stroke-width="2.6" stroke-linejoin="round"/><path d="M-14-20H16L8-29H-7Z" fill="white" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-18" cy="-5" r="6" fill="#20242f"/><circle cx="-18" cy="-5" r="2.4" fill="white"/><circle cx="18" cy="-5" r="6" fill="#20242f"/><circle cx="18" cy="-5" r="2.4" fill="white"/></g><circle cx="37" cy="-8" r="6.5" fill="#20242f"/><circle cx="37" cy="-8" r="2.6" fill="white"/><circle cx="37" cy="-19" r="6" fill="#20242f"/><circle cx="37" cy="-19" r="2.4" fill="white"/><path d="M-43-18H-32V1H-43Z" fill="#d21f2b" stroke="#20242f" stroke-width="1.4" stroke-linejoin="round"/><path d="M-43-12H-32M-43-6H-32" fill="none" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    WORKSHOP:{sights:2,once:true,wide:true,
      scene(x,{put,person,things}){put(x+46,things.workshop,{back:true,room:100});person(x+46,'mechanic',{size:.88});return 150}
    }
  }
});
