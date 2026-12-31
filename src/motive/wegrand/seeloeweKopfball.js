motif("Seelöwe spielt Kopfball",{
  things:{
    seeloeweKopfball:'<g transform="translate(-30 0)"><path d="M-14 0Q-12-13 0-15Q6-17 8-24Q10-26 12-22Q10-11 14 0Z" fill="#8b90a0" stroke="#20242f" stroke-width="1.6"/></g><g data-do="along" data-t="3000" data-path="0 -20 -31 0|750 0 -52 180|1500 22 -42 360|2250 0 -52 540|3000 -20 -31 720"><circle r="4.8" fill="#f2c230" stroke="#20242f" stroke-width="1.3"/><path d="M-4.5 0H4.5M0-4.5V4.5" fill="none" stroke="#d6006e" stroke-width="1.1"/></g><g transform="translate(24 0)"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24-8-30M0-24 8-30M0-15 5-7 6 0M0-15-5-7-6 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g>'
  },
  rules:{
    SEELOEWEKOPFBALL:{sights:1,once:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+52,things.seeloeweKopfball,{back:true,shift:0,room:104});return 134;}}
  }
});
