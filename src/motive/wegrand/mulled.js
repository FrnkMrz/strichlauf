motif('Glühweinstand',{
  things:{
    mulled:'<path d="M-30 1V-17H30V1Z" fill="#c58a4a" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M-27-17V-40M27-17V-40" stroke="#20242f" stroke-width="2.4"/><path d="M-36-38-27-51H27L36-38Z" fill="#d21f2b" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M-30-47-27-53H27L30-47Q24-44 19-47T8-47-4-47-16-47-30-47Z" fill="white" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="0" cy="-29" r="5" fill="#d6006e"/><path d="M0-24V-17M0-22-7-17M0-22 7-17" stroke="#20242f" stroke-width="3" stroke-linecap="round"/><path d="M-22-17V-23H-15V-17ZM14-17V-23H21V-17Z" fill="#d21f2b" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path data-do="pulse" data-p="0" d="M-20-26q2-2 0-4M-17-26q2-2 0-4M16-26q2-2 0-4M19-26q2-2 0-4" fill="none" stroke="#8b90a0" stroke-width="1.4" stroke-linecap="round"/><path d="M0-10q-4-5-6-1t6 7q8-3 6-7t-6 1Z" fill="white"/>'
  },
  rules:{
    MULLED:{sights:1,weather:['winter'],once:true,wide:true,
      scene(x,{put,things}){put(x+20,things.mulled);return 90}
    }
  }
});
