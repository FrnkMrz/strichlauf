// Synchronized slapstick chain-reactions ("Auslöser + Ziel + Pointe").
// Every target shares shift:0 with the thrower (6600 ms cycle: flight, landing at about 2700, flag, pause) and respects weather & room rules.
const COMBOS=(()=>{
  const THROW={
    javelin:[
      {
        id:'bootSinkt',title:'Speer trifft Schwanenboot',at:240,room:68,weather:['sun','mixed'],
        svg:'<ellipse cx="0" cy="-2" rx="30" ry="3.8" fill="#cfe4fb"/><g data-do="sink" data-t="6600" data-a="2720"><path d="M-20-4Q-22-16-6-16H12Q20-16 18-4Z" fill="white" stroke="#20242f" stroke-width="1.6"/><path d="M13-14Q20-26 13-31Q8-32 10-27" fill="none" stroke="white" stroke-width="4.2" stroke-linecap="round"/><path d="M13-14Q20-26 13-31Q8-32 10-27" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linecap="round"/><path d="M10-29 6-28" fill="none" stroke="#e8602c" stroke-width="1.8" stroke-linecap="round"/></g><g data-do="phase" data-t="6600" data-a="0" data-b="2720"><circle cx="-3" cy="-22" r="3.2" fill="#d6006e"/><path d="M-3-19V-13" fill="none" stroke="#20242f" stroke-width="2"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="6600"><ellipse cx="-4" cy="-5" rx="7" ry="2.6" fill="#d6006e" stroke="#20242f" stroke-width="1.2"/><circle cx="-4" cy="-12" r="3.2" fill="#d6006e"/><path d="M-4-9V-5M-4-8 4-15M-4-8-11-14" fill="none" stroke="#20242f" stroke-width="1.9" stroke-linecap="round"/><circle cx="14" cy="-10" r="2" fill="white" stroke="#3a45d6" stroke-width="1"/><circle cx="19" cy="-16" r="1.5" fill="white" stroke="#3a45d6" stroke-width="1"/></g>'
      },
      {
        id:'hutBeule',title:'Speer streift Hut (Comic-Beule)',at:240,room:44,weather:['sun','rain','mixed'],
        svg:'<g data-do="wobble" data-t="6600" data-a="2720" data-b="3450"><circle cx="0" cy="-35" r="3.8" fill="#d6006e"/><path d="M0-31V-15M0-24 7-20M0-24-7-20M0-15 5-7 6 0M0-15-5-7-6 0" fill="none" stroke="#20242f" stroke-width="2.4" stroke-linecap="round"/></g><g data-do="phase" data-t="6600" data-a="0" data-b="2720"><path d="M-7-38H7M-4-38-3-43H3L4-38Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.1"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="6600"><circle cx="0" cy="-41" r="2.6" fill="#f7a8b8" stroke="#d6006e" stroke-width="1"/><path d="M-11-49-9-46M11-49 9-46M0-53V-50" fill="none" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(11 -16) rotate(24)"><path d="M-7-38H7M-4-38-3-43H3L4-38Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.1"/></g></g>'
      },
      {
        id:'autoDach',title:'Speer landet im Autodach',at:240,room:64,weather:['sun','rain','mixed'],
        svg:'<g data-do="wobble" data-t="6600" data-a="2720" data-b="3450"><path d="M-26-6V-15Q-26-18-21-18L-13-19-7-29H8L16-19 23-17Q26-16 26-12V-6Z" fill="#3a45d6" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-11-19H13L7-27H-6Z" fill="#cfe4fb" stroke="#20242f" stroke-width="1.3"/><circle cx="-15" cy="-5" r="5" fill="#20242f"/><circle cx="15" cy="-5" r="5" fill="#20242f"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="3550"><path d="M12-20 19-28M-18-32-14-29M20-32 16-29" fill="none" stroke="#f2c230" stroke-width="1.8" stroke-linecap="round"/></g>'
      },
      {
        id:'ballonPlatzt',title:'Speer lässt Ballon platzen',at:240,room:44,weather:['sun','mixed'],
        svg:'<path d="M0 0V-24M0-24-8-38M0-24 8-38" fill="none" stroke="#8b90a0" stroke-width="1.2"/><circle cx="-8" cy="-41" r="5" fill="#3a45d6" stroke="#20242f" stroke-width="1.2"/><circle cx="8" cy="-41" r="5" fill="#f2c230" stroke="#20242f" stroke-width="1.2"/><g data-do="phase" data-t="6600" data-a="0" data-b="2720"><path d="M0-24V-42" fill="none" stroke="#8b90a0" stroke-width="1.2"/><circle cx="0" cy="-46" r="5.5" fill="#d6006e" stroke="#20242f" stroke-width="1.2"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="3400"><path d="M-7-46-12-46M7-46 12-46M0-53V-58M-5-51-9-55M5-51 9-55" fill="none" stroke="#d6006e" stroke-width="1.8" stroke-linecap="round"/></g>'
      },
      {
        id:'heuballenTreffer',title:'Speer steckt im Heuballen',at:240,room:46,weather:['sun','mixed'],
        svg:'<g data-do="wobble" data-t="6600" data-a="2720" data-b="3400"><circle cx="0" cy="-12" r="12" fill="#f2c230" stroke="#20242f" stroke-width="1.8"/><path d="M-6-12Q0-18 6-12Q0-6-6-12Z" fill="none" stroke="#c58a4a" stroke-width="1.4"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="3500"><path d="M-12-24-17-29M0-26 2-33M12-24 17-29" fill="none" stroke="#c58a4a" stroke-width="1.6" stroke-linecap="round"/></g>'
      },
      {
        id:'zielscheibeGold',title:'Speer trifft Bogenscheibe',at:240,room:40,weather:['sun','rain','mixed'],
        svg:'<g data-do="wobble" data-t="6600" data-a="2720" data-b="3400"><path d="M0 0V-18M-6 0 0-16 6 0" fill="none" stroke="#8a5a33" stroke-width="1.8"/><circle cx="0" cy="-20" r="8" fill="white" stroke="#20242f" stroke-width="1.5"/><circle cx="0" cy="-20" r="5" fill="#3a45d6"/><circle cx="0" cy="-20" r="2.2" fill="#f2c230"/></g><g data-do="phase" data-t="6600" data-a="2720" data-b="3550"><path d="M-12-28-16-32M12-28 16-32M0-32V-37" fill="none" stroke="#f2c230" stroke-width="1.8" stroke-linecap="round"/></g>'
      }
    ],
    discus:[
      {
        id:'hundFaengt',title:'Hund fängt Diskus',at:208,room:44,weather:['sun','rain','mixed'],
        svg:'<g data-do="phase" data-t="6600" data-a="0" data-b="2800"><path d="M-8-9H8M-6-9V0M6-9V0M-8-9-12-14M8-9 12-14" fill="none" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/><circle cx="-13" cy="-15" r="3" fill="#d6006e"/></g><g data-do="phase" data-t="6600" data-a="2800" data-b="6600"><g transform="translate(0 -9) rotate(-14)"><path d="M-8-9H8M-6-9V0M6-9V0M-8-9-12-14M8-9 13-16" fill="none" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/><circle cx="-13" cy="-15" r="3" fill="#d6006e"/></g><path d="M-14-31-17-36M0-32V-37M12-29 16-34" fill="none" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/></g>'
      },
      {
        id:'picknickTeller',title:'Diskus landet auf Picknick-Decke',at:206,room:52,weather:['sun','mixed'],
        svg:'<path d="M-22 0H22L18-5H-18Z" fill="#efd2d9" stroke="#d6006e" stroke-width="1.2"/><rect x="-14" y="-13" width="11" height="8" rx="1.5" fill="#c58a4a" stroke="#20242f" stroke-width="1.3"/><path d="M-12-13Q-8.5-18-5-13" fill="none" stroke="#20242f" stroke-width="1.2"/><g data-do="phase" data-t="6600" data-a="2800" data-b="3550"><path d="M6-10 4-16M12-10 15-16" fill="none" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/></g>'
      },
      {
        id:'entenFlitschen',title:'Diskus flitscht über Ententeich',at:206,room:58,weather:['sun','rain','mixed'],
        svg:'<ellipse cx="0" cy="-2" rx="26" ry="3.5" fill="#cfe4fb"/><ellipse cx="-14" cy="-5" rx="4" ry="2.4" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><circle cx="-11" cy="-8" r="1.8" fill="#f2c230" stroke="#20242f" stroke-width="1"/><ellipse cx="15" cy="-5" rx="4" ry="2.4" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><circle cx="12" cy="-8" r="1.8" fill="#f2c230" stroke="#20242f" stroke-width="1"/><g data-do="phase" data-t="6600" data-a="2800" data-b="3550"><path d="M-6-4Q-3-12 0-4M2-4Q5-14 8-4" fill="none" stroke="#3a45d6" stroke-width="1.6" stroke-linecap="round"/></g>'
      }
    ],
    shotPut:[
      {
        id:'kegelStrike',title:'Kugelstoß-Strike in Kegel',at:78,room:40,weather:['sun','rain','mixed'],
        svg:'<g data-do="phase" data-t="6600" data-a="0" data-b="2640"><path d="M-8 0V-11M0 0V-12M8 0V-11" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/><path d="M-8 0V-11M0 0V-12M8 0V-11" fill="none" stroke="#20242f" stroke-width="1.4" stroke-linecap="round"/><path d="M-9-8H-7M-1-9H1M7-8H9" fill="none" stroke="#d21f2b" stroke-width="2"/></g><g data-do="phase" data-t="6600" data-a="2640" data-b="6600"><path d="M-12-4-18-13M2-6 8-17M10-3 18-10" fill="none" stroke="#20242f" stroke-width="2.2" stroke-linecap="round"/><path d="M-4-19-8-24M4-20 8-25M0-22V-27" fill="none" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/></g>'
      },
      {
        id:'maulwurfHelm',title:'Maulwurf mit Bauhelm',at:80,room:36,weather:['sun','rain','mixed'],
        svg:'<path d="M-12 0Q0-12 12 0Z" fill="#8a5a33" stroke="#20242f" stroke-width="1.5"/><g data-do="phase" data-t="6600" data-a="2640" data-b="6600"><circle cx="0" cy="-12" r="4" fill="#20242f"/><path d="M-5-14Q0-20 5-14Z" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><path d="M-8-21-11-24M8-21 11-24" fill="none" stroke="#d6006e" stroke-width="1.4" stroke-linecap="round"/></g>'
      },
      {
        id:'wippeBall',title:'Kugel katapultiert Ball',at:78,room:44,weather:['sun','mixed'],
        svg:'<path d="M0 0-4-7H4Z" fill="#8a5a33" stroke="#20242f" stroke-width="1.3"/><g data-do="phase" data-t="6600" data-a="0" data-b="2640"><path d="M-16-10 16-4" fill="none" stroke="#20242f" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="-8" r="3.6" fill="#d21f2b" stroke="#20242f" stroke-width="1.1"/></g><g data-do="phase" data-t="6600" data-a="2640" data-b="6600"><path d="M-16-4 16-10" fill="none" stroke="#20242f" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="-34" r="3.6" fill="#d21f2b" stroke="#20242f" stroke-width="1.1"/><path d="M14-27V-16" fill="none" stroke="#8b90a0" stroke-width="1.2" stroke-dasharray="2 2"/></g>'
      }
    ]
  };
  const pick=(kind,weather,choose)=>{
    const list=(THROW[kind]||[]).filter(c=>!c.weather||c.weather.includes(weather));
    return list.length?choose('combo_'+kind,list):null;
  };
  const all=()=>Object.entries(THROW).flatMap(([kind,list])=>list.map(c=>({kind,...c})));
  return {THROW,pick,all};
})();
