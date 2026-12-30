motif("Bullriding",{
  things:{
    bullrider:"<ellipse cx=\"0\" cy=\"-2\" rx=\"32\" ry=\"4\" fill=\"#dfe2ea\" stroke=\"#20242f\" stroke-width=\"1.4\"/><g data-do=\"bob\"><path d=\"M-16-14H14L18-20H22L16-10H-14Z\" fill=\"#20242f\"/><path d=\"M18-20 24-26M16-20 14-26\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M-2-18 2-32M2-30 10-38M2-30-6-22M-2-18 4-10\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"3\" cy=\"-37\" r=\"4\" fill=\"#d6006e\"/><path d=\"M-3-40H9\" fill=\"none\" stroke=\"#8a5a33\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g>"
  },
  rules:{
    BULLRIDER:{sights:1,day:true,weather:["sun","mixed"],once:true,
      scene(x,{put,things}){put(x+42,things.bullrider,{back:true,room:84});return 114}
    }
  }
});
