// Synchronized slapstick chain-reactions ("Auslöser + Ziel + Pointe") & regional theme coupling.
// Every throw target lives as a regular motif() file in src/motive/wegrand/combo*.js (6600 ms cycle).
const COMBOS=(()=>{
  const THROW={
  "javelin": [
    {
      "id": "comboBootSinkt",
      "at": 240,
      "room": 68,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboHutBeule",
      "at": 188,
      "room": 44,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboAutoDach",
      "at": 240,
      "room": 64,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboBallonPlatzt",
      "at": 176,
      "room": 44,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboHeuballen",
      "at": 240,
      "room": 46,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboZielscheibe",
      "at": 240,
      "room": 40,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboBrezelSpeer",
      "at": 240,
      "room": 54,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboKuerbisSpeer",
      "at": 240,
      "room": 44,
      "weather": [
        "sun",
        "mixed"
      ]
    }
  ],
  "discus": [
    {
      "id": "comboHundDiskus",
      "at": 208,
      "room": 44,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboPicknickDiskus",
      "at": 206,
      "room": 52,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboEntenDiskus",
      "at": 206,
      "room": 58,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboPizzaDeckel",
      "at": 206,
      "room": 44,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboHutFangen",
      "at": 206,
      "room": 42,
      "weather": [
        "sun",
        "mixed"
      ]
    }
  ],
  "shotPut": [
    {
      "id": "comboKegelStrike",
      "at": 78,
      "room": 40,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboMaulwurfHelm",
      "at": 80,
      "room": 36,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboWippeBall",
      "at": 78,
      "room": 44,
      "weather": [
        "sun",
        "mixed"
      ]
    },
    {
      "id": "comboGlockeBimmelt",
      "at": 80,
      "room": 40,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    },
    {
      "id": "comboFroschSprung",
      "at": 80,
      "room": 42,
      "weather": [
        "sun",
        "rain",
        "mixed"
      ]
    }
  ]
};
  // Regional theme hints: when a skyline/region is visible, gently favor matching local sights & characters.
  const THEMES={
    skyVenedig:['gondoliere'],
    skyTokio:['sumoRinger'],
    skyKyoto:['sumoRinger'],
    skyOsaka:['sumoRinger'],
    fuji:['sumoRinger'],
    skyMexikoStadt:['mariachi'],
    skyEdinburgh:['dudelsack'],
    skyLuzern:['alphorn'],
    skyBern:['alphorn'],
    skyZuerich:['alphorn'],
    skyInnsbruck:['alphorn'],
    skySalzburg:['alphorn'],
    alps:['alphorn'],
    bergweide:['alphorn'],
    skyLissabon:['fadoGitarre'],
    skyWien:['kaffeeKellner','maroniRoester'],
    skyParis:['baeckereiBaguette','kaffeeKellner','strassenmaler','TORTEFLIEGT'],
    skyHongkong:['dingDing'],
    skyLondon:['doppeldeckerBus','telefonzelleUk'],
    rollhofen:['BREZELSTAND','TRACHTENTANZ','FINGERHAKLER','brezelBaecker','schuhplattler'],
    rothenberg:['BREZELSTAND','TRACHTENTANZ','FINGERHAKLER','brezelBaecker','schuhplattler'],
    schnaittach:['BREZELSTAND','TRACHTENTANZ','brezelBaecker'],
    skyMuenchen:['BREZELSTAND','TRACHTENTANZ','FINGERHAKLER','brezelBaecker','schuhplattler'],
    skySydney:['kaenguru','koalaBaum'],
    skyMelbourne:['kaenguru','koalaBaum'],
    skyBrisbane:['kaenguru','koalaBaum'],
    skyPerth:['kaenguru','koalaBaum'],
    skyBangkok:['tuktuk'],
    skySanFrancisco:['tramAlt','cybercab'],
    skyAmsterdam:['lastenrad','tandemBike'],
    skyNewYork:['taxi','TAXIABWINKEN']
  };
  // Non-blocking hero micro-reactions while jogging past memorable scenes or sky events.
  const REACT={
    golfFore:'duckRun',
    bumerangHut:'duckRun',
    comboHutBeule:'duckRun',
    comboBallonPlatzt:'duckRun',
    jet:'lookUpRun',
    aerobatRoll:'lookUpRun',
    starship:'lookUpRun',
    falcon:'lookUpRun',
    zeppelin:'lookUpRun',
    fliegenderTeppich:'lookUpRun',
    doppeldecker:'lookUpRun',
    alien:'wave',
    roboter:'wave',
    roboterNachmacher:'wave',
    taxiAbwinken:'wave',
    blitzerGag:'wave',
    elefantDusche:'wave',
    kaenguru:'wave',
    seeloeweKopfball:'cheer',
    torteFliegt:'cheer',
    kleineBuehne:'cheer',
    spielmannszug:'cheer',
    trachtentanz:'cheer',
    comboBootSinkt:'cheer',
    comboKegelStrike:'cheer'
  };
  const react=name=>REACT[name]||null;
  const pick=(kind,weather,choose)=>{
    const list=(THROW[kind]||[]).filter(c=>!c.weather||c.weather.includes(weather));
    return list.length?choose('combo_'+kind,list):null;
  };
  const regional=(lands,pool,rnd)=>{
    const hits=[...new Set(lands.flatMap(land=>THEMES[land]||[]))].filter(name=>pool.includes(name));
    return hits.length?hits[Math.floor(rnd()*hits.length)]:null;
  };
  const all=()=>Object.entries(THROW).flatMap(([kind,list])=>list.map(c=>({kind,...c,svg:STORY_THINGS[c.id]})));
  return {THROW,THEMES,REACT,react,pick,regional,all};
})();
