motif("Laubbläser im Gegenwind",{
  things:{
    laubWind:'<g transform="translate(-26 0)"><circle cx="1" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24 10-20M0-24-5-20M0-15 4-7 5 0M0-15-4-7-5 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><path d="M7-20H20" fill="none" stroke="#e8602c" stroke-width="3" stroke-linecap="round"/></g><g data-do="along" data-t="3000" data-path="0 -2 -18 0|1200 28 -26 120|1800 32 -32 200|2800 -18 -34 360"><circle cx="0" cy="0" r="2.8" fill="#e8602c"/><circle cx="7" cy="4" r="2.5" fill="#f2c230"/><circle cx="-5" cy="5" r="2.4" fill="#c58a4a"/></g>'
  },
  rules:{
    LAUBWIND:{sights:1,once:true,scene(x,{put,things}){put(x+44,things.laubWind,{back:true,shift:0,room:88});return 118;}}
  }
});
