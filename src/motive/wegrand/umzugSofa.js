motif("Umzugshelfer mit Sofa",{
  things:{
    umzugSofa:"<rect x=\"-24\" y=\"-22\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#d21f2b\" stroke=\"#20242f\" stroke-width=\"1.6\"/><rect x=\"-22\" y=\"-30\" width=\"44\" height=\"9\" rx=\"2\" fill=\"#d21f2b\" stroke=\"#20242f\" stroke-width=\"1.5\"/><g transform=\"translate(-34 0)\"><circle cx=\"0\" cy=\"-35\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-31V-15M0-24 10-18M0-15 5 0M0-15-5 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><g transform=\"translate(34 0)\"><circle cx=\"0\" cy=\"-35\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-31V-15M0-24-10-18M0-15 5 0M0-15-5 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    UMZUGSOFA:{sights:1,once:true,scene(x,{put,things}){put(x+52,things.umzugSofa,{back:true,room:104});return 134;}}
  }
});
