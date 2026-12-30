motif("Schneemann im Liegestuhl",{
  things:{
    schneemannLiege:"<path d=\"M-24 0 18-16M-18 0-8-12M8 0 14-14\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"-4\" cy=\"-14\" r=\"7\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.5\"/><circle cx=\"4\" cy=\"-24\" r=\"5\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.5\"/><rect x=\"1\" y=\"-26\" width=\"7\" height=\"2.4\" rx=\".8\" fill=\"#20242f\"/><path d=\"M8-23 13-22\" fill=\"none\" stroke=\"#e8602c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"
  },
  rules:{
    SCHNEEMANNLIEGE:{sights:1,once:true,day:true,weather:['sun'],scene(x,{put,things}){put(x+38,things.schneemannLiege,{back:true,room:76});return 106;}}
  }
});
