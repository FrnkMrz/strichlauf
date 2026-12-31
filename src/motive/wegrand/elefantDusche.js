motif("Elefant erfrischt Läufer",{
  things:{
    elefantDusche:'<g transform="translate(-26 0)"><path d="M-12-9V0M-5-9V0M5-9V0M12-9V0" fill="none" stroke="#8b90a0" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="15" ry="10" fill="#c3c7d0" stroke="#20242f" stroke-width="1.6"/><path d="M13-18Q22-20 20-33" fill="none" stroke="#c3c7d0" stroke-width="4" stroke-linecap="round"/><path d="M13-18Q22-20 20-33" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linecap="round"/></g><g data-do="phase" data-t="2800" data-a="600" data-b="2200"><path d="M-6-35Q10-50 26-38M-4-34Q12-46 28-34" fill="none" stroke="#3a45d6" stroke-width="1.6" stroke-dasharray="3 2"/></g><g transform="translate(26 0)"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24-7-20M0-15 5-7 6 0M0-15-5-7-6 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><g data-do="phase" data-t="2800" data-a="0" data-b="1200"><path d="M0-24 7-20" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g><g data-do="phase" data-t="2800" data-a="1200" data-b="2800"><path d="M0-24 9-33" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><path d="M13-35 16-38M14-31H18" fill="none" stroke="#f2c230" stroke-width="1.5" stroke-linecap="round"/></g></g>'
  },
  rules:{
    ELEFANTDUSCHE:{sights:1,once:true,day:true,weather:['sun'],scene(x,{put,things}){put(x+52,things.elefantDusche,{back:true,shift:0,room:104});return 134;}}
  }
});
