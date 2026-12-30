motif('Schneemobil',{
  things:{
    snowmobile:'<path d="M-22 0H8Q13 0 13-4T8-8H-20Q-25-8-25-4T-22 0Z" fill="#20242f"/><path d="M-18-4H8" stroke="#8b90a0" stroke-width="1.6" stroke-dasharray="2.5 2.5"/><path d="M-24-9H8L26-10Q22-19 11-21L6-14H-22Z" fill="#d6006e" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path class="x" stroke-width="2" d="M11-21 6-27M20-10V-2M10 0H29Q33 0 34-5"/><path d="M-9-34-10-19H1L3-10M-8-31 1-26 7-26" fill="none" stroke="#20242f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-7" cy="-41" r="5" fill="#d6006e"/><path d="M-12.5-41Q-13-47.5-7-47.5T-1.5-41Z" fill="#3a45d6"/><g data-do="pulse" data-p="0" fill="#9db0e6"><circle cx="-31" cy="-3" r="2.6"/><circle cx="-37" cy="-8" r="2.2"/><circle cx="-42" cy="-2" r="2"/></g>'
  },
  rules:{
    SNOWMOBILE:{sights:1,weather:['winter'],once:true,moves:true,
      scene(x,{put,things,edge}){put(edge-50,things.snowmobile,{v:165,long:80});return 30}
    }
  }
});
