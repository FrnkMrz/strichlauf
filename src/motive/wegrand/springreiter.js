motif("Springreiter",{
  things:{
    springreiter:"<path d=\"M-6 1V-18M12 1V-18M-8-14H14M-8-8H14\" fill=\"none\" stroke=\"#d21f2b\" stroke-width=\"2.4\"/><g transform=\"translate(2 -26) rotate(-14)\"><path d=\"M-14-6H12V4H-14ZM10-6 20-16 25-12 16-2Z\" fill=\"#b96f2d\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M-12 4-18 14M10 4 18 12\" fill=\"none\" stroke=\"#7a5230\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M-2-6 4-18M4-16 12-10\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"6\" cy=\"-22\" r=\"4\" fill=\"#d6006e\"/></g>"
  },
  rules:{
    SPRINGREITER:{sights:1,day:true,weather:["sun","mixed"],once:true,
      scene(x,{put,things}){put(x+55,things.springreiter,{back:true,room:110});return 140}
    }
  }
});
