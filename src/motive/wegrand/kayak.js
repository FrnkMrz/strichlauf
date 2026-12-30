motif('Kajak',{
  figures:{
    kayak:{time:1300,poses:[
      '1,-29 0,-22 -3,-5 5,-17 9,-10 -4,-18 -7,-16 5,-7 10,-3 5,-6 9,-3',
      '1,-29 0,-22 -3,-5 5,-20 9,-18 -4,-15 -7,-9 5,-7 10,-3 5,-6 9,-3'
    ],
      air:'<g data-do="follow" data-j="4"></g><path d="M-26-4Q0-1 26-4 18 3 0 3T-26-4Z" fill="#d6006e" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><g data-do="tilt" data-t="1300"><path class="x" stroke-width="2.4" d="M-20-13H20"/><path d="M-26-16h7v6h-7ZM19-16h7v6h-7Z" fill="#f2c230"/></g>'}
  },
  things:{
    stream:'<path d="M-140 1Q-132-11-120-11H120Q132-11 140 1Z" fill="#cfd8f7"/><path class="l" stroke-width="1.6" d="M-100-6q4-3 8 0t8 0M-40-3q4-3 8 0t8 0M30-6q4-3 8 0t8 0M85-3q4-3 8 0t8 0"/>'
  },
  rules:{
    KAYAK:{sights:1,weather:['sun','mixed'],once:true,wide:true,group:true,slow:true,
      scene(x,{put,person,things}){put(x+110,things.stream,{back:true,room:140});person(x+30,'kayak',{v:34,back:true,shore:[x+8,x+212]});return 270}
    }
  }
});
