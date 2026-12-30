motif("Spielmannszug",{
  things:{
    spielmannszug:"<g data-do=\"bob\"><g transform=\"translate(-34 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24 10-28\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/><path d=\"M2-31H18\" fill=\"none\" stroke=\"#f2c230\" stroke-width=\"2.2\"/></g><g transform=\"translate(0 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24 10-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/><path d=\"M2-20H14V-11H2Z\" fill=\"white\" stroke=\"#d21f2b\" stroke-width=\"1.8\"/></g><g transform=\"translate(34 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24 10-26\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.4\" fill=\"#d6006e\"/><circle cx=\"11\" cy=\"-26\" r=\"5\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.2\"/></g></g>"
  },
  rules:{
    SPIELMANNSZUG:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+60,things.spielmannszug,{back:true,room:120});return 150}
    }
  }
});
