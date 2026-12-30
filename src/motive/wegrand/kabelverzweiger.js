motif("Techniker am Kabelverzweiger",{
  things:{
    kabelverzweiger:"<rect x=\"-26\" y=\"-28\" width=\"20\" height=\"28\" rx=\"1.5\" fill=\"#dfe2ea\" stroke=\"#20242f\" stroke-width=\"1.8\"/><path d=\"M-6-26 3-23V-3L-6 0Z\" fill=\"#c3c7d0\" stroke=\"#20242f\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-22-22H-10M-22-17H-10M-22-12H-10\" fill=\"none\" stroke=\"#d6006e\" stroke-width=\"1.4\"/><path d=\"M-20-22V-8M-16-22V-8M-12-22V-8\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"1.2\"/><path d=\"M-18-16Q-12-10-8-14\" fill=\"none\" stroke=\"#f2c230\" stroke-width=\"1.2\"/><g transform=\"translate(14 0)\"><circle cx=\"-2\" cy=\"-35\" r=\"3.8\" fill=\"#d6006e\"/><path d=\"M-1-31V-15M-1-25-11-20M-1-25-10-16M-1-15 4-7 6 0M-1-15-5-7-7 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M-4-28H2L3-16H-5Z\" fill=\"#d6006e\" stroke=\"#20242f\" stroke-width=\"1.1\"/></g>"
  },
  rules:{
    KABELVERZWEIGER:{sights:1,once:true,scene(x,{put,things}){put(x+39,things.kabelverzweiger,{back:true,room:78});return 108;}}
  }
});
