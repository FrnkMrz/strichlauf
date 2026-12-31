motif("Blitzer-Gag am Wegrand",{
  things:{
    blitzerGag:'<g transform="translate(-26 0)"><path d="M0 0V-28" fill="none" stroke="#8b90a0" stroke-width="2.6"/><rect x="-7" y="-42" width="14" height="15" rx="2" fill="#dfe2ea" stroke="#20242f" stroke-width="1.6"/><circle cx="0" cy="-37" r="3" fill="#20242f"/><circle cx="0" cy="-31" r="2.2" fill="#d21f2b"/><g data-do="phase" data-t="2800" data-a="1000" data-b="1550"><circle cx="0" cy="-31" r="7" fill="#f2c230" fill-opacity=".55"/><path d="M8-31H16M6-37 13-42M6-25 13-20" fill="none" stroke="#f2c230" stroke-width="1.8" stroke-linecap="round"/></g></g><g transform="translate(22 0)"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M-5-37H5" fill="none" stroke="#3a45d6" stroke-width="2.2"/><path d="M0-31V-15M0-24-7-20M0-15 4-7 5 0M0-15-4-7-5 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><g data-do="phase" data-t="2800" data-a="0" data-b="1500"><path d="M0-24 7-20" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g><g data-do="phase" data-t="2800" data-a="1500" data-b="2800"><path d="M0-24 10-33" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g></g>'
  },
  rules:{
    BLITZERGAG:{sights:1,once:true,scene(x,{put,things}){put(x+48,things.blitzerGag,{back:true,shift:0,room:96});return 126;}}
  }
});
