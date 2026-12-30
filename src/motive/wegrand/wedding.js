motif('Hochzeit',{
  figures:{
    bride:{time:2400,poses:[
      '0,-34 0,-27 0,-13 5,-20 11,-21 4,-19 10,-20 -2,-6 -3,0 2,-6 3,0',
      '2,-34 0,-27 0,-13 5,-20 11,-22 4,-19 10,-20 -2,-6 -3,0 2,-6 3,0'
    ],
      air:'<path class="w" stroke-width="1.8" stroke-linejoin="round" d="M0-26 12 1H-12Z"/><g data-do="follow" data-j="0"><path d="M-2-5q-12 5-12 24 8-6 9-20Z" fill="#dfe2ea" fill-opacity=".8"/></g><g data-do="follow" data-j="4"><circle cx="2" cy="-1" r="2.4" fill="#d6006e"/><circle cx="4.5" cy="-3.5" r="2.2" fill="#f2c230"/></g>'},
    groom:{time:2400,poses:[
      '0,-34 0,-27 0,-13 5,-20 11,-21 -5,-20 -4,-14 -2,-6 -3,0 2,-6 3,0',
      '2,-34 0,-27 0,-13 5,-20 11,-22 -5,-20 -4,-14 -2,-6 -3,0 2,-6 3,0'
    ],
      air:'<g data-do="follow" data-j="0"><path class="f" d="M-8-4H8V-6H5V-15H-5V-6H-8Z"/></g><path d="M-3-28.5 0-26.5-3-24.5ZM3-28.5 0-26.5 3-24.5Z" fill="#d6006e"/>'}
  },
  things:{
    heart:'<g data-do="bob"><path d="M0-44l-6-6a3.4 3.4 0 0 1 6-4 3.4 3.4 0 0 1 6 4Z" fill="#d6006e"/></g>'
  },
  rules:{
    WEDDING:{sights:1,weather:['sun','mixed'],once:true,
      scene(x,{put,person,things}){put(x+4,things.church,{back:true});person(x+46,'bride');person(x+76,'groom',{left:true});put(x+61,things.heart);return 150}
    }
  }
});
