motif("Ballon-Festival",{
  things:{
    heissluftFestival:"<g transform=\"translate(-34 0)\"><ellipse cx=\"0\" cy=\"-38\" rx=\"12\" ry=\"14\" fill=\"#d6006e\" stroke=\"#20242f\" stroke-width=\"1.4\"/><path d=\"M-4-24-3-18M4-24 3-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.1\"/><rect x=\"-4\" y=\"-18\" width=\"8\" height=\"6\" fill=\"#c58a4a\" stroke=\"#20242f\" stroke-width=\"1.1\"/></g><g transform=\"translate(0 0)\"><ellipse cx=\"0\" cy=\"-42\" rx=\"13\" ry=\"15\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.4\"/><path d=\"M-4-27-3-21M4-27 3-21\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.1\"/><rect x=\"-4\" y=\"-21\" width=\"8\" height=\"6\" fill=\"#c58a4a\" stroke=\"#20242f\" stroke-width=\"1.1\"/></g><g transform=\"translate(34 0)\"><ellipse cx=\"0\" cy=\"-36\" rx=\"12\" ry=\"14\" fill=\"#3a45d6\" stroke=\"#20242f\" stroke-width=\"1.4\"/><path d=\"M-4-22-3-16M4-22 3-16\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.1\"/><rect x=\"-4\" y=\"-16\" width=\"8\" height=\"6\" fill=\"#c58a4a\" stroke=\"#20242f\" stroke-width=\"1.1\"/></g>"
  },
  rules:{
    HEISSLUFTFESTIVAL:{sights:1,once:true,day:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+56,things.heissluftFestival,{back:true,room:112});return 142;}}
  }
});
