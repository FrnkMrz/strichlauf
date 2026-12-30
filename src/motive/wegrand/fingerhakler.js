motif("Tisch mit Fingerhaklern",{
  things:{
    fingerhakler:"<path d=\"M-16-14H16M-12-14V1M12-14V1\" fill=\"none\" stroke=\"#8a5a33\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M-32-12V0M-26-12V-24M-26-22-8-18M-26-12-18-8-18 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"-26\" cy=\"-30\" r=\"4.4\" fill=\"#d6006e\"/><path d=\"M32-12V0M26-12V-24M26-22 8-18M26-12 18-8 18 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"-30\" r=\"4.4\" fill=\"#d6006e\"/><path data-do=\"bob\" d=\"M-8-18H8\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>"
  },
  rules:{
    FINGERHAKLER:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+48,things.fingerhakler,{back:true,room:96});return 126}
    }
  }
});
