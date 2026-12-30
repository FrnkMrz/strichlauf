motif("Maronistand",{
  things:{
    maronistand:"<rect x=\"-26\" y=\"-22\" width=\"52\" height=\"22\" fill=\"#8a5a33\" stroke=\"#20242f\" stroke-width=\"1.8\"/><path d=\"M-30-22H30L24-34H-24Z\" fill=\"#d21f2b\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M16-34V-46\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"-50\" r=\"3\" fill=\"#dfe2ea\"/><circle cx=\"23\" cy=\"-53\" r=\"3.5\" fill=\"#dfe2ea\"/>"
  },
  rules:{
    MARONISTAND:{sights:1,once:true,weather:['winter'],scene(x,{put,things}){put(x+38,things.maronistand,{back:true,room:76});return 106;}}
  }
});
