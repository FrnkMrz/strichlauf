motif("Konfetti-Feier",{
  things:{
    konfettiTor:"<path d=\"M-32 0V-44H32V0\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M-32-44Q0-54 32-44\" fill=\"none\" stroke=\"#f2c230\" stroke-width=\"2.6\"/><circle cx=\"-18\" cy=\"-34\" r=\"2.2\" fill=\"#d6006e\"/><circle cx=\"-8\" cy=\"-26\" r=\"2.2\" fill=\"#3a45d6\"/><circle cx=\"4\" cy=\"-36\" r=\"2.2\" fill=\"#f2c230\"/><circle cx=\"16\" cy=\"-28\" r=\"2.2\" fill=\"#2d9a59\"/><circle cx=\"-12\" cy=\"-16\" r=\"2\" fill=\"#f2c230\"/><circle cx=\"12\" cy=\"-14\" r=\"2\" fill=\"#d6006e\"/><circle cx=\"0\" cy=\"-20\" r=\"2\" fill=\"#3a45d6\"/>"
  },
  rules:{
    KONFETTITOR:{sights:1,once:true,scene(x,{put,things}){put(x+44,things.konfettiTor,{back:true,room:88});return 118;}}
  }
});
