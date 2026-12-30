motif("Schwanen-Tretboot",{
  things:{
    swanBoat:"<ellipse cx=\"0\" cy=\"-2\" rx=\"36\" ry=\"4\" fill=\"#cfe4fb\"/><path d=\"M-24-4Q-26-18-8-18H14Q24-18 22-4Z\" fill=\"white\" stroke=\"#20242f\" stroke-width=\"1.8\"/><path d=\"M16-16Q24-30 16-36Q10-38 12-32\" fill=\"none\" stroke=\"white\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M16-16Q24-30 16-36Q10-38 12-32\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M12-34 7-33\" fill=\"none\" stroke=\"#e8602c\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"-4\" cy=\"-25\" r=\"3.4\" fill=\"#d6006e\"/><path d=\"M-4-21V-14\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\"/>"
  },
  rules:{
    SWANBOAT:{sights:1,once:true,scene(x,{put,things}){put(x+40,things.swanBoat,{back:true,room:80});return 110;}}
  }
});
