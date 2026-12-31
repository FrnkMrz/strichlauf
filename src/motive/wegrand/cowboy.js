motif("Cowboy auf Pferd",{
  things:{
    cowboy:"<g data-do=\"bob\"><path d=\"M-14-12V0M-8-12V0M8-12V0M14-12V0\" fill=\"none\" stroke=\"#7a5230\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M-16-24H14V-12H-16ZM12-23 20-35 27-31 23-27 18-29 14-18Z\" fill=\"#b96f2d\" stroke=\"#20242f\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M-2-24 0-38M0-35 9-40M0-35-8-28\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-43\" r=\"4.2\" fill=\"#d6006e\"/><path d=\"M-8-46H8M-4-46-3-51H3L4-46Z\" fill=\"#8a5a33\" stroke=\"#20242f\" stroke-width=\"1.2\"/></g><g data-do=\"along\" data-t=\"2400\" data-path=\"0 10 -48 0|450 12 -49 12|900 28 -44 18|1350 42 -28 24|1700 44 -16 10|2150 12 -47 0|2400 10 -48 0\"><path d=\"M-10 4Q-4 0 0 0\" fill=\"none\" stroke=\"#c58a4a\" stroke-width=\"1.5\"/><ellipse cx=\"6\" cy=\"0\" rx=\"8\" ry=\"3\" fill=\"none\" stroke=\"#c58a4a\" stroke-width=\"1.7\"/></g>"
  },
  rules:{
    COWBOY:{sights:1,once:true,
      scene(x,{put,things}){put(x+45,things.cowboy,{back:true,room:96});return 126}
    }
  }
});
