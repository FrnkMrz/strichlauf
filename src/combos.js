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
    aerobatShow:'lookUpRun',
    starship:'lookUpRun',
    falcon:'lookUpRun',
    zeppelin:'lookUpRun',
    fliegenderTeppich:'lookUpRun',
    doppeldecker:'lookUpRun',
    cowboy:'sprint',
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
    {id:'clusterGlasfaser',title:'Glasfaser-Baustelle',weather:['sun','mixed'],items:[{id:'trafficCone',dx:0,room:32},{id:'fibre',dx:70,room:156},{id:'kabelverzweiger',dx:181,room:58},{id:'arbeitsbuehne',dx:243,room:82}]},
    {id:'clusterStrassenbau',title:'Straßenbau-Kolonne',weather:['sun','mixed'],items:[{id:'trafficCone',dx:0,room:32},{id:'teermaschine',dx:54,room:78},{id:'strassenwalze',dx:120,room:64},{id:'worker',dx:173,room:50,left:true}]},
    {id:'clusterKranKlavier',title:'Klavier am Kran',items:[{id:'trafficCone',dx:0,room:32},{id:'kranKlavier',dx:50,room:70},{id:'headScratch',dx:104,room:34,left:true},{id:'fotograf',dx:142,room:38,left:true}]},
    {id:'clusterVermessung',title:'Vermessungstrupp',weather:['sun','mixed'],items:[{id:'vermesser',dx:0,room:104},{id:'trafficCone',dx:67,room:32},{id:'reflektor',dx:100,room:42,left:true},{id:'toolbox',dx:138,room:32}]},
    {id:'clusterSchweisswerk',title:'Werkstatt-Hof',items:[{id:'workshop',dx:0,room:98},{id:'schweisser',dx:70,room:50},{id:'gabelstapler',dx:126,room:66},{id:'toolbox',dx:176,room:32}]},
    {id:'clusterHolzplatz',title:'Holzplatz am Waldrand',weather:['sun','mixed'],items:[{id:'woodpile',dx:0,room:86},{id:'holzspalter',dx:76,room:58},{id:'digger',dx:138,room:98}]},
    // Street-Food, Genuss & Märkte (8)
    {id:'clusterFoodFestival',title:'Street-Food-Festival',seasons:['summer','spring'],items:[{id:'pizza',dx:0,room:76},{id:'snack',dx:73,room:76},{id:'doner',dx:146,room:76},{id:'brezelstand',dx:221,room:66}]},
    {id:'clusterFruehstueck',title:'Frühstücks-Ecke',items:[{id:'baeckereiBaguette',dx:0,room:50},{id:'brezelBaecker',dx:46,room:40},{id:'kaffeeToGo',dx:87,room:40,left:true},{id:'benchPretzel',dx:128,room:36}]},
    {id:'clusterCafeTerrasse',title:'Straßencafé',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'kaffeeKellner',dx:0,room:40},{id:'coffeeBlow',dx:41,room:38,left:true},{id:'newspaper',dx:81,room:44},{id:'flowerPot',dx:117,room:32}]},
    {id:'clusterEisSommer',title:'Eis-Oase',weather:['sun'],seasons:['summer'],items:[{id:'eiswagen',dx:0,room:74},{id:'sommerEisbecher',dx:58,room:40},{id:'iceLick',dx:99,room:34,left:true},{id:'sunBask',dx:139,room:38}]},
    {id:'clusterSpaetiEcke',title:'Späti-Meile',items:[{id:'spaeti',dx:0,room:78},{id:'getraenkekiste',dx:58,room:32},{id:'handyladen',dx:108,room:62},{id:'kaffeeToGo',dx:160,room:40,left:true}]},
    {id:'clusterPicknickWiese',title:'Picknick im Grünen',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'picnicBasket',dx:0,room:32},{id:'picnicSit',dx:43,room:50},{id:'appleBite',dx:89,room:36,left:true},{id:'dogTree',dx:133,room:96}]},
    {id:'clusterBiergarten',title:'Biergarten-Gaudi',weather:['sun','mixed'],seasons:['summer','autumn'],items:[{id:'beer',dx:0,room:36},{id:'oktoberfestMass',dx:44,room:44},{id:'grill',dx:88,room:36},{id:'accordion',dx:129,room:38,left:true}]},
    {id:'clusterMaroniAbend',title:'Maroni- & Glühweinecke',seasons:['autumn','winter','christmas'],items:[{id:'maronistand',dx:0,room:66},{id:'maroniRoester',dx:54,room:62},{id:'mulled',dx:128,room:78},{id:'lamp',dx:182,room:62}]},
    // Feste, Kultur & Tradition (7)
    {id:'clusterDorffest',title:'Fränkisches Dorffest',weather:['sun','mixed'],seasons:['spring','summer','autumn'],items:[{id:'maibaum',dx:0,room:32},{id:'trachtentanz',dx:44,room:50},{id:'schuhplattler',dx:92,room:38},{id:'spielmannszug',dx:157,room:106}]},
    {id:'clusterBuehneKonzert',title:'Open-Air-Konzert',weather:['sun','mixed'],seasons:['summer'],items:[{id:'kleineBuehne',dx:0,room:94},{id:'airGuitar',dx:68,room:48},{id:'jubelFan',dx:118,room:50,left:true},{id:'clap',dx:164,room:42,left:true}]},
    {id:'clusterBlaskapelle',title:'Blasmusik & Polonaise',items:[{id:'trumpet',dx:0,room:72},{id:'bigDrum',dx:57,room:56},{id:'accordion',dx:108,room:38},{id:'polonaise',dx:168,room:86}]},
    {id:'clusterWalzerPlatz',title:'Walzer am Marktbrunnen',weather:['sun','mixed'],items:[{id:'fountainMarket',dx:0,room:64},{id:'walzerPaar',dx:57,room:42},{id:'violin',dx:99,room:52,left:true},{id:'flowerSmell',dx:146,room:36}]},
    {id:'clusterWeltmusik',title:'Weltmusik-Treff',weather:['sun','mixed'],items:[{id:'mariachi',dx:0,room:46},{id:'fadoGitarre',dx:44,room:42},{id:'banjoSpieler',dx:86,room:46},{id:'tambourine',dx:134,room:42,left:true}]},
    {id:'clusterAlpenklang',title:'Gipfel-Klang',items:[{id:'alphorn',dx:0,room:86},{id:'dudelsack',dx:64,room:38},{id:'drehorgel',dx:104,room:64},{id:'fernglasWanderer',dx:157,room:34,left:true}]},
    {id:'clusterChorkonzert',title:'Park-Serenade',weather:['sun','mixed'],items:[{id:'chorgruppe',dx:0,room:86},{id:'dirigentVoegel',dx:68,room:80},{id:'floetenspieler',dx:129,room:60,left:true},{id:'benchBook',dx:180,room:34}]},
    // Zirkus, Straßenkunst & Comedy (8)
    {id:'clusterZirkusShow',title:'Straßenzirkus',weather:['sun','mixed'],items:[{id:'karnevalClown',dx:0,room:50},{id:'jonglageKeulen',dx:51,room:44},{id:'unicycle',dx:103,room:52},{id:'stilts',dx:150,room:34,left:true}]},
    {id:'clusterPantomimeEck',title:'Pantomimen-Gipfel',items:[{id:'pantomimeWand',dx:0,room:54},{id:'pantomimeStatue',dx:51,room:42},{id:'mimeBox',dx:96,room:40},{id:'headScratch',dx:137,room:34,left:true}]},
    {id:'clusterSeifenblasen',title:'Seifenblasen-Traum',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'seifenblasenRiese',dx:0,room:72},{id:'bubbles',dx:57,room:106},{id:'ballonHund',dx:131,room:42},{id:'balloons',dx:174,room:36,left:true}]},
    {id:'clusterZauberShow',title:'Magier & Hütchenspieler',items:[{id:'zauberer',dx:0,room:50},{id:'shellGame',dx:51,room:44},{id:'origamiFalter',dx:94,room:36},{id:'zauberwuerfel',dx:133,room:38,left:true}]},
    {id:'clusterTanzBattle',title:'Streetdance-Battle',items:[{id:'breakdance',dx:0,room:50},{id:'moonwalk',dx:48,room:40},{id:'flossDance',dx:93,room:42},{id:'tapDance',dx:140,room:44,left:true}]},
    {id:'clusterJonglierTreff',title:'Jonglier-Wiese',weather:['sun','mixed'],items:[{id:'ringJonglage',dx:0,room:44},{id:'diabolo',dx:50,room:48},{id:'jojoProfi',dx:95,room:46},{id:'hulaDrei',dx:143,room:42,left:true}]},
    {id:'clusterKunstMeile',title:'Künstler-Allee',weather:['sun','mixed'],items:[{id:'strassenmaler',dx:0,room:54},{id:'parkMaler',dx:50,room:62},{id:'painter',dx:102,room:82},{id:'benchSketch',dx:164,room:38}]},
    {id:'clusterTortenSlapstick',title:'Kellner-Chaos',items:[{id:'torteFliegt',dx:0,room:54},{id:'waiter',dx:37,room:40},{id:'pizzaTurm',dx:77,room:42},{id:'fotograf',dx:119,room:38,left:true}]},
    // Sport, Fitness & Park (8)
    {id:'clusterParkSport',title:'Park-Sporttag',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'parkYoga',dx:0,room:54},{id:'taiChi',dx:55,room:48},{id:'slackliner',dx:118,room:70},{id:'bballDribble',dx:174,room:44,left:true}]},
    {id:'clusterTrampolinSpass',title:'Sprung-Arena',weather:['sun','mixed'],items:[{id:'miniTrampolin',dx:0,room:34},{id:'trampolinSalto',dx:43,room:44},{id:'pogoBounce',dx:86,room:34},{id:'seilspringer',dx:128,room:42,left:true}]},
    {id:'clusterAkrobatik',title:'Akrobatik-Wiese',weather:['sun','mixed'],items:[{id:'handstandHold',dx:0,room:38},{id:'kopfstand',dx:46,room:46},{id:'spagat',dx:102,room:58},{id:'brueckeTurnen',dx:158,room:46}]},
    {id:'clusterMinigolfClub',title:'Golf- & Minigolf-Ecke',weather:['sun','mixed'],items:[{id:'minigolf',dx:0,room:82},{id:'drivingRange',dx:86,room:82},{id:'golfer',dx:151,room:42},{id:'golfFore',dx:223,room:94}]},
    {id:'clusterFreizeitSpiele',title:'Spiele-Treff im Park',weather:['sun','mixed'],items:[{id:'chess',dx:0,room:32},{id:'schachSpieler',dx:37,room:54},{id:'bouleSpieler',dx:85,room:70},{id:'dartPlayer',dx:141,room:94,left:true}]},
    {id:'clusterWurfSpiele',title:'Wurf- & Rückschlag-Wiese',weather:['sun','mixed'],seasons:['summer'],items:[{id:'frisbeeThrow',dx:0,room:50},{id:'frisbeeFanger',dx:50,room:50,left:true},{id:'bumerang',dx:99,room:50},{id:'badminton',dx:146,room:52,left:true}]},
    {id:'clusterKinderFest',title:'Kinderfest-Spiele',weather:['sun','mixed'],day:true,items:[{id:'huepfkaestchen',dx:0,room:38},{id:'eierlaufen',dx:41,room:48},{id:'sackhuepfen',dx:86,room:34},{id:'tugOfWar',dx:156,room:98}]},
    {id:'clusterCalisthenics',title:'Outdoor-Gym',items:[{id:'reckTurner',dx:0,room:62},{id:'klimmzuege',dx:54,room:38},{id:'bouldern',dx:100,room:46},{id:'lifter',dx:154,room:54,left:true}]},
    // Landleben, Bauernhof & Tiere (6)
    {id:'clusterReiterhof',title:'Reiterhof & Turnier',weather:['sun','mixed'],items:[{id:'pferdNah',dx:0,room:60},{id:'reiterLeine',dx:68,room:78},{id:'springreiter',dx:136,room:66},{id:'cowboy',dx:192,room:60}]},
    {id:'clusterBauernhof',title:'Bauernhof-Idylle',weather:['sun','mixed'],items:[{id:'cow',dx:0,room:62},{id:'sheep',dx:53,room:46},{id:'tractorPulling',dx:137,room:114},{id:'farmer',dx:198,room:42,left:true}]},
    {id:'clusterImkerei',title:'Bienen- & Honigstation',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'bienenwagen',dx:0,room:78},{id:'beehive',dx:64,room:46},{id:'bees',dx:110,room:38},{id:'imker',dx:150,room:62,left:true}]},
    {id:'clusterWaldTiere',title:'Natur-Beobachtung',items:[{id:'deer',dx:0,room:104},{id:'waschbaer',dx:83,room:54},{id:'biberDamm',dx:140,room:60},{id:'storchNah',dx:184,room:48}]},
    {id:'clusterVogelPark',title:'Vogel-Paradies',items:[{id:'vogelBeobachter',dx:0,room:34},{id:'taubenFuetterer',dx:38,room:72},{id:'duckFeed',dx:95,room:74},{id:'owl',dx:153,room:40}]},
    {id:'clusterExotenEck',title:'Zoo-Promenade',weather:['sun','mixed'],items:[{id:'giraffeZaun',dx:0,room:54},{id:'elefantDusche',dx:75,room:94},{id:'koalaBaum',dx:133,room:44},{id:'faultierAst',dx:184,room:50}]},
    // Wasser, Hafen & Küste (4)
    {id:'clusterHafenMeile',title:'Hafen-Promenade',items:[{id:'lighthouse',dx:0,room:50},{id:'fischkutter',dx:82,room:106},{id:'ruderSkiff',dx:186,room:94},{id:'angler',dx:254,room:94,left:true}]},
    {id:'clusterSeeAbenteuer',title:'See-Gaudi',weather:['sun','mixed'],seasons:['summer'],items:[{id:'swanBoat',dx:0,room:78},{id:'supHund',dx:80,room:74},{id:'ubootPeriskop',dx:154,room:66},{id:'rubberDuck',dx:203,room:32}]},
    {id:'clusterStrandShow',title:'Küsten-Show',weather:['sun','mixed'],seasons:['summer'],items:[{id:'seeloeweBall',dx:0,room:38},{id:'seeloeweKopfball',dx:70,room:94},{id:'walFontaene',dx:142,room:66},{id:'castle',dx:206,room:62}]},
    {id:'clusterMuehlenBach',title:'Mühlenbach',weather:['sun','mixed'],items:[{id:'wasserrad',dx:0,room:94},{id:'fountainTrough',dx:78,room:66},{id:'fountainWell',dx:140,room:50},{id:'gardener',dx:186,room:82,left:true}]},
    // Stadt, Kurioses & Sci-Fi/Fantasy (5)
    {id:'clusterStadtTrubel',title:'Stadt-Verkehrs-Gag',items:[{id:'taxistand',dx:0,room:106},{id:'taxiAbwinken',dx:94,room:98},{id:'blitzerGag',dx:169,room:72},{id:'ordnungsamt',dx:225,room:40,left:true}]},
    {id:'clusterUmzugChaos',title:'Großer Umzugstag',items:[{id:'umzugSofa',dx:0,room:84},{id:'kartonStapel',dx:61,room:32},{id:'rollkoffer',dx:90,room:32},{id:'suitcase',dx:117,room:32}]},
    {id:'clusterSciFiTreff',title:'Besuch aus dem All',items:[{id:'alien',dx:0,room:32},{id:'roboter',dx:34,room:34},{id:'roboterNachmacher',dx:89,room:68},{id:'astronom',dx:144,room:62}]},
    {id:'clusterMaerchenWelt',title:'Märchen-Ecke',items:[{id:'ritterDrache',dx:0,room:98},{id:'einhorn',dx:80,room:62},{id:'nessie',dx:150,room:70},{id:'gnome',dx:199,room:32}]},
    {id:'clusterTouristen',title:'Sightseeing-Gruppe',items:[{id:'stadtfuehrung',dx:0,room:76},{id:'guide',dx:62,room:42},{id:'telefonzelleUk',dx:101,room:32},{id:'selfieHund',dx:136,room:50,left:true}]},
    // Jahreszeiten & Feiertage (4)
    {id:'clusterWintermarkt',title:'Weihnachtsmarkt',weather:['winter'],seasons:['christmas','winter'],items:[{id:'xmas',dx:0,room:58},{id:'mulled',dx:70,room:78},{id:'maronistand',dx:146,room:66},{id:'nikolaus',dx:202,room:40,left:true}]},
    {id:'clusterWinterSpass',title:'Winter-Gaudi',weather:['winter'],seasons:['winter','christmas'],items:[{id:'snowman',dx:0,room:34},{id:'schneemannLiege',dx:48,room:54},{id:'eisstock',dx:118,room:90},{id:'snowball',dx:187,room:46,left:true}]},
    {id:'clusterOsterFruehling',title:'Oster- & Frühlingsfest',weather:['sun','mixed'],seasons:['easter','spring'],items:[{id:'easterWell',dx:0,room:64},{id:'osterhase',dx:54,room:40},{id:'blumenfahrrad',dx:105,room:56},{id:'blumenGiesserWeg',dx:154,room:66,left:true}]},
    {id:'clusterHerbstWind',title:'Herbst- & Kürbisfest',weather:['sun','mixed'],seasons:['autumn'],items:[{id:'kuerbisWeg',dx:0,room:32},{id:'kuerbisLaterne',dx:32,room:32},{id:'herbstDrachen',dx:68,room:54},{id:'laubWind',dx:133,room:68}]}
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
