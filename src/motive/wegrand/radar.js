// It flashes when the hero comes past. Too fast!
motif('Radarkontrolle',{
  figures:{
    officer:{time:2400,poses:[
      '0,-37 0,-29 0,-15 7,-28 13,-33 6,-25 12,-31 -2,-8 -4,0 2,-8 4,0',
      '1,-36.5 0,-29 0,-15 7,-28 13,-33 6,-25 12,-31 -2,-8 -4,0 2,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-5.6-1.8V-4L-6.5-7Q0-9 6.5-7L5.6-4V-1.8H9V-.6H-5.6Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="1"><path d="M-4 1H4L3 13H-4Z" fill="#f2e04a" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g><g data-do="follow" data-j="4"><path d="M0 3V-6" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-10.5" r="5" fill="white" stroke="#20242f" stroke-width="1.4"/><circle cx="0" cy="-10.5" r="2.7" fill="#d21f2b"/></g>'}
  },
  things:{
    radar:'<path d="M-6 1 0-14 6 1M0-14V1" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10-30H8V-14H-10Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-3" cy="-22" r="4.6" fill="white" stroke="#20242f" stroke-width="1.6"/><circle cx="-3" cy="-22" r="2" fill="#20242f"/><circle cx="5" cy="-26" r="1.6" fill="#d21f2b"/><g data-do="during" data-a="0" data-b="150"><path d="M-10-34-54-56V-2L-10-14Z" fill="#ffe873" fill-opacity=".6"/><circle cx="-3" cy="-22" r="7" fill="#fff6c4"/></g><g data-do="during" data-a="300" data-b="450"><path d="M-10-34-54-56V-2L-10-14Z" fill="#ffe873" fill-opacity=".6"/><circle cx="-3" cy="-22" r="7" fill="#fff6c4"/></g>'
  },
  rules:{
    RADAR:{sights:2,dark:1,once:true,
      scene(x,{put,person,things}){put(x+16,things.radar,{age:0,trap:true});person(x+46,'officer',{left:true});return 110}
    }
  }
});
