motif("Maibaum",{
  things:{
    maibaum:"<path d=\"M0 0V-52\" fill=\"none\" stroke=\"white\" stroke-width=\"4.4\"/><path d=\"M0 0V-52\" fill=\"none\" stroke=\"#3a45d6\" stroke-width=\"4.4\" stroke-dasharray=\"5 5\"/><circle cx=\"0\" cy=\"-46\" r=\"8\" fill=\"none\" stroke=\"#2d9a59\" stroke-width=\"3\"/><path d=\"M-12-32H12M-10-20H10\" fill=\"none\" stroke=\"#8a5a33\" stroke-width=\"2\"/>"
  },
  rules:{
    MAIBAUM:{sights:1,once:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+36,things.maibaum,{back:true,room:72});return 102;}}
  }
});
