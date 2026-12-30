motif("Tauziehen",{
  things:{
    tugOfWar:"<path d=\"M-46-18H46\" fill=\"none\" stroke=\"#8a5a33\" stroke-width=\"2.2\"/><path d=\"M0-18V-12\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"2.6\"/><g transform=\"translate(-38 0)\"><circle cx=\"-3\" cy=\"-34\" r=\"3.6\" fill=\"#d6006e\"/><path d=\"M-2-30 2-15M0-24 8-18M2-15 8-7 10 0M2-15-4-7-6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.3\" stroke-linecap=\"round\"/></g><g transform=\"translate(-18 0)\"><circle cx=\"-3\" cy=\"-34\" r=\"3.6\" fill=\"#d6006e\"/><path d=\"M-2-30 2-15M0-24 8-18M2-15 8-7 10 0M2-15-4-7-6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.3\" stroke-linecap=\"round\"/></g><g transform=\"translate(18 0)\"><circle cx=\"3\" cy=\"-34\" r=\"3.6\" fill=\"#d6006e\"/><path d=\"M2-30-2-15M0-24-8-18M-2-15-8-7-10 0M-2-15 4-7 6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.3\" stroke-linecap=\"round\"/></g><g transform=\"translate(38 0)\"><circle cx=\"3\" cy=\"-34\" r=\"3.6\" fill=\"#d6006e\"/><path d=\"M2-30-2-15M0-24-8-18M-2-15-8-7-10 0M-2-15 4-7 6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.3\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    TUGOFWAR:{sights:1,once:true,scene(x,{put,things}){put(x+58,things.tugOfWar,{back:true,room:116});return 146;}}
  }
});
