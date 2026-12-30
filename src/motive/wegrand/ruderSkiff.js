motif("Ruder-Skiff",{
  things:{
    ruderSkiff:"<path d=\"M-44 0H44\" fill=\"none\" stroke=\"#cfe4fb\" stroke-width=\"4\"/><path d=\"M-40-3H40L32-7H-32Z\" fill=\"#d21f2b\" stroke=\"#20242f\" stroke-width=\"1.4\"/><circle cx=\"-2\" cy=\"-22\" r=\"3.4\" fill=\"#d6006e\"/><path d=\"M-2-18 0-8M-2-14 8-12M-18-2 18-14\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>"
  },
  rules:{
    RUDERSKIFF:{sights:1,once:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+48,things.ruderSkiff,{back:true,room:96});return 126;}}
  }
});
