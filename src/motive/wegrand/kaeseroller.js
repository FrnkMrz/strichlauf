motif("Käse-Roller",{
  things:{
    kaeseroller:"<g transform=\"translate(-14 0)\"><circle cx=\"2\" cy=\"-35\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-31-2-15M0-24 14-20M-2-15 5 0M-2-15-7 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><circle cx=\"14\" cy=\"-12\" r=\"12\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.8\"/><circle cx=\"10\" cy=\"-15\" r=\"2.2\" fill=\"#fff1c2\"/><circle cx=\"18\" cy=\"-10\" r=\"2.6\" fill=\"#fff1c2\"/><circle cx=\"12\" cy=\"-7\" r=\"1.8\" fill=\"#fff1c2\"/>"
  },
  rules:{
    KAESEROLLER:{sights:1,once:true,scene(x,{put,things}){put(x+38,things.kaeseroller,{back:true,room:76});return 106;}}
  }
});
