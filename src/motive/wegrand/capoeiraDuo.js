motif("Capoeira-Duo",{
  things:{
    capoeiraDuo:"<g transform=\"translate(-20 0)\"><circle cx=\"4\" cy=\"-14\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M4-18 0-30M4-12 6 0M4-12-4 0M0-30 14-38M0-30-10-40\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><g transform=\"translate(20 0)\"><circle cx=\"-2\" cy=\"-34\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M-2-30 0-15M-2-24-12-28M0-15-14-24M0-15 6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    CAPOEIRADUO:{sights:1,once:true,scene(x,{put,things}){put(x+46,things.capoeiraDuo,{back:true,room:92});return 122;}}
  }
});
