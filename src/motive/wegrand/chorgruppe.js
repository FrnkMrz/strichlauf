motif("Chorgruppe",{
  things:{
    chorgruppe:"<g transform=\"translate(-28 0)\"><circle cx=\"0\" cy=\"-35\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-31V-15M0-24 8-22M0-15 4 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"-26\" width=\"6\" height=\"6\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1\"/></g><g transform=\"translate(0 0)\"><circle cx=\"0\" cy=\"-36\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-32V-15M0-24 8-22M0-15 4 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"-26\" width=\"6\" height=\"6\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1\"/></g><g transform=\"translate(28 0)\"><circle cx=\"0\" cy=\"-35\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-31V-15M0-24 8-22M0-15 4 0M0-15-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"-26\" width=\"6\" height=\"6\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1\"/></g>"
  },
  rules:{
    CHORGRUPPE:{sights:1,once:true,scene(x,{put,things}){put(x+52,things.chorgruppe,{back:true,room:104});return 134;}}
  }
});
