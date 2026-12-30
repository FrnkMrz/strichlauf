motif("Eiswagen",{
  things:{
    eiswagen:"<rect x=\"-34\" y=\"-30\" width=\"68\" height=\"24\" rx=\"4\" fill=\"#f7a8b8\" stroke=\"#20242f\" stroke-width=\"1.8\"/><rect x=\"-24\" y=\"-24\" width=\"26\" height=\"12\" fill=\"#fff1c2\" stroke=\"#20242f\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"-24\" width=\"16\" height=\"12\" fill=\"#cfe4fb\" stroke=\"#20242f\" stroke-width=\"1.4\"/><path d=\"M-4-30 0-42 4-30Z\" fill=\"#e6b06b\" stroke=\"#20242f\" stroke-width=\"1.2\"/><circle cx=\"0\" cy=\"-44\" r=\"4.5\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.2\"/><circle cx=\"-18\" cy=\"-5\" r=\"5.5\" fill=\"#20242f\"/><circle cx=\"18\" cy=\"-5\" r=\"5.5\" fill=\"#20242f\"/>"
  },
  rules:{
    EISWAGEN:{sights:1,once:true,day:true,weather:['sun'],scene(x,{put,things}){put(x+44,things.eiswagen,{back:true,room:88});return 118;}}
  }
});
