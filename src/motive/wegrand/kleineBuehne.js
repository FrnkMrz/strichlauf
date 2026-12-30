motif("Konzert auf kleiner Bühne",{
  things:{
    kleineBuehne:"<path d=\"M-44 1V-8H44V1Z\" fill=\"#20242f\"/><path d=\"M-40-8V-46H40V-8\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.4\"/><path d=\"M-44-46H44V-42H-44Z\" fill=\"#3a45d6\" stroke=\"#20242f\" stroke-width=\"1.6\"/><circle data-do=\"pulse\" data-p=\"0\" cx=\"-26\" cy=\"-40\" r=\"3\" fill=\"#ffe873\"/><circle data-do=\"pulse\" data-p=\"0.4\" cx=\"0\" cy=\"-40\" r=\"3\" fill=\"#ff9fc6\"/><circle data-do=\"pulse\" data-p=\"0.8\" cx=\"26\" cy=\"-40\" r=\"3\" fill=\"#ffe873\"/><g transform=\"translate(0 -8)\"><path d=\"M0-12V-24M0-12-4 0M0-12 4 0M0-21 10-26M0-21-9-26\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-29\" r=\"4\" fill=\"#d6006e\"/><path d=\"M12 0V-24\" fill=\"none\" stroke=\"#8b90a0\" stroke-width=\"1.6\"/></g>"
  },
  rules:{
    KLEINEBUEHNE:{sights:1,once:true,
      scene(x,{put,things}){put(x+55,things.kleineBuehne,{back:true,room:110});return 140}
    }
  }
});
