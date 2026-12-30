motif('Baustelle',{
  things:{
    digger:'<path class="f" d="M-22-7H14a4 4 0 0 1 0 8H-22a4 4 0 0 1 0-8Z"/><path d="M-24-10H12V-20H4V-36H-12V-22H-24Z" fill="#f2c230" stroke="#20242f" stroke-width="2.4" stroke-linejoin="round"/><path fill="white" stroke="#20242f" stroke-width="1.6" d="M-8-22V-32H0V-22Z"/><circle cx="-3" cy="-25" r="3.6" fill="#d6006e"/><g data-do="bob"><path d="M10-18 26-42 40-22" fill="none" stroke="#f2c230" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path class="f" d="M34-22H46Q46-10 36-10Z"/></g>'
  },
  rules:{
    WORKS:{sights:1,once:true,wide:true,
      scene(x,{put,person,things}){put(x-26,things.fence);person(x+6,'worker');put(x+58,things.digger);return 170}
    }
  }
});
