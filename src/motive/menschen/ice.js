motif('Eisfläche',{
  things:{
    ice:'<path d="M-66 1Q-60-4 0-4T66 1 0 4-66 1Z" fill="#cfe0fb"/><path d="M-40 0H-18M4 1H30M-8-2H6" stroke="white" stroke-width="1.4" stroke-linecap="round"/>'
  },
  rules:{
    ICE:{people:2,weather:['winter'],
      scene(x,{put,person,things}){put(x+40,things.ice,{back:true});person(x+20,'skate',{v:34,back:true,shore:[x-4,x+84]})}
    }
  }
});
