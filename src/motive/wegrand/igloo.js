motif('Iglu',{
  things:{
    igloo:'<path d="M-28 1Q-28-32 0-32T28 1Z" fill="#eef3ff" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M-26-9H-8M8-9H26M-22-19H22M-14-28H14M-12-19V-28M4-19V-28M-20-9V-19M-2-13V-19M16-9V-19" fill="none" stroke="#9db0e6" stroke-width="1.5"/><path d="M-9 1V-6Q-9-14 0-14T9-6V1Z" fill="#20242f"/>'
  },
  rules:{
    IGLOO:{sights:1,weather:['winter'],once:true,wide:true,
      scene(x,{put,things}){put(x+16,things.igloo);return 80}
    }
  }
});
