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
  // Calendar season helper (accepts a Date, defaults to today) for seasonal home decor & cluster weighting.
  const seasonOf=(d=new Date())=>{
    const m=d.getMonth()+1,day=d.getDate();
    if(m===12&&day>=1&&day<=26)return 'christmas';
    if(m===12&&day===31||m===1&&day===1)return 'newyear';
    if(m===3&&day>=20||m===4&&day<=25)return 'easter';
    if(m>=3&&m<=5)return 'spring';
    if(m>=6&&m<=8)return 'summer';
    if(m>=9&&m<=11)return 'autumn';
    return 'winter';
  };
  // 56 themed multi-motif ensemble clusters combining existing stationary props and figures into mini-worlds.
  const CLUSTERS=[
    // Baustelle & Technik (6)
    {id:'clusterGlasfaser',title:'Glasfaser-Baustelle',weather:['sun','mixed'],items:[{id:'trafficCone',dx:0,room:26},{id:'fibre',dx:44},{id:'kabelverzweiger',dx:98},{id:'arbeitsbuehne',dx:152}]},
    {id:'clusterStrassenbau',title:'Straßenbau-Kolonne',weather:['sun','mixed'],items:[{id:'trafficCone',dx:0,room:26},{id:'teermaschine',dx:52},{id:'strassenwalze',dx:112},{id:'worker',dx:162,left:true}]},
    {id:'clusterKranKlavier',title:'Klavier am Kran',items:[{id:'trafficCone',dx:0,room:26},{id:'kranKlavier',dx:52},{id:'headScratch',dx:104,left:true},{id:'fotograf',dx:142,left:true}]},
    {id:'clusterVermessung',title:'Vermessungstrupp',weather:['sun','mixed'],items:[{id:'vermesser',dx:0},{id:'trafficCone',dx:48,room:26},{id:'reflektor',dx:96,left:true},{id:'toolbox',dx:134,room:28}]},
    {id:'clusterSchweisswerk',title:'Werkstatt-Hof',items:[{id:'workshop',dx:0},{id:'schweisser',dx:62},{id:'gabelstapler',dx:116},{id:'toolbox',dx:164,room:28}]},
    {id:'clusterHolzplatz',title:'Holzplatz am Waldrand',weather:['sun','mixed'],items:[{id:'woodpile',dx:0},{id:'holzspalter',dx:58},{id:'digger',dx:118}]},
    // Street-Food, Genuss & Märkte (8)
    {id:'clusterFoodFestival',title:'Street-Food-Festival',seasons:['summer','spring'],items:[{id:'pizza',dx:0},{id:'snack',dx:56},{id:'doner',dx:112},{id:'brezelstand',dx:166}]},
    {id:'clusterFruehstueck',title:'Frühstücks-Ecke',items:[{id:'baeckereiBaguette',dx:0},{id:'brezelBaecker',dx:46},{id:'kaffeeToGo',dx:92,left:true},{id:'benchPretzel',dx:140}]},
    {id:'clusterCafeTerrasse',title:'Straßencafé',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'kaffeeKellner',dx:0},{id:'coffeeBlow',dx:44,left:true},{id:'newspaper',dx:88},{id:'flowerPot',dx:130,room:26}]},
    {id:'clusterEisSommer',title:'Eis-Oase',weather:['sun'],seasons:['summer'],items:[{id:'eiswagen',dx:0},{id:'sommerEisbecher',dx:58},{id:'iceLick',dx:98,left:true},{id:'sunBask',dx:142}]},
    {id:'clusterSpaetiEcke',title:'Späti-Meile',items:[{id:'spaeti',dx:0},{id:'getraenkekiste',dx:54,room:30},{id:'handyladen',dx:106},{id:'kaffeeToGo',dx:154,left:true}]},
    {id:'clusterPicknickWiese',title:'Picknick im Grünen',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'picnicBasket',dx:0,room:28},{id:'picnicSit',dx:42},{id:'appleBite',dx:86,left:true},{id:'dogTree',dx:136}]},
    {id:'clusterBiergarten',title:'Biergarten-Gaudi',weather:['sun','mixed'],seasons:['summer','autumn'],items:[{id:'beer',dx:0},{id:'oktoberfestMass',dx:56},{id:'grill',dx:108},{id:'accordion',dx:154,left:true}]},
    {id:'clusterMaroniAbend',title:'Maroni- & Glühweinecke',seasons:['autumn','winter','christmas'],items:[{id:'maronistand',dx:0},{id:'maroniRoester',dx:52},{id:'mulled',dx:102},{id:'lamp',dx:148,room:26}]},
    // Feste, Kultur & Tradition (7)
    {id:'clusterDorffest',title:'Fränkisches Dorffest',weather:['sun','mixed'],seasons:['spring','summer','autumn'],items:[{id:'maibaum',dx:0},{id:'trachtentanz',dx:54},{id:'schuhplattler',dx:106},{id:'spielmannszug',dx:158}]},
    {id:'clusterBuehneKonzert',title:'Open-Air-Konzert',weather:['sun','mixed'],seasons:['summer'],items:[{id:'kleineBuehne',dx:0},{id:'airGuitar',dx:60},{id:'jubelFan',dx:100,left:true},{id:'clap',dx:138,left:true}]},
    {id:'clusterBlaskapelle',title:'Blasmusik & Polonaise',items:[{id:'trumpet',dx:0},{id:'bigDrum',dx:44},{id:'accordion',dx:88},{id:'polonaise',dx:144}]},
    {id:'clusterWalzerPlatz',title:'Walzer am Marktbrunnen',weather:['sun','mixed'],items:[{id:'fountainMarket',dx:0},{id:'walzerPaar',dx:56},{id:'violin',dx:108,left:true},{id:'flowerSmell',dx:148}]},
    {id:'clusterWeltmusik',title:'Weltmusik-Treff',weather:['sun','mixed'],items:[{id:'mariachi',dx:0},{id:'fadoGitarre',dx:46},{id:'banjoSpieler',dx:92},{id:'tambourine',dx:136,left:true}]},
    {id:'clusterAlpenklang',title:'Gipfel-Klang',items:[{id:'alphorn',dx:0},{id:'dudelsack',dx:54},{id:'drehorgel',dx:104},{id:'fernglasWanderer',dx:150,left:true}]},
    {id:'clusterChorkonzert',title:'Park-Serenade',weather:['sun','mixed'],items:[{id:'chorgruppe',dx:0},{id:'dirigentVoegel',dx:58},{id:'floetenspieler',dx:104,left:true},{id:'benchBook',dx:150}]},
    // Zirkus, Straßenkunst & Comedy (8)
    {id:'clusterZirkusShow',title:'Straßenzirkus',weather:['sun','mixed'],items:[{id:'karnevalClown',dx:0},{id:'jonglageKeulen',dx:46},{id:'unicycle',dx:92},{id:'stilts',dx:138,left:true}]},
    {id:'clusterPantomimeEck',title:'Pantomimen-Gipfel',items:[{id:'pantomimeWand',dx:0},{id:'pantomimeStatue',dx:52},{id:'mimeBox',dx:96},{id:'headScratch',dx:138,left:true}]},
    {id:'clusterSeifenblasen',title:'Seifenblasen-Traum',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'seifenblasenRiese',dx:0},{id:'bubbles',dx:48},{id:'ballonHund',dx:94},{id:'balloons',dx:138,left:true}]},
    {id:'clusterZauberShow',title:'Magier & Hütchenspieler',items:[{id:'zauberer',dx:0},{id:'shellGame',dx:50},{id:'origamiFalter',dx:100},{id:'zauberwuerfel',dx:142,left:true}]},
    {id:'clusterTanzBattle',title:'Streetdance-Battle',items:[{id:'breakdance',dx:0},{id:'moonwalk',dx:48},{id:'flossDance',dx:94},{id:'tapDance',dx:138,left:true}]},
    {id:'clusterJonglierTreff',title:'Jonglier-Wiese',weather:['sun','mixed'],items:[{id:'ringJonglage',dx:0},{id:'diabolo',dx:48},{id:'jojoProfi',dx:94},{id:'hulaDrei',dx:140,left:true}]},
    {id:'clusterKunstMeile',title:'Künstler-Allee',weather:['sun','mixed'],items:[{id:'strassenmaler',dx:0},{id:'parkMaler',dx:50},{id:'painter',dx:98},{id:'benchSketch',dx:146}]},
    {id:'clusterTortenSlapstick',title:'Kellner-Chaos',items:[{id:'torteFliegt',dx:0},{id:'waiter',dx:54},{id:'pizzaTurm',dx:98},{id:'fotograf',dx:142,left:true}]},
    // Sport, Fitness & Park (8)
    {id:'clusterParkSport',title:'Park-Sporttag',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'parkYoga',dx:0},{id:'taiChi',dx:48},{id:'slackliner',dx:100},{id:'bballDribble',dx:150,left:true}]},
    {id:'clusterTrampolinSpass',title:'Sprung-Arena',weather:['sun','mixed'],items:[{id:'miniTrampolin',dx:0},{id:'trampolinSalto',dx:52},{id:'pogoBounce',dx:98},{id:'seilspringer',dx:142,left:true}]},
    {id:'clusterAkrobatik',title:'Akrobatik-Wiese',weather:['sun','mixed'],items:[{id:'handstandHold',dx:0},{id:'kopfstand',dx:46},{id:'spagat',dx:94},{id:'brueckeTurnen',dx:142}]},
    {id:'clusterMinigolfClub',title:'Golf- & Minigolf-Ecke',weather:['sun','mixed'],items:[{id:'minigolf',dx:0},{id:'drivingRange',dx:56},{id:'golfer',dx:110},{id:'golfFore',dx:160}]},
    {id:'clusterFreizeitSpiele',title:'Spiele-Treff im Park',weather:['sun','mixed'],items:[{id:'chess',dx:0},{id:'schachSpieler',dx:48},{id:'bouleSpieler',dx:96},{id:'dartPlayer',dx:142,left:true}]},
    {id:'clusterWurfSpiele',title:'Wurf- & Rückschlag-Wiese',weather:['sun','mixed'],seasons:['summer'],items:[{id:'frisbeeThrow',dx:0},{id:'frisbeeFanger',dx:52,left:true},{id:'bumerang',dx:100},{id:'badminton',dx:146,left:true}]},
    {id:'clusterKinderFest',title:'Kinderfest-Spiele',weather:['sun','mixed'],day:true,items:[{id:'huepfkaestchen',dx:0},{id:'eierlaufen',dx:50},{id:'sackhuepfen',dx:96},{id:'tugOfWar',dx:150}]},
    {id:'clusterCalisthenics',title:'Outdoor-Gym',items:[{id:'reckTurner',dx:0},{id:'klimmzuege',dx:48},{id:'bouldern',dx:98},{id:'lifter',dx:146,left:true}]},
    // Landleben, Bauernhof & Tiere (6)
    {id:'clusterReiterhof',title:'Reiterhof & Turnier',weather:['sun','mixed'],items:[{id:'pferdNah',dx:0},{id:'reiterLeine',dx:56},{id:'springreiter',dx:114},{id:'cowboy',dx:168}]},
    {id:'clusterBauernhof',title:'Bauernhof-Idylle',weather:['sun','mixed'],items:[{id:'cow',dx:0},{id:'sheep',dx:50},{id:'tractorPulling',dx:108},{id:'farmer',dx:162,left:true}]},
    {id:'clusterImkerei',title:'Bienen- & Honigstation',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'bienenwagen',dx:0},{id:'beehive',dx:56},{id:'bees',dx:98},{id:'imker',dx:142,left:true}]},
    {id:'clusterWaldTiere',title:'Natur-Beobachtung',items:[{id:'deer',dx:0},{id:'waschbaer',dx:50},{id:'biberDamm',dx:102},{id:'storchNah',dx:154}]},
    {id:'clusterVogelPark',title:'Vogel-Paradies',items:[{id:'vogelBeobachter',dx:0},{id:'taubenFuetterer',dx:48},{id:'duckFeed',dx:96},{id:'owl',dx:144}]},
    {id:'clusterExotenEck',title:'Zoo-Promenade',weather:['sun','mixed'],items:[{id:'giraffeZaun',dx:0},{id:'elefantDusche',dx:58},{id:'koalaBaum',dx:114},{id:'faultierAst',dx:164}]},
    // Wasser, Hafen & Küste (4)
    {id:'clusterHafenMeile',title:'Hafen-Promenade',items:[{id:'lighthouse',dx:0},{id:'fischkutter',dx:58},{id:'ruderSkiff',dx:116},{id:'angler',dx:166,left:true}]},
    {id:'clusterSeeAbenteuer',title:'See-Gaudi',weather:['sun','mixed'],seasons:['summer'],items:[{id:'swanBoat',dx:0},{id:'supHund',dx:56},{id:'ubootPeriskop',dx:112},{id:'rubberDuck',dx:158}]},
    {id:'clusterStrandShow',title:'Küsten-Show',weather:['sun','mixed'],seasons:['summer'],items:[{id:'seeloeweBall',dx:0},{id:'seeloeweKopfball',dx:56},{id:'walFontaene',dx:114},{id:'castle',dx:164}]},
    {id:'clusterMuehlenBach',title:'Mühlenbach',weather:['sun','mixed'],items:[{id:'wasserrad',dx:0},{id:'stream',dx:54},{id:'fountainWell',dx:106},{id:'gardener',dx:154,left:true}]},
    // Stadt, Kurioses & Sci-Fi/Fantasy (5)
    {id:'clusterStadtTrubel',title:'Stadt-Verkehrs-Gag',items:[{id:'taxistand',dx:0},{id:'taxiAbwinken',dx:54},{id:'blitzerGag',dx:108},{id:'ordnungsamt',dx:156,left:true}]},
    {id:'clusterUmzugChaos',title:'Großer Umzugstag',items:[{id:'umzugSofa',dx:0},{id:'kartonStapel',dx:54},{id:'rollkoffer',dx:98},{id:'suitcase',dx:138,room:28}]},
    {id:'clusterSciFiTreff',title:'Besuch aus dem All',items:[{id:'alien',dx:0},{id:'roboter',dx:52},{id:'roboterNachmacher',dx:104},{id:'astronom',dx:154}]},
    {id:'clusterMaerchenWelt',title:'Märchen-Ecke',items:[{id:'ritterDrache',dx:0},{id:'einhorn',dx:58},{id:'nessie',dx:114},{id:'gnome',dx:160,room:26}]},
    {id:'clusterTouristen',title:'Sightseeing-Gruppe',items:[{id:'stadtfuehrung',dx:0},{id:'guide',dx:54},{id:'telefonzelleUk',dx:104},{id:'selfieHund',dx:150,left:true}]},
    // Jahreszeiten & Feiertage (4)
    {id:'clusterWintermarkt',title:'Weihnachtsmarkt',weather:['winter'],seasons:['christmas','winter'],items:[{id:'xmas',dx:0},{id:'mulled',dx:54},{id:'maronistand',dx:106},{id:'nikolaus',dx:156,left:true}]},
    {id:'clusterWinterSpass',title:'Winter-Gaudi',weather:['winter'],seasons:['winter','christmas'],items:[{id:'snowman',dx:0},{id:'schneemannLiege',dx:52},{id:'eisstock',dx:106},{id:'snowball',dx:156,left:true}]},
    {id:'clusterOsterFruehling',title:'Oster- & Frühlingsfest',weather:['sun','mixed'],seasons:['easter','spring'],items:[{id:'easterWell',dx:0},{id:'osterhase',dx:54},{id:'blumenfahrrad',dx:106},{id:'blumenGiesserWeg',dx:156,left:true}]},
    {id:'clusterHerbstWind',title:'Herbst- & Kürbisfest',weather:['sun','mixed'],seasons:['autumn'],items:[{id:'kuerbisWeg',dx:0},{id:'kuerbisLaterne',dx:50},{id:'herbstDrachen',dx:100},{id:'laubWind',dx:152}]}
  ];
  const cluster=(weather,night,season,canUse,rnd)=>{
    const pool=[];
    for(const c of CLUSTERS){
      if(c.weather&&!c.weather.includes(weather))continue;
      if(c.day&&night)continue;
      if(!canUse(c.id))continue;
      const active=c.items.filter(it=>canUse(it.id));
      if(active.length<2)continue;
      const entry={...c,active};
      pool.push(entry);
      if(c.seasons?.includes(season)){pool.push(entry);pool.push(entry)}
    }
    return pool.length?pool[Math.floor(rnd()*pool.length)]:null;
  };
  const pick=(kind,weather,choose)=>{
    const list=(THROW[kind]||[]).filter(c=>!c.weather||c.weather.includes(weather));
    return list.length?choose('combo_'+kind,list):null;
  };
  const regional=(lands,pool,rnd)=>{
    const hits=[...new Set(lands.flatMap(land=>THEMES[land]||[]))].filter(name=>pool.includes(name));
    return hits.length?hits[Math.floor(rnd()*hits.length)]:null;
  };
  const all=()=>Object.entries(THROW).flatMap(([kind,list])=>list.map(c=>({kind,...c,svg:STORY_THINGS[c.id]})));
  return {THROW,THEMES,REACT,CLUSTERS,seasonOf,cluster,react,pick,regional,all};
})();
