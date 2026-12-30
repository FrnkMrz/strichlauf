motif("Bunte Laufgruppe",{
  things:{
    laufgruppeBunt:"<g transform=\"translate(-36 0) scale(.76)\"><circle cx=\"2\" cy=\"-36\" r=\"4\" fill=\"#d6006e\"/><path d=\"M0-32-2-16M-1-25 8-22M-1-25-9-21M-2-16 6-8 10 0M-2-16-8-9-12-2\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.8\" stroke-linecap=\"round\"/></g><g transform=\"translate(-12 0) scale(1.12)\"><circle cx=\"2\" cy=\"-36\" r=\"3.8\" fill=\"#d6006e\"/><path d=\"M-4-38H7\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"2\"/><path d=\"M0-32-2-16M-1-25 8-22M-1-25-9-21M-2-16 6-8 10 0M-2-16-8-9-12-2\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(14 0) scale(.92)\"><circle cx=\"2\" cy=\"-36\" r=\"4\" fill=\"#d6006e\"/><circle cx=\"-2\" cy=\"-39\" r=\"2\" fill=\"#d6006e\"/><path d=\"M0-32-2-16M-1-25 8-22M-1-25-9-21M-2-16 6-8 10 0M-2-16-8-9-12-2\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g transform=\"translate(38 0) scale(1.04)\"><circle cx=\"2\" cy=\"-36\" r=\"4\" fill=\"#d6006e\"/><path d=\"M0-32-2-16M-1-25 8-22M-1-25-9-21M-2-16 6-8 10 0M-2-16-8-9-12-2\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    LAUFGRUPPEBUNT:{sights:1,once:true,scene(x,{put,things}){put(x+58,things.laufgruppeBunt,{back:true,room:116});return 146;}}
  }
});
