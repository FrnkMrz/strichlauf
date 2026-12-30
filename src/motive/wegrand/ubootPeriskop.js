motif("U-Boot-Periskop",{
  things:{
    ubootPeriskop:"<path d=\"M-30 0H30\" fill=\"none\" stroke=\"#cfe4fb\" stroke-width=\"4\"/><path d=\"M0 0V-26H10\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"11\" cy=\"-26\" r=\"2.4\" fill=\"#cfe4fb\" stroke=\"#20242f\" stroke-width=\"1.2\"/>"
  },
  rules:{
    UBOOTPERISKOP:{sights:1,once:true,scene(x,{put,things}){put(x+36,things.ubootPeriskop,{back:true,room:72});return 102;}}
  }
});
