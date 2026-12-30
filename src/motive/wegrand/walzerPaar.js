motif("Walzer-Paar",{
  things:{
    walzerPaar:"<g transform=\"translate(-10 0)\"><circle cx=\"0\" cy=\"-36\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-32V-15M0-26 14-26M0-26-8-22M0-15 5 0M0-15-5 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><g transform=\"translate(10 0)\"><circle cx=\"0\" cy=\"-34\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-30V-16M0-25-12-26M0-25 8-22M0-16 4 0M0-16-4 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M-7-10 0-22 7-10Z\" fill=\"#3a45d6\" stroke=\"#20242f\" stroke-width=\"1.2\"/></g>"
  },
  rules:{
    WALZERPAAR:{sights:1,once:true,scene(x,{put,things}){put(x+38,things.walzerPaar,{back:true,room:76});return 106;}}
  }
});
