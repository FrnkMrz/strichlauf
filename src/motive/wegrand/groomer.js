// Comes towards the hero, with the blade in front.
motif('Pistenraupe',{
  things:{
    groomer:'<path d="M-24 0H22Q29 0 29-6T22-12H-24Q-31-12-31-6T-24 0Z" fill="#20242f"/><g fill="#8b90a0"><circle cx="-23" cy="-6" r="3.5"/><circle cx="-11.5" cy="-6" r="3.5"/><circle cx="0" cy="-6" r="3.5"/><circle cx="11.5" cy="-6" r="3.5"/><circle cx="21" cy="-6" r="3.5"/></g><path d="M-28-13V-22H28V-13Z" fill="#d6006e" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-24-22-18-41H4V-22Z" fill="white" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><circle cx="-9" cy="-31" r="4.2" fill="#d6006e"/><path class="x" stroke-width="2.6" d="M-28-15-40-10M27-16 38-8"/><path d="M-41-19Q-47-9-45 1H-38Q-40-9-37-19Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M34-7H44V1H34Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.8"/><path data-do="pulse" data-p="0" d="M-10-43.5H-4" stroke="#f2c230" stroke-width="3.5" stroke-linecap="round"/><path d="M-60 1Q-55-8-46 1Z" fill="#e3e9fb" stroke="#9db0e6" stroke-width="1.4"/>'
  },
  rules:{
    GROOMER:{sights:1,weather:['winter'],once:true,wide:true,moves:true,slow:true,
      scene(x,{put,things}){put(x+100,things.groomer,{v:-26,ride:true,back:true,long:120});return 150}
    }
  }
});
