motif("Prozession",{
  things:{
    prozession:"<g transform=\"translate(-30 0)\"><path d=\"M0-14V-28M0-14-3 0M0-14 3 0M0-24 8-28\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.2\" fill=\"#d6006e\"/><path d=\"M8-10V-52\" fill=\"none\" stroke=\"#8a5a33\" stroke-width=\"2\"/><path d=\"M8-52H22V-38L15-34 8-38Z\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/></g><g transform=\"translate(6 0)\"><path d=\"M0-14V-28M0-14-3 0M0-14 3 0M0-24 5-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-33\" r=\"4.2\" fill=\"#d6006e\"/></g><g transform=\"translate(30 0)\"><path d=\"M0-14V-28M0-14-3 0M0-14 3 0M0-24 5-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-33\" r=\"4.2\" fill=\"#d6006e\"/></g>"
  },
  rules:{
    PROZESSION:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+55,things.prozession,{back:true,room:110});return 140}
    }
  }
});
