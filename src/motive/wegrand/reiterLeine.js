motif("Reiter mit Pferd an Leine",{
  things:{
    reiterLeine:"<g transform=\"translate(-18 0)\"><path d=\"M-10-12V0M-5-12V0M6-12V0M11-12V0\" fill=\"none\" stroke=\"#7a5230\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M-13-22H12V-12H-13ZM10-21 17-33 23-30 19-26 15-28 12-18Z\" fill=\"#c58a4a\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></g><path d=\"M5-28Q16-20 26-22\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"1.6\"/><g transform=\"translate(30 0)\"><path d=\"M0-14V-28M0-14-4 0M0-14 4 0M0-24-6-22M0-24 6-18\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-34\" r=\"4.5\" fill=\"#d6006e\"/></g>"
  },
  rules:{
    REITERLEINE:{sights:1,day:true,once:true,
      scene(x,{put,things}){put(x+55,things.reiterLeine,{back:true,room:110});return 140}
    }
  }
});
