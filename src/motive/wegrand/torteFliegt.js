motif("Kellner fängt fliegende Torte",{
  things:{
    torteFliegt:'<g transform="translate(-16 0)"><circle cx="2" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31-1-15M0-24 12-23M0-24-7-20M-1-15 6-7 8 0M-1-15-5-7-8 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><path d="M8-23H22" fill="none" stroke="#8b90a0" stroke-width="2.2" stroke-linecap="round"/></g><g data-do="along" data-t="3000" data-path="0 -1 -27 0|600 8 -48 20|1200 18 -50 180|1800 8 -40 340|2200 -1 -27 360|3000 -1 -27 360"><rect x="-5" y="-5" width="10" height="5" rx="1" fill="#f7a8b8" stroke="#20242f" stroke-width="1.2"/><circle cx="0" cy="-6.5" r="1.6" fill="#d21f2b"/></g><g data-do="phase" data-t="3000" data-a="2200" data-b="2950"><path d="M-8-36-12-40M6-36 10-40M-1-38V-43" fill="none" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/></g>'
  },
  rules:{
    TORTEFLIEGT:{sights:1,once:true,scene(x,{put,things}){put(x+38,things.torteFliegt,{back:true,shift:0,room:76});return 106;}}
  }
});
