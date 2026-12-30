motif("Kran hebt Klavier",{
  things:{
    kranKlavier:"<path d=\"M-32 0V-52H16M16-52V-36\" fill=\"none\" stroke=\"#f2c230\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M16-36 4-24M16-36 28-24\" fill=\"none\" stroke=\"#8b90a0\" stroke-width=\"1.2\"/><path d=\"M2-24H30V-14H2Z\" fill=\"#20242f\"/><path d=\"M6-14V-8M26-14V-8\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2\"/>"
  },
  rules:{
    KRANKLAVIER:{sights:1,once:true,scene(x,{put,things}){put(x+42,things.kranKlavier,{back:true,room:84});return 114;}}
  }
});
