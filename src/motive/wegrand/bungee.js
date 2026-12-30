motif("Bungee-Springer",{
  things:{
    bungee:"<path d=\"M-22 1V-56H12\" fill=\"none\" stroke=\"#8b90a0\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g data-do=\"bob\"><path d=\"M8-56V-30\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\"/><path d=\"M8-30 5-22M8-30 11-22M8-22V-12M8-15 2-10M8-15 14-10\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"8\" cy=\"-8\" r=\"3.6\" fill=\"#d6006e\"/></g>"
  },
  rules:{
    BUNGEE:{sights:1,day:true,weather:["sun","mixed"],once:true,
      scene(x,{put,things}){put(x+35,things.bungee,{back:true,room:70});return 100}
    }
  }
});
