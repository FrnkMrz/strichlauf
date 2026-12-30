motif('Schneepflug',{
  things:{
    plough:'<path d="M-34-9V-31H4V-9Z" fill="#f28c1e" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M4-9V-35H16L24-22V-9Z" fill="#f28c1e" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M8-31H14L20-21H8Z" fill="white" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M26-14Q32-6 40 1H28Z" fill="#8b90a0" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><circle cx="-22" cy="-5" r="6" fill="#20242f"/><circle cx="-22" cy="-5" r="2.2" fill="white"/><circle cx="13" cy="-5" r="6" fill="#20242f"/><circle cx="13" cy="-5" r="2.2" fill="white"/><path data-do="pulse" data-p="0" d="M6-37H13" stroke="#f2c230" stroke-width="3.5" stroke-linecap="round"/><g data-do="pulse" data-p=".2" fill="#9db0e6"><circle cx="42" cy="-7" r="2.5"/><circle cx="47" cy="-13" r="2"/><circle cx="50" cy="-4" r="2.2"/><circle cx="45" cy="-1" r="2.6"/></g>'
  },
  rules:{
    PLOUGH:{sights:1,weather:['winter'],once:true,moves:true,
      scene(x,{put,things,edge}){put(edge-60,things.plough,{v:118,ride:true,back:true});return 30}
    }
  }
});
