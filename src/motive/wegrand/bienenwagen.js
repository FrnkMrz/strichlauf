motif("Bienenwagen",{
  things:{
    bienenwagen:"<rect x=\"-32\" y=\"-32\" width=\"64\" height=\"24\" rx=\"2\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.8\"/><path d=\"M-36-32 0-42 36-32Z\" fill=\"#2d9a59\" stroke=\"#20242f\" stroke-width=\"1.5\"/><rect x=\"-24\" y=\"-26\" width=\"12\" height=\"10\" fill=\"#d6006e\"/><rect x=\"-6\" y=\"-26\" width=\"12\" height=\"10\" fill=\"#3a45d6\"/><rect x=\"12\" y=\"-26\" width=\"12\" height=\"10\" fill=\"#e8602c\"/><circle cx=\"-18\" cy=\"-5\" r=\"5\" fill=\"#20242f\"/><circle cx=\"18\" cy=\"-5\" r=\"5\" fill=\"#20242f\"/>"
  },
  rules:{
    BIENENWAGEN:{sights:1,once:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+44,things.bienenwagen,{back:true,room:88});return 118;}}
  }
});
