motif("Golfball – Fore! Ducken",{
  things:{
    golfFore:'<g transform="translate(-38 0)"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24 9-29M0-24 7-19M0-15 5-7 6 0M0-15-5-7-6 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><path d="M9-29 17-37" fill="none" stroke="#8b90a0" stroke-width="1.6" stroke-linecap="round"/></g><g data-do="along" data-t="3200" data-path="400 -24 -12 0|1100 0 -48 0|1800 28 -44 0|2500 54 -6 0|3000 58 -2 0"><circle r="2.2" fill="white" stroke="#20242f" stroke-width="1.1"/></g><g transform="translate(26 0)"><g data-do="phase" data-t="3200" data-a="0" data-b="1300"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24 6-19M0-24-6-19M0-15 4-7 5 0M0-15-4-7-5 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g><g data-do="phase" data-t="3200" data-a="1300" data-b="3200"><circle cx="3" cy="-23" r="3.6" fill="#d6006e"/><path d="M1-20-2-12M0-18 6-24M0-18-6-23M-2-12 5-6 6 0M-2-12-5-6-6 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g></g>'
  },
  rules:{
    GOLFFORE:{sights:1,once:true,day:true,weather:['sun','mixed'],scene(x,{put,things}){put(x+58,things.golfFore,{back:true,shift:0,room:116});return 146;}}
  }
});
