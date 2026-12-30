motif("Brezelstand",{
  things:{
    brezelstand:"<rect x=\"-26\" y=\"-22\" width=\"52\" height=\"22\" fill=\"#fff1c2\" stroke=\"#20242f\" stroke-width=\"1.8\"/><path d=\"M-30-22H30L24-32H-24Z\" fill=\"#3a45d6\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M-8-38Q0-48 8-38Q4-32 0-36Q-4-32-8-38Z\" fill=\"none\" stroke=\"#c58a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/>"
  },
  rules:{
    BREZELSTAND:{sights:1,once:true,scene(x,{put,things}){put(x+38,things.brezelstand,{back:true,room:76});return 106;}}
  }
});
