motif("Giraffen-Hecke",{
  things:{
    heckeGiraffe:"<rect x=\"-26\" y=\"-16\" width=\"52\" height=\"16\" rx=\"4\" fill=\"#2d9a59\" stroke=\"#20242f\" stroke-width=\"1.6\"/><path d=\"M4-16 10-42 18-40 16-35 12-35 10-16Z\" fill=\"#2d9a59\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>"
  },
  rules:{
    HECKEGIRAFFE:{sights:1,once:true,scene(x,{put,things}){put(x+37,things.heckeGiraffe,{back:true,room:74});return 104;}}
  }
});
