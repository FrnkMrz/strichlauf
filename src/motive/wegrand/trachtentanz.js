motif("Trachtentanz",{
  things:{
    trachtentanz:"<g data-do=\"bob\"><g transform=\"translate(-14 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 5 0M0-24 12-26M0-24-8-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/><path d=\"M-6-37H6M-3-37-2-41H2L3-37Z\" fill=\"#2f7d4f\"/></g><g transform=\"translate(14 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24-12-26M0-24 8-32\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M-8-10H8L4-20H-4Z\" fill=\"#d6006e\" stroke=\"#20242f\" stroke-width=\"1.2\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/></g></g>"
  },
  rules:{
    TRACHTENTANZ:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+42,things.trachtentanz,{back:true,room:84});return 114}
    }
  }
});
