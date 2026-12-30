motif("Stadtführung",{
  things:{
    stadtfuehrung:"<g transform=\"translate(-28 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24 6-38M0-24-6-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/><path d=\"M6-38V-50\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.6\"/><path d=\"M-4-48Q6-57 16-48Z\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.3\"/></g><g transform=\"translate(8 0)\"><path d=\"M0-14V-28M0-14-3 0M0-14 3 0M0-24-6-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-33\" r=\"4.2\" fill=\"#d6006e\"/></g><g transform=\"translate(30 0)\"><path d=\"M0-14V-28M0-14-3 0M0-14 3 0M0-24-7-28\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-33\" r=\"4.2\" fill=\"#d6006e\"/></g>"
  },
  rules:{
    STADTFUEHRUNG:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+55,things.stadtfuehrung,{back:true,room:110});return 140}
    }
  }
});
