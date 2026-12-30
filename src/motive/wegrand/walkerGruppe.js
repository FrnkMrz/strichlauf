motif("Walker-Gruppe",{
  things:{
    walkerGruppe:"<g data-do=\"bob\"><g transform=\"translate(-32 0)\"><path d=\"M0-14V-28M0-14-5 0M0-14 5 0M0-24 8-18M0-24-6-18M8-18 12 0M-6-18-10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.2\" fill=\"#d6006e\"/></g><g transform=\"translate(0 0)\"><path d=\"M0-14V-28M0-14-5 0M0-14 5 0M0-24 8-18M0-24-6-18M8-18 12 0M-6-18-10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.2\" fill=\"#d6006e\"/></g><g transform=\"translate(32 0)\"><path d=\"M0-14V-28M0-14-5 0M0-14 5 0M0-24 8-18M0-24-6-18M8-18 12 0M-6-18-10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.2\" fill=\"#d6006e\"/></g></g>"
  },
  rules:{
    WALKERGRUPPE:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+55,things.walkerGruppe,{back:true,room:110});return 140}
    }
  }
});
