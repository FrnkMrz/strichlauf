motif("Fecht-Duell",{
  things:{
    fencer:"<g transform=\"translate(-26 0)\"><circle cx=\"2\" cy=\"-35\" r=\"4\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.6\"/><path d=\"M0-31V-15M0-24 12-26M0-24-8-28M0-15 8-6 10 0M0-15-8-6-10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M12-26 30-28\" fill=\"none\" stroke=\"#8b90a0\" stroke-width=\"1.4\"/></g><g transform=\"translate(26 0)\"><circle cx=\"-2\" cy=\"-35\" r=\"4\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.6\"/><path d=\"M0-31V-15M0-24-12-26M0-24 8-28M0-15-8-6-10 0M0-15 8-6 10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M-12-26-30-28\" fill=\"none\" stroke=\"#8b90a0\" stroke-width=\"1.4\"/></g>"
  },
  rules:{
    FENCER:{sights:1,once:true,scene(x,{put,things}){put(x+45,things.fencer,{back:true,room:90});return 120;}}
  }
});
