motif("Mini-Polonaise",{
  things:{
    polonaise:"<g transform=\"translate(-30 0)\"><circle cx=\"2\" cy=\"-36\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-32V-15M0-26 16-28M0-15 6 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><g transform=\"translate(0 0)\"><circle cx=\"2\" cy=\"-36\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-32V-15M0-26 16-28M0-15 6 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><g transform=\"translate(30 0)\"><circle cx=\"2\" cy=\"-36\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-32V-15M0-26 10-36M0-15 6 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    POLONAISE:{sights:1,once:true,scene(x,{put,things}){put(x+53,things.polonaise,{back:true,room:106});return 136;}}
  }
});
