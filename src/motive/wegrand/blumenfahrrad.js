motif("Blumenfahrrad",{
  things:{
    blumenfahrrad:"<circle cx=\"-16\" cy=\"-8\" r=\"8\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"-8\" r=\"8\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2\"/><path d=\"M-16-8-4-20H10L16-8M-4-20 2-8H-16\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"2\"/><rect x=\"10\" y=\"-26\" width=\"12\" height=\"8\" rx=\"1.5\" fill=\"#c58a4a\" stroke=\"#20242f\" stroke-width=\"1.2\"/><circle cx=\"13\" cy=\"-29\" r=\"3\" fill=\"#d6006e\"/><circle cx=\"18\" cy=\"-30\" r=\"3\" fill=\"#f2c230\"/><circle cx=\"22\" cy=\"-28\" r=\"2.8\" fill=\"#f7a8b8\"/>"
  },
  rules:{
    BLUMENFAHRRAD:{sights:1,once:true,scene(x,{put,things}){put(x+38,things.blumenfahrrad,{back:true,room:76});return 106;}}
  }
});
