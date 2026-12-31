motif("Rasensprenger",{
  things:{
    rasensprenger:"<rect x=\"-8\" y=\"-4\" width=\"16\" height=\"4\" rx=\"1.5\" fill=\"#2d9a59\" stroke=\"#20242f\" stroke-width=\"1.3\"/><path d=\"M0-4Q-16-32-30-6M0-4Q-8-38-16-8M0-4Q8-38 16-8M0-4Q16-32 30-6\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/>"
  },
  rules:{
    RASENSPRENGER:{sights:1,once:true,day:true,weather:['sun'],scene(x,{put,things}){put(x+38,things.rasensprenger,{back:true,room:76});return 106;}}
  }
});
