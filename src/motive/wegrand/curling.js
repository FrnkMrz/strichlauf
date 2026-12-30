motif("Curling",{
  things:{
    curling:"<path d=\"M-44 0H44\" fill=\"none\" stroke=\"#cfe4fb\" stroke-width=\"3\"/><g transform=\"translate(-22 0)\"><circle cx=\"2\" cy=\"-34\" r=\"3.6\" fill=\"#d6006e\"/><path d=\"M0-30-2-15M0-24 8-16M-2-15 4-7 6 0M-2-15-6-7-8 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.3\" stroke-linecap=\"round\"/><path d=\"M8-16 14-2H18\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><g transform=\"translate(16 0)\"><rect x=\"-7\" y=\"-8\" width=\"14\" height=\"7\" rx=\"3\" fill=\"#8b90a0\" stroke=\"#20242f\" stroke-width=\"1.5\"/><path d=\"M-3-8V-11H4\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"2\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    CURLING:{sights:1,once:true,weather:['winter'],scene(x,{put,things}){put(x+48,things.curling,{back:true,room:96});return 126;}}
  }
});
