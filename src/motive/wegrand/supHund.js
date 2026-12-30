motif("SUP mit Hund",{
  things:{
    supHund:"<path d=\"M-34 0H34\" fill=\"none\" stroke=\"#cfe4fb\" stroke-width=\"4\"/><path d=\"M-28-2H28Q32-2 26-6H-24Z\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1.5\"/><circle cx=\"-4\" cy=\"-38\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M-4-34V-18M-4-28 6-22M-4-18-8-6M-4-18 0-6M6-22 10 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"16\" cy=\"-9\" rx=\"5\" ry=\"3.2\" fill=\"#8a5a33\" stroke=\"#20242f\" stroke-width=\"1.2\"/><circle cx=\"20\" cy=\"-13\" r=\"2.5\" fill=\"#8a5a33\"/>"
  },
  rules:{
    SUPHUND:{sights:1,once:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+40,things.supHund,{back:true,room:80});return 110;}}
  }
});
