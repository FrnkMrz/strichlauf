motif("Eisstockschießen",{
  things:{
    eisstock:"<path d=\"M-42 0H42\" fill=\"none\" stroke=\"#cfe4fb\" stroke-width=\"3\"/><g transform=\"translate(-22 0)\"><circle cx=\"2\" cy=\"-34\" r=\"3.5\" fill=\"#d6006e\"/><path d=\"M0-30-2-15M0-24 10-14M-2-15 5 0M-2-15-6 0\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><rect x=\"6\" y=\"-6\" width=\"14\" height=\"5\" rx=\"2\" fill=\"#8a5a33\" stroke=\"#20242f\" stroke-width=\"1.3\"/><path d=\"M13-6V-14\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"-4\" width=\"6\" height=\"4\" fill=\"#f2c230\" stroke=\"#20242f\" stroke-width=\"1\"/>"
  },
  rules:{
    EISSTOCK:{sights:1,once:true,weather:['winter'],scene(x,{put,things}){put(x+46,things.eisstock,{back:true,room:92});return 122;}}
  }
});
