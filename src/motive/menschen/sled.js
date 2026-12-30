motif('Schlitten',{
  things:{
    sled:'<path d="M-15-5H14M-13-5V0M10-5V0M-18 1H14Q21 1 21-6" fill="none" stroke="#8a5a33" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3-24-6-8H7L13-3M-4-20 5-15 12-14" fill="none" stroke="#20242f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-1" cy="-30" r="4.6" fill="#d6006e"/><path d="M-6-31Q-5-37 0-36.5T4-32Z" fill="#3640d6"/><path data-do="pulse" data-p="0" d="M-5-24-15-27M-5-23-14-22" stroke="#f2c230" stroke-width="2.4" stroke-linecap="round"/><path d="M-22-3h-9M-22-9h-6" stroke="#9db0e6" stroke-width="1.8" stroke-linecap="round"/>'
  },
  rules:{
    SLED:{people:2,weather:['winter'],moves:true,
      scene(x,{put,things,edge}){put(edge-40,things.sled,{v:128})}
    }
  }
});
