motif('Eisbär',{
  things:{
    polar:'<path d="M-25-13Q-29-15-28-19" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round"/><path class="w" stroke-width="2" stroke-linejoin="round" d="M-24 0-25-15Q-24-29-8-29H6Q12-36 21-35 27-34 29-29L37-26Q39-21 33-20L25-19Q21-14 19-11V0H10L9-9H-11L-14 0Z"/><path class="w" stroke-width="1.6" d="M15-34.5a3 3 0 0 1 5.5-1"/><circle class="f" cx="26" cy="-28.5" r="1.4"/><ellipse class="f" cx="36.5" cy="-24.5" rx="2" ry="1.7"/><path class="x" stroke-width="1.3" d="M14-4H18M-20-4H-16"/>'
  },
  rules:{
    POLAR:{sights:1,weather:['winter'],once:true,wide:true,moves:true,slow:true,
      scene(x,{put,things}){put(x+30,things.polar,{v:9,back:true});return 110}
    },
    polar:{roam:9}
  }
});
