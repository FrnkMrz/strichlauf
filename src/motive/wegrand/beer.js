motif('Biergarten',{
  figures:{
    toast:{time:1900,poses:[
      '0,-33 -1,-26 -1,-12 6,-21 12,-20 4,-18 9,-17 7,-12 7,0 6,-11 9,0',
      '0,-33 -1,-26 -1,-12 6,-24 13,-27 4,-18 9,-17 7,-12 7,0 6,-11 9,0',
      '-1,-34 -1,-26 -1,-12 6,-24 7,-31 4,-18 9,-17 7,-12 7,0 6,-11 9,0'
    ],
      floor:'<path class="x" stroke-width="2.4" d="M-9-9H5M-6-9V0M2-9V0"/>',
      air:'<g data-do="follow" data-j="4"><path d="M-2-5H4V3H-2Z" fill="#f2c230" stroke="#20242f" stroke-width="1.4"/><path d="M-3-7a2 2 0 0 1 3-1 2 2 0 0 1 4 1V-4H-3Z" class="w" stroke-width="1"/><path class="x" stroke-width="1.4" d="M4-3h2.5v4H4"/></g>'}
  },
  things:{
    beer:'<path class="x" stroke-width="2.6" d="M-15-18H15M-10-18-13 0M10-18 13 0"/><path d="M-3-25H3V-18H-3Z" fill="#f2c230" stroke="#20242f" stroke-width="1.3"/>',
    chestnut:'<path d="M0 1V-26" stroke="#a67c52" stroke-width="5" stroke-linecap="round"/><path d="M-26-28q-4-10 6-14 2-12 14-12 10-7 18 1 12 0 13 12 6 8-2 13Z" fill="#1d8a5f" fill-opacity=".85"/><circle cx="-13" cy="-36" r="2" fill="#f2c230"/><circle cx="0" cy="-33" r="2" fill="#d6006e"/><circle cx="13" cy="-36" r="2" fill="#f2c230"/>'
  },
  rules:{
    BEER:{sights:1,dark:1,weather:['sun','mixed'],once:true,wide:true,
      scene(x,{put,person,things}){put(x+24,things.chestnut,{back:true});person(x,'toast');put(x+24,things.beer);person(x+48,'toast',{left:true});return 130}
    }
  }
});
