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
  // Non-blocking hero micro-reactions while jogging past memorable scenes, people, or sky events.
  const REACT={
    // Ducking past projectiles & slapstick hazards
    golfFore:'duckRun',
    bumerang:'duckRun',
    bumerangHut:'duckRun',
    frisbeeThrow:'duckRun',
    dartPlayer:'duckRun',
    archer:'duckRun',
    snowball:'duckRun',
    comboHutBeule:'duckRun',
    comboBallonPlatzt:'duckRun',
    // Some road signs are taken seriously
    schildHexe:'duckRun',
    schildUfo:'lookUpRun',
    schildSaurier:'sprint',
    schildKrake:'sprint',
    schildKaenguru:'cheer',
    schildKuss:'waveRun',
    // Looking up at sky flyers & kites
    jet:'lookUpRun',
    aerobat:'lookUpRun',
    aerobatRoll:'lookUpRun',
    aerobatShow:'lookUpRun',
    doppeldecker:'lookUpRun',
    wasserflugzeug:'lookUpRun',
    zeppelin:'lookUpRun',
    fliegenderTeppich:'lookUpRun',
    paraglider:'lookUpRun',
    hangGlider:'lookUpRun',
    fallschirmspringer:'lookUpRun',
    modellflugzeug:'lookUpRun',
    glider:'lookUpRun',
    heli:'lookUpRun',
    starship:'lookUpRun',
    falcon:'lookUpRun',
    falconShip:'lookUpRun',
    ariane6:'lookUpRun',
    longMarch:'lookUpRun',
    electron:'lookUpRun',
    iss:'lookUpRun',
    drachenLenken:'lookUpRun',
    herbstDrachen:'lookUpRun',
    kite:'lookUpRun',
    // Sprinting away from wild chases
    cowboy:'sprint',
    trex:'sprint',
    imker:'sprint',
    // Kicking stray balls back in stride
    soccerJuggle:'kickBall',
    ballWay:'kickBall',
    // High-fiving cheering spectators & friendly roadside folks
    jubelFan:'highFive',
    clap:'highFive',
    thumbsUp:'highFive',
    zeitungWinker:'highFive',
    kid:'highFive',
    osterhase:'highFive',
    nikolaus:'highFive',
    karnevalClown:'highFive',
    wandergeselle:'highFive',
    pilger:'highFive',
    brezelBaecker:'highFive',
    kaffeeKellner:'highFive',
    // Waving on the run to memorable characters & animals
    alien:'waveRun',
    roboter:'waveRun',
    roboterNachmacher:'waveRun',
    taxiAbwinken:'waveRun',
    blitzerGag:'waveRun',
    elefantDusche:'waveRun',
    kaenguru:'waveRun',
    gondoliere:'waveRun',
    moench:'waveRun',
    tibetMoench:'waveRun',
    chimneySweep:'waveRun',
    dog:'waveRun',
    selfieHund:'waveRun',
    hundStreicheln:'waveRun',
    fotograf:'waveRun',
    moderator:'waveRun',
    guide:'waveRun',
    sumoRinger:'waveRun',
    // Cheering street performers, dancers, musicians & slapstick combos
    seeloeweKopfball:'cheer',
    torteFliegt:'cheer',
    kleineBuehne:'cheer',
    spielmannszug:'cheer',
    trachtentanz:'cheer',
    schuhplattler:'cheer',
    breakdance:'cheer',
    moonwalk:'cheer',
    flossDance:'cheer',
    tapDance:'cheer',
    twistDance:'cheer',
    trampolinSalto:'cheer',
    balletSpin:'cheer',
    jonglageKeulen:'cheer',
    ringJonglage:'cheer',
    juggler:'cheer',
    diabolo:'cheer',
    einMannBand:'cheer',
    mariachi:'cheer',
    dudelsack:'cheer',
    alphorn:'cheer',
    strassenGeiger:'cheer',
    accordion:'cheer',
    banjoSpieler:'cheer',
    fadoGitarre:'cheer',
    drehorgel:'cheer',
    zauberer:'cheer',
    seifenblasenRiese:'cheer',
    slackliner:'cheer',
    reckTurner:'cheer',
    pogoBounce:'cheer',
    unicycle:'cheer',
    stilts:'cheer',
    wheelie:'cheer',
    kegelStrike:'cheer',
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
  // Themed ensemble clusters combining existing stationary props and figures into mini-worlds. Every time two to six of them come, in another order, see take() and arrange().
  // room is the width a motif needs, measured from its middle to both sides. keep: true stays right behind the motif before it, for a thrower and the one who catches.
  // left: true looks to the left, at the others.
  const CLUSTERS=[
    // Baustelle & Technik (6)
    {id:'clusterGlasfaser',title:'Glasfaser-Baustelle',weather:['sun','mixed'],items:[{id:'trafficCone',room:32},{id:'fibre',room:156},{id:'kabelverzweiger',room:58},{id:'arbeitsbuehne',room:82},{id:'toolbox',room:32},{id:'fence',room:50},{id:'worker',room:50},{id:'kabelbruecke',room:38}]},
    {id:'clusterStrassenbau',title:'Straßenbau-Kolonne',weather:['sun','mixed'],items:[{id:'trafficCone',room:32},{id:'teermaschine',room:78},{id:'strassenwalze',room:64},{id:'worker',room:50,left:true},{id:'toolbox',room:32},{id:'fence',room:50},{id:'kabelbruecke',room:38},{id:'bucket',room:32}]},
    {id:'clusterKranKlavier',title:'Klavier am Kran',items:[{id:'trafficCone',room:32},{id:'kranKlavier',room:70},{id:'headScratch',room:34,left:true},{id:'fotograf',room:38,left:true},{id:'toolbox',room:32},{id:'fence',room:50},{id:'pointFar',room:54,left:true},{id:'watchLook',room:38,left:true}]},
    {id:'clusterVermessung',title:'Vermessungstrupp',weather:['sun','mixed'],items:[{id:'vermesser',room:104},{id:'reflektor',keep:true,room:42,left:true},{id:'trafficCone',room:32},{id:'toolbox',room:32},{id:'fence',room:50},{id:'kabelbruecke',room:38},{id:'headScratch',room:34,left:true},{id:'bucket',room:32}]},
    {id:'clusterSchweisswerk',title:'Werkstatt-Hof',items:[{id:'workshop',room:98},{id:'schweisser',room:94},{id:'gabelstapler',room:66},{id:'toolbox',room:32},{id:'trafficCone',room:32},{id:'mechanic',room:34},{id:'bucket',room:32},{id:'kartonStapel',room:32}]},
    {id:'clusterHolzplatz',title:'Holzplatz am Waldrand',weather:['sun','mixed'],items:[{id:'woodpile',room:86},{id:'holzspalter',room:58},{id:'digger',room:98},{id:'worker',room:50},{id:'toolbox',room:32},{id:'leafPile',room:34},{id:'farmer',room:42},{id:'backpack',room:32}]},
    // Street-Food, Genuss & Märkte (8)
    {id:'clusterFoodFestival',title:'Street-Food-Festival',seasons:['summer','spring'],items:[{id:'pizza',room:76},{id:'snack',room:76},{id:'doner',room:76},{id:'brezelstand',room:66},{id:'getraenkekiste',room:32},{id:'bin',room:32},{id:'kaffeeToGo',room:40,left:true},{id:'appleBite',room:36,left:true},{id:'thumbsUp',room:46,left:true}]},
    {id:'clusterFruehstueck',title:'Frühstücks-Ecke',items:[{id:'baeckereiBaguette',room:50},{id:'brezelBaecker',room:40},{id:'kaffeeToGo',room:40,left:true},{id:'benchPretzel',room:36},{id:'newspaper',room:44},{id:'coffeeBlow',room:38,left:true},{id:'appleBite',room:36,left:true},{id:'bin',room:32}]},
    {id:'clusterCafeTerrasse',title:'Straßencafé',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'kaffeeKellner',room:40},{id:'coffeeBlow',room:38,left:true},{id:'newspaper',room:44},{id:'flowerPot',room:32},{id:'kaffeeToGo',room:40,left:true},{id:'violin',room:52},{id:'benchPretzel',room:36},{id:'mundharmonika',room:40}]},
    {id:'clusterEisSommer',title:'Eis-Oase',weather:['sun'],seasons:['summer'],items:[{id:'eiswagen',room:74},{id:'sommerEisbecher',room:40},{id:'iceLick',room:34,left:true},{id:'sunBask',room:38},{id:'balloons',room:36},{id:'hoop',room:38},{id:'gartenschlauch',room:38},{id:'fountainJets',room:74}]},
    {id:'clusterSpaetiEcke',title:'Späti-Meile',items:[{id:'spaeti',room:78},{id:'getraenkekiste',room:32},{id:'handyladen',room:62},{id:'kaffeeToGo',room:40,left:true},{id:'bin',room:32},{id:'watchLook',room:38,left:true},{id:'postbox',room:32},{id:'cat',room:34},{id:'telefonzelle',room:32}]},
    {id:'clusterPicknickWiese',title:'Picknick im Grünen',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'picnicBasket',room:32},{id:'picnicSit',room:50},{id:'appleBite',room:36,left:true},{id:'dogTree',room:96},{id:'benchNap',room:44},{id:'cloudGazer',room:34},{id:'benchGuitar',room:42},{id:'ballWay',room:32}]},
    {id:'clusterBiergarten',title:'Biergarten-Gaudi',weather:['sun','mixed'],seasons:['summer','autumn'],items:[{id:'beer',room:36},{id:'oktoberfestMass',room:44},{id:'grill',room:36},{id:'accordion',room:38,left:true},{id:'benchPretzel',room:36},{id:'brezelstand',room:66},{id:'schuhplattler',room:38},{id:'drehorgel',room:64}]},
    {id:'clusterMaroniAbend',title:'Maroni- & Glühweinecke',weather:['winter'],seasons:['autumn','winter','christmas'],items:[{id:'maronistand',room:66},{id:'maroniRoester',room:62},{id:'mulled',room:78},{id:'lamp',room:62},{id:'accordion',room:38},{id:'benchPretzel',room:36},{id:'kaffeeToGo',room:40,left:true},{id:'getraenkekiste',room:32}]},
    // Feste, Kultur & Tradition (7)
    {id:'clusterDorffest',title:'Fränkisches Dorffest',weather:['sun','mixed'],seasons:['spring','summer','autumn'],items:[{id:'maibaum',room:32},{id:'trachtentanz',room:50},{id:'schuhplattler',room:38},{id:'spielmannszug',room:106},{id:'accordion',room:38},{id:'drehorgel',room:64},{id:'fingerhakler',room:70},{id:'brezelBaecker',room:40}]},
    {id:'clusterBuehneKonzert',title:'Open-Air-Konzert',weather:['sun','mixed'],seasons:['summer'],items:[{id:'kleineBuehne',room:94},{id:'airGuitar',room:48},{id:'jubelFan',room:50,left:true},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'getraenkekiste',room:32},{id:'fotograf',room:38,left:true},{id:'saxophone',room:52}]},
    {id:'clusterBlaskapelle',title:'Blasmusik & Polonaise',items:[{id:'trumpet',room:72},{id:'bigDrum',room:56},{id:'accordion',room:38},{id:'polonaise',room:86},{id:'saxophone',room:52},{id:'bell',room:46},{id:'dudelsack',room:38},{id:'clap',room:42,left:true}]},
    {id:'clusterWalzerPlatz',title:'Walzer am Marktbrunnen',weather:['sun','mixed'],items:[{id:'fountainMarket',room:64},{id:'walzerPaar',room:42},{id:'violin',room:52,left:true},{id:'flowerSmell',room:36},{id:'accordion',room:38},{id:'clap',room:42,left:true},{id:'balletSpin',room:34},{id:'balloons',room:36}]},
    {id:'clusterWeltmusik',title:'Weltmusik-Treff',weather:['sun','mixed'],items:[{id:'mariachi',room:46},{id:'fadoGitarre',room:42},{id:'banjoSpieler',room:46},{id:'tambourine',room:42,left:true},{id:'dudelsack',room:38},{id:'bongo',room:58},{id:'mundharmonika',room:40},{id:'clap',room:42,left:true}]},
    {id:'clusterAlpenklang',title:'Gipfel-Klang',items:[{id:'alphorn',room:86},{id:'dudelsack',room:38},{id:'drehorgel',room:64},{id:'fernglasWanderer',room:34,left:true},{id:'bell',room:46},{id:'cow',room:62},{id:'wanderPause',room:40},{id:'accordion',room:38},{id:'backpack',room:32}]},
    {id:'clusterChorkonzert',title:'Park-Serenade',weather:['sun','mixed'],items:[{id:'chorgruppe',room:86},{id:'dirigentVoegel',room:80},{id:'floetenspieler',room:60,left:true},{id:'benchBook',room:34},{id:'clap',room:42,left:true},{id:'cloudGazer',room:34},{id:'violin',room:52},{id:'flowerPot',room:32}]},
    // Zirkus, Straßenkunst & Comedy (8)
    {id:'clusterZirkusShow',title:'Straßenzirkus',weather:['sun','mixed'],items:[{id:'karnevalClown',room:50},{id:'jonglageKeulen',room:44},{id:'unicycle',room:52},{id:'stilts',room:34,left:true},{id:'balloons',room:36},{id:'zauberer',room:50},{id:'clap',room:42,left:true},{id:'ballonHund',room:42}]},
    {id:'clusterPantomimeEck',title:'Pantomimen-Gipfel',items:[{id:'pantomimeWand',room:54},{id:'pantomimeStatue',room:42},{id:'mimeBox',room:40},{id:'headScratch',room:34,left:true},{id:'clap',room:42,left:true},{id:'fotograf',room:38,left:true},{id:'thumbsUp',room:46,left:true},{id:'ballonHund',room:42}]},
    {id:'clusterSeifenblasen',title:'Seifenblasen-Traum',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'seifenblasenRiese',room:72},{id:'bubbles',room:106},{id:'ballonHund',room:42},{id:'balloons',room:36,left:true},{id:'hoop',room:38},{id:'pointFar',room:54,left:true},{id:'cat',room:34},{id:'clap',room:42,left:true}]},
    {id:'clusterZauberShow',title:'Magier & Hütchenspieler',items:[{id:'zauberer',room:50},{id:'shellGame',room:44},{id:'origamiFalter',room:36},{id:'zauberwuerfel',room:38,left:true},{id:'ballonHund',room:42},{id:'clap',room:42,left:true},{id:'headScratch',room:34,left:true},{id:'jonglageKeulen',room:44}]},
    {id:'clusterTanzBattle',title:'Streetdance-Battle',items:[{id:'breakdance',room:50},{id:'moonwalk',room:40},{id:'flossDance',room:42},{id:'tapDance',room:44,left:true},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'twistDance',room:44},{id:'airGuitar',room:48}]},
    {id:'clusterJonglierTreff',title:'Jonglier-Wiese',weather:['sun','mixed'],items:[{id:'ringJonglage',room:44},{id:'diabolo',room:48},{id:'jojoProfi',room:46},{id:'hulaDrei',room:42,left:true},{id:'jonglageKeulen',room:44},{id:'yoyo',room:42},{id:'clap',room:42,left:true},{id:'backpack',room:32}]},
    {id:'clusterKunstMeile',title:'Künstler-Allee',weather:['sun','mixed'],items:[{id:'strassenmaler',room:54},{id:'parkMaler',room:62},{id:'painter',room:82},{id:'benchSketch',room:38},{id:'fotograf',room:38,left:true},{id:'flowerPot',room:32},{id:'origamiFalter',room:36},{id:'pantomimeStatue',room:42}]},
    {id:'clusterTortenSlapstick',title:'Kellner-Chaos',items:[{id:'torteFliegt',room:54},{id:'pizzaTurm',room:42},{id:'fotograf',room:38,left:true},{id:'kaffeeKellner',room:40},{id:'headScratch',room:34,left:true},{id:'bin',room:32},{id:'baeckereiBaguette',room:50},{id:'watchLook',room:38,left:true}]},
    // Sport, Fitness & Park (8)
    {id:'clusterParkSport',title:'Park-Sporttag',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'parkYoga',room:54},{id:'taiChi',room:48},{id:'slackliner',room:70},{id:'bballDribble',room:44,left:true},{id:'seilspringer',room:42},{id:'hoop',room:38},{id:'handstandHold',room:38},{id:'backpack',room:32}]},
    {id:'clusterTrampolinSpass',title:'Sprung-Arena',weather:['sun','mixed'],items:[{id:'miniTrampolin',room:34},{id:'trampolinSalto',room:44},{id:'pogoBounce',room:34},{id:'seilspringer',room:42,left:true},{id:'clap',room:42,left:true},{id:'handstandHold',room:38},{id:'hoop',room:38},{id:'thumbsUp',room:46,left:true}]},
    {id:'clusterAkrobatik',title:'Akrobatik-Wiese',weather:['sun','mixed'],items:[{id:'handstandHold',room:38},{id:'kopfstand',room:46},{id:'spagat',room:58},{id:'brueckeTurnen',room:46},{id:'clap',room:42,left:true},{id:'jonglageKeulen',room:44},{id:'balletSpin',room:34},{id:'thumbsUp',room:46,left:true}]},
    {id:'clusterMinigolfClub',title:'Golf- & Minigolf-Ecke',weather:['sun','mixed'],items:[{id:'minigolf',room:82},{id:'drivingRange',room:82},{id:'golfer',room:42},{id:'golfFore',room:94},{id:'ballWay',room:32},{id:'thumbsUp',room:46,left:true},{id:'headScratch',room:34,left:true},{id:'backpack',room:32},{id:'clap',room:42,left:true}]},
    {id:'clusterFreizeitSpiele',title:'Spiele-Treff im Park',weather:['sun','mixed'],items:[{id:'chess',room:32},{id:'schachSpieler',room:54},{id:'bouleSpieler',room:70},{id:'dartPlayer',room:94,left:true},{id:'benchCrossword',room:38},{id:'zauberwuerfel',room:38},{id:'jojoProfi',room:46},{id:'thumbsUp',room:46,left:true}]},
    {id:'clusterWurfSpiele',title:'Wurf- & Rückschlag-Wiese',weather:['sun','mixed'],seasons:['summer'],items:[{id:'frisbeeThrow',room:50},{id:'frisbeeFanger',keep:true,room:50,left:true},{id:'bumerang',room:50},{id:'badminton',room:52,left:true},{id:'ttSchmetter',room:58},{id:'backpack',room:32},{id:'clap',room:42,left:true},{id:'soccerJuggle',room:38}]},
    {id:'clusterKinderFest',title:'Kinderfest-Spiele',weather:['sun','mixed'],day:true,items:[{id:'huepfkaestchen',room:38},{id:'eierlaufen',room:48},{id:'sackhuepfen',room:34},{id:'tugOfWar',room:98},{id:'balloons',room:36},{id:'ballonHund',room:42},{id:'karnevalClown',room:50},{id:'clap',room:42,left:true}]},
    {id:'clusterCalisthenics',title:'Outdoor-Gym',items:[{id:'reckTurner',room:62},{id:'klimmzuege',room:38},{id:'bouldern',room:46},{id:'lifter',room:54,left:true},{id:'seilspringer',room:42},{id:'handstandHold',room:38},{id:'thumbsUp',room:46,left:true},{id:'backpack',room:32},{id:'yawnStretch',room:44}]},
    // Landleben, Bauernhof & Tiere (6)
    {id:'clusterReiterhof',title:'Reiterhof & Turnier',weather:['sun','mixed'],items:[{id:'pferdNah',room:60},{id:'reiterLeine',room:78},{id:'springreiter',room:66},{id:'cowboy',room:60},{id:'farmer',room:42},{id:'fence',room:50},{id:'clap',room:42,left:true},{id:'bucket',room:32},{id:'fotograf',room:38,left:true}]},
    {id:'clusterBauernhof',title:'Bauernhof-Idylle',weather:['sun','mixed'],items:[{id:'cow',room:62},{id:'sheep',room:46},{id:'tractorPulling',room:114},{id:'farmer',room:42,left:true},{id:'scarecrow',room:46},{id:'cat',room:34},{id:'bucket',room:32},{id:'grandpa',room:36,left:true}]},
    {id:'clusterImkerei',title:'Bienen- & Honigstation',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'bienenwagen',room:78},{id:'beehive',room:46},{id:'bees',room:38},{id:'imker',room:62,left:true},{id:'flowerSmell',room:36},{id:'flowerPot',room:32},{id:'butterflies',room:48},{id:'bucket',room:32}]},
    {id:'clusterWaldTiere',title:'Natur-Beobachtung',items:[{id:'deer',room:104},{id:'waschbaer',room:54},{id:'biberDamm',room:60},{id:'storchNah',room:48},{id:'owl',room:40},{id:'vogelBeobachter',room:34},{id:'fernglasWanderer',room:34},{id:'findling',room:34},{id:'fotograf',room:38,left:true}]},
    {id:'clusterVogelPark',title:'Vogel-Paradies',items:[{id:'vogelBeobachter',room:34},{id:'taubenFuetterer',room:72},{id:'duckFeed',room:74},{id:'owl',room:40},{id:'storchNah',room:48},{id:'rubberDuck',room:32},{id:'fernglasWanderer',room:34},{id:'fotograf',room:38,left:true}]},
    {id:'clusterExotenEck',title:'Zoo-Promenade',weather:['sun','mixed'],items:[{id:'giraffeZaun',room:54},{id:'elefantDusche',room:94},{id:'koalaBaum',room:44},{id:'faultierAst',room:50},{id:'fotograf',room:38,left:true},{id:'balloons',room:36},{id:'pointFar',room:54,left:true},{id:'iceLick',room:34,left:true},{id:'seeloeweBall',room:38}]},
    // Wasser, Hafen & Küste (4)
    {id:'clusterHafenMeile',title:'Hafen-Promenade',items:[{id:'lighthouse',room:50},{id:'fischkutter',room:106},{id:'ruderSkiff',room:94},{id:'angler',room:94,left:true},{id:'rubberDuck',room:32},{id:'fernglasWanderer',room:34},{id:'bucket',room:32},{id:'cat',room:34},{id:'fotograf',room:38,left:true},{id:'pointFar',room:54,left:true}]},
    {id:'clusterSeeAbenteuer',title:'See-Gaudi',weather:['sun','mixed'],seasons:['summer'],items:[{id:'swanBoat',room:78},{id:'supHund',room:74},{id:'ubootPeriskop',room:66},{id:'rubberDuck',room:32},{id:'fernglasWanderer',room:34},{id:'fotograf',room:38,left:true},{id:'pointFar',room:54,left:true},{id:'cat',room:34}]},
    {id:'clusterStrandShow',title:'Küsten-Show',weather:['sun','mixed'],seasons:['summer'],items:[{id:'seeloeweBall',room:38},{id:'seeloeweKopfball',room:94},{id:'walFontaene',room:66},{id:'castle',room:62},{id:'bucket',room:32},{id:'sunBask',room:38},{id:'iceLick',room:34,left:true},{id:'ballWay',room:32},{id:'fotograf',room:38,left:true}]},
    {id:'clusterMuehlenBach',title:'Mühlenbach',weather:['sun','mixed'],items:[{id:'wasserrad',room:94},{id:'fountainTrough',room:66},{id:'fountainWell',room:50},{id:'gardener',room:82,left:true},{id:'rubberDuck',room:32},{id:'flowerPot',room:32},{id:'bucket',room:32},{id:'cat',room:34}]},
    // Stadt, Kurioses & Sci-Fi/Fantasy (5)
    {id:'clusterStadtTrubel',title:'Stadt-Verkehrs-Gag',items:[{id:'taxistand',room:106},{id:'taxiAbwinken',room:98},{id:'blitzerGag',room:72},{id:'ordnungsamt',room:40,left:true},{id:'trafficCone',room:32},{id:'telefonzelle',room:32},{id:'hydrant',room:32},{id:'watchLook',room:38,left:true},{id:'postbox',room:32}]},
    {id:'clusterUmzugChaos',title:'Großer Umzugstag',items:[{id:'umzugSofa',room:84},{id:'kartonStapel',room:32},{id:'rollkoffer',room:32},{id:'suitcase',room:32},{id:'headScratch',room:34,left:true},{id:'watchLook',room:38,left:true},{id:'lamp',room:62},{id:'toolbox',room:32},{id:'cat',room:34}]},
    {id:'clusterSciFiTreff',title:'Besuch aus dem All',items:[{id:'alien',room:32},{id:'roboter',room:34},{id:'roboterNachmacher',room:68},{id:'astronom',room:62},{id:'headScratch',room:34,left:true},{id:'fotograf',room:38,left:true},{id:'pointFar',room:54,left:true},{id:'moonwalk',room:40}]},
    {id:'clusterMaerchenWelt',title:'Märchen-Ecke',items:[{id:'ritterDrache',room:98},{id:'einhorn',room:62},{id:'nessie',room:70},{id:'gnome',room:32},{id:'owl',room:40},{id:'zauberer',room:50},{id:'cat',room:34},{id:'findling',room:34},{id:'snowman',room:34}]},
    {id:'clusterTouristen',title:'Sightseeing-Gruppe',items:[{id:'stadtfuehrung',room:76},{id:'guide',room:42},{id:'telefonzelleUk',room:32},{id:'selfieHund',room:50,left:true},{id:'fotograf',room:38,left:true},{id:'mapFold',room:48},{id:'rollkoffer',room:32},{id:'pantomimeStatue',room:42},{id:'backpack',room:32}]},
    // Jahreszeiten & Feiertage (4)
    {id:'clusterWintermarkt',title:'Weihnachtsmarkt',weather:['winter'],seasons:['christmas','winter'],items:[{id:'xmas',room:58},{id:'mulled',room:78},{id:'maronistand',room:66},{id:'nikolaus',room:40,left:true},{id:'lamp',room:62},{id:'accordion',room:38},{id:'kaffeeToGo',room:40,left:true},{id:'snowman',room:34}]},
    {id:'clusterWinterSpass',title:'Winter-Gaudi',weather:['winter'],seasons:['winter','christmas'],items:[{id:'snowman',room:34},{id:'eisstock',room:90},{id:'snowball',room:46,left:true},{id:'sled',room:68},{id:'igloo',room:62},{id:'schneeflockenFanger',room:52},{id:'thumbsUp',room:46,left:true},{id:'headScratch',room:34,left:true},{id:'kaffeeToGo',room:40,left:true}]},
    {id:'clusterOsterFruehling',title:'Oster- & Frühlingsfest',weather:['sun','mixed'],seasons:['easter','spring'],items:[{id:'easterWell',room:64},{id:'osterhase',room:40},{id:'blumenfahrrad',room:56},{id:'blumenGiesserWeg',room:66,left:true},{id:'flowerPot',room:32},{id:'flowerSmell',room:36},{id:'sheep',room:46},{id:'balloons',room:36}]},
    {id:'clusterHerbstWind',title:'Herbst- & Kürbisfest',weather:['sun','mixed'],seasons:['autumn'],items:[{id:'kuerbisWeg',room:32},{id:'kuerbisLaterne',room:32},{id:'herbstDrachen',room:54},{id:'laubWind',room:68},{id:'pumpkin',room:32},{id:'leafPile',room:34},{id:'scarecrow',room:46},{id:'chestnut',room:62}]},
    // Musik, Tanz & Bühne (8)
    {id:'clusterJazzEcke',title:'Jazz-Trio am Eck',items:[{id:'saxophone',room:52},{id:'bass',room:52},{id:'bongo',room:58},{id:'clap',room:42,left:true},{id:'trumpet',room:72},{id:'tambourine',room:42},{id:'thumbsUp',room:46,left:true},{id:'tapDance',room:44}]},
    {id:'clusterStrassenGeige',title:'Straßenmusik-Runde',items:[{id:'strassenGeiger',room:46},{id:'accordion',room:38},{id:'mundharmonika',room:40},{id:'benchBook',room:34},{id:'clap',room:42,left:true},{id:'fadoGitarre',room:42},{id:'thumbsUp',room:46,left:true},{id:'cat',room:34}]},
    {id:'clusterBallettPark',title:'Tanz am Springbrunnen',weather:['sun','mixed'],items:[{id:'balletSpin',room:34},{id:'fountainJets',room:74},{id:'twistDance',room:44},{id:'violin',room:52,left:true},{id:'clap',room:42,left:true},{id:'walzerPaar',room:42},{id:'flowerSmell',room:36},{id:'fotograf',room:38,left:true}]},
    {id:'clusterEinMannShow',title:'Ein-Mann-Orchester',items:[{id:'einMannBand',room:42},{id:'drummer',room:48},{id:'tambourine',room:42},{id:'jubelFan',room:50,left:true},{id:'clap',room:42,left:true},{id:'mundharmonika',room:40},{id:'thumbsUp',room:46,left:true},{id:'bell',room:46}]},
    {id:'clusterCapoeiraKreis',title:'Capoeira-Kreis',weather:['sun','mixed'],items:[{id:'capoeiraDuo',room:66},{id:'bongo',room:58},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'tambourine',room:42},{id:'backpack',room:32},{id:'fotograf',room:38,left:true},{id:'handstandHold',room:38}]},
    {id:'clusterGitarrenBank',title:'Parkbank-Gitarre',weather:['sun','mixed'],items:[{id:'benchGuitar',room:42},{id:'banjoSpieler',room:46},{id:'cloudGazer',room:34},{id:'dogTree',room:96},{id:'benchNap',room:44},{id:'mundharmonika',room:40},{id:'clap',room:42,left:true},{id:'backpack',room:32}]},
    {id:'clusterTrommelWirbel',title:'Trommel-Parade',items:[{id:'drummer',room:48},{id:'bigDrum',room:56},{id:'bell',room:46},{id:'polonaise',room:86},{id:'bongo',room:58},{id:'tambourine',room:42},{id:'clap',room:42,left:true},{id:'jubelFan',room:50,left:true},{id:'getraenkekiste',room:32}]},
    {id:'clusterKonzertPause',title:'Backstage-Pause',weather:['sun','mixed'],items:[{id:'kleineBuehne',room:94},{id:'coffeeBlow',room:38},{id:'benchNap',room:44},{id:'backpack',room:32},{id:'getraenkekiste',room:32},{id:'yawnStretch',room:44},{id:'bass',room:52},{id:'drummer',room:48}]},
    // Sport, Bewegung & Outdoor (8)
    {id:'clusterSkaterEck',title:'Skater-Treff',weather:['sun','mixed'],items:[{id:'skateboardPark',room:32},{id:'skateboard',room:50},{id:'scooter',room:44},{id:'thumbsUp',room:46,left:true},{id:'backpack',room:32},{id:'clap',room:42,left:true},{id:'holzrampe',room:34},{id:'trafficCone',room:32}]},
    {id:'clusterFechtDuell',title:'Turnier-Wiese',weather:['sun','mixed'],items:[{id:'fencer',room:78},{id:'archer',room:86},{id:'judge',room:38,left:true},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'jubelFan',room:50,left:true},{id:'backpack',room:32},{id:'fotograf',room:38,left:true}]},
    {id:'clusterBungeeSprung',title:'Bungee-Spektakel',weather:['sun','mixed'],items:[{id:'bungee',room:50},{id:'fotograf',room:38,left:true},{id:'headScratch',room:34},{id:'pointFar',room:54,left:true},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'jubelFan',room:50,left:true}]},
    {id:'clusterBullRodeo',title:'Rodeo-Arena',weather:['sun','mixed'],items:[{id:'fence',room:50},{id:'bullrider',room:70},{id:'cowboy',room:60},{id:'jubelFan',room:50,left:true},{id:'clap',room:42,left:true},{id:'banjoSpieler',room:46},{id:'thumbsUp',room:46,left:true},{id:'cow',room:62},{id:'bucket',room:32}]},
    {id:'clusterBallWiese',title:'Ball-Akrobatik',weather:['sun','mixed'],items:[{id:'soccerJuggle',room:38},{id:'bballDribble',room:44},{id:'ballWay',room:32},{id:'kegelStrike',room:78},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'backpack',room:32},{id:'jubelFan',room:50,left:true}]},
    {id:'clusterWanderRast',title:'Wander-Rastplatz',items:[{id:'wanderPause',room:40},{id:'mapFold',room:48},{id:'backpackDig',room:40},{id:'fernglasWanderer',room:34,left:true},{id:'backpack',room:32},{id:'findling',room:34},{id:'pointFar',room:54,left:true},{id:'appleBite',room:36,left:true}]},
    {id:'clusterKaeserollen',title:'Dorfwettkampf',weather:['sun','mixed'],items:[{id:'kaeseroller',room:58},{id:'tugOfWar',room:98},{id:'eierlaufen',room:48},{id:'clap',room:42,left:true},{id:'jubelFan',room:50,left:true},{id:'sackhuepfen',room:34},{id:'thumbsUp',room:46,left:true},{id:'bell',room:46}]},
    {id:'clusterSchaukelPark',title:'Spielplatz-Nachmittag',weather:['sun','mixed'],day:true,items:[{id:'swing',room:60},{id:'slide',room:70},{id:'balloons',room:36},{id:'grandma',room:34,left:true},{id:'grandpa',room:36,left:true},{id:'hoop',room:38},{id:'ballWay',room:32},{id:'sackhuepfen',room:34}]},
    // Alltag, Stadt & Nachbarschaft (8)
    {id:'clusterBankPause',title:'Gemütliche Parkbank-Reihe',weather:['sun','mixed'],items:[{id:'benchBook',room:34},{id:'benchCrossword',room:38},{id:'benchKnit',room:36},{id:'benchNap',room:44},{id:'benchSketch',room:38},{id:'benchPretzel',room:36},{id:'benchGuitar',room:42},{id:'cat',room:34},{id:'bin',room:32}]},
    {id:'clusterFensterPutz',title:'Hausputz-Brigade',items:[{id:'fensterputzer',room:76},{id:'chimneySweep',room:40},{id:'bucket',room:32},{id:'trafficCone',room:32},{id:'hydrant',room:32},{id:'yawnStretch',room:44},{id:'toolbox',room:32},{id:'headScratch',room:34,left:true}]},
    {id:'clusterBuecherEcke',title:'Offener Bücherschrank',items:[{id:'buecherregal',room:38},{id:'benchBook',room:34},{id:'newspaper',room:44},{id:'kaffeeToGo',room:40,left:true},{id:'benchCrossword',room:38},{id:'benchKnit',room:36},{id:'coffeeBlow',room:38,left:true}]},
    {id:'clusterGartenTag',title:'Garten-Bewässerung',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'gardener',room:82},{id:'gartenschlauch',room:38},{id:'rasensprenger',room:66},{id:'flowerPot',room:32},{id:'gnome',room:32},{id:'bucket',room:32},{id:'flowerSmell',room:36},{id:'scarecrow',room:46}]},
    {id:'clusterHeckenKunst',title:'Hecken-Kunstwerk',weather:['sun','mixed'],items:[{id:'heckeGiraffe',room:58},{id:'gardener',room:82},{id:'fotograf',room:38,left:true},{id:'blumenfahrrad',room:56},{id:'gnome',room:32},{id:'bucket',room:32},{id:'flowerPot',room:32},{id:'pointFar',room:54,left:true}]},
    {id:'clusterTelefonKult',title:'Nostalgie-Ecke',items:[{id:'telefonzelle',room:32},{id:'telefonzelleUk',room:32},{id:'postbox',room:32},{id:'zeitungWinker',room:50,left:true},{id:'watchLook',room:38,left:true},{id:'hydrant',room:32},{id:'lamp',room:62},{id:'bin',room:32}]},
    {id:'clusterSchaufenster',title:'Einkaufsbummel',items:[{id:'handyladen',room:62},{id:'schaufensterGucker',room:58},{id:'watchLook',room:38},{id:'kaffeeToGo',room:40,left:true},{id:'postbox',room:32},{id:'suitcase',room:32},{id:'buecherregal',room:38},{id:'yawnStretch',room:44}]},
    {id:'clusterHundeWiese',title:'Hundewiese',weather:['sun','mixed'],items:[{id:'hundStreicheln',room:58},{id:'selfieHund',room:50},{id:'dogTree',room:96},{id:'ballWay',room:32},{id:'cat',room:34},{id:'hydrant',room:32},{id:'thumbsUp',room:46,left:true},{id:'benchNap',room:44}]},
    // Natur, Tiere & Wetter-Spaß (8)
    {id:'clusterPinguinParty',title:'Pinguin-Paradies',weather:['winter'],seasons:['winter','christmas'],items:[{id:'penguins',room:76},{id:'pinguinRutsche',room:62},{id:'igloo',room:62},{id:'curling',room:94},{id:'snowman',room:34},{id:'schneeflockenFanger',room:52},{id:'fotograf',room:38,left:true},{id:'thumbsUp',room:46,left:true},{id:'headScratch',room:34,left:true},{id:'bucket',room:32}]},
    {id:'clusterSchneeEngel',title:'Schneetag',weather:['winter'],seasons:['winter','christmas'],items:[{id:'schneeflockenFanger',room:52},{id:'snowman',room:34},{id:'sled',room:68},{id:'snowball',room:46,left:true},{id:'igloo',room:62},{id:'fotograf',room:38,left:true},{id:'headScratch',room:34,left:true},{id:'thumbsUp',room:46,left:true}]},
    {id:'clusterMaulwurfGarten',title:'Maulwurf-Alarm',weather:['sun','mixed'],items:[{id:'maulwurfshuegel',room:38},{id:'mole',room:38},{id:'gardener',room:82,left:true},{id:'headScratch',room:34,left:true},{id:'gnome',room:32},{id:'flowerPot',room:32},{id:'bucket',room:32},{id:'scarecrow',room:46}]},
    {id:'clusterSchmetterling',title:'Blumenwiese',weather:['sun','mixed'],seasons:['spring','summer'],items:[{id:'butterflies',room:48},{id:'flowerSmell',room:36},{id:'blumenGiesserWeg',room:66},{id:'picnicBasket',room:32},{id:'bees',room:38},{id:'flowerPot',room:32},{id:'benchSketch',room:38},{id:'cloudGazer',room:34}]},
    {id:'clusterEntenTeich',title:'Ententeich',weather:['sun','mixed'],items:[{id:'fountain',room:60},{id:'duckFeed',room:74},{id:'rubberDuck',room:32},{id:'grandpa',room:36,left:true},{id:'grandma',room:34,left:true},{id:'benchPretzel',room:36},{id:'appleBite',room:36,left:true},{id:'storchNah',room:48}]},
    {id:'clusterVogelscheuche',title:'Herbst-Acker',weather:['sun','mixed'],seasons:['autumn'],items:[{id:'scarecrow',room:46},{id:'pumpkin',room:32},{id:'chestnut',room:62},{id:'leafPile',room:34},{id:'kuerbisWeg',room:32},{id:'farmer',room:42},{id:'cat',room:34},{id:'owl',room:40},{id:'bucket',room:32}]},
    {id:'clusterLaubSchlacht',title:'Laubbläser vs. Wind',weather:['sun','mixed'],seasons:['autumn'],items:[{id:'laubblaeser',room:74},{id:'leafPile',room:34},{id:'laubWind',room:68},{id:'headScratch',room:34,left:true},{id:'bucket',room:32},{id:'bin',room:32},{id:'watchLook',room:38,left:true},{id:'cat',room:34}]},
    {id:'clusterRegenSpass',title:'Pfützen-Spaß',weather:['rain'],items:[{id:'puddleJump',room:42},{id:'umbrellaFlip',room:34},{id:'duckFeed',room:74},{id:'hydrant',room:32},{id:'rubberDuck',room:32},{id:'cat',room:34},{id:'gnome',room:32},{id:'headScratch',room:34,left:true}]},
    // Kurioses, Humor & Fantasie (6)
    {id:'clusterBumerangGag',title:'Bumerang-Panne',weather:['sun','mixed'],items:[{id:'bumerang',room:50},{id:'bumerangHut',room:54},{id:'headScratch',room:34,left:true},{id:'fotograf',room:38,left:true},{id:'pointFar',room:54,left:true},{id:'thumbsUp',room:46,left:true},{id:'clap',room:42,left:true},{id:'cat',room:34}]},
    {id:'clusterKonfettiParty',title:'Konfetti-Empfang',items:[{id:'konfettiTor',room:70},{id:'ballonSchwebt',room:34},{id:'balloons',room:36},{id:'jubelFan',room:50,left:true},{id:'clap',room:42,left:true},{id:'thumbsUp',room:46,left:true},{id:'trumpet',room:72},{id:'fotograf',room:38,left:true}]},
    {id:'clusterProzession',title:'Feierlicher Umzug',items:[{id:'prozession',room:78},{id:'chorgruppe',room:86},{id:'bell',room:46},{id:'flowerPot',room:32},{id:'violin',room:52},{id:'grandma',room:34,left:true},{id:'grandpa',room:36,left:true},{id:'lamp',room:62},{id:'listen',room:34,left:true}]},
    {id:'clusterWalkerTreff',title:'Nordic-Walking-Treff',items:[{id:'walkerGruppe',room:94},{id:'schuhBindenWeg',room:40},{id:'watchLook',room:38},{id:'yawnStretch',room:44},{id:'backpack',room:32},{id:'wanderPause',room:40},{id:'thumbsUp',room:46,left:true},{id:'appleBite',room:36,left:true}]},
    {id:'clusterMauerPause',title:'Chillen auf der Mauer',weather:['sun','mixed'],items:[{id:'wallDangle',room:38},{id:'cloudGazer',room:34},{id:'appleBite',room:36},{id:'cat',room:34},{id:'benchNap',room:44},{id:'backpack',room:32},{id:'mundharmonika',room:40},{id:'balancieren',room:54}]},
    {id:'clusterLaternenAbend',title:'Laternen-Abend',seasons:['autumn'],items:[{id:'laternenzug',room:58},{id:'kuerbisLaterne',room:32},{id:'owl',room:40},{id:'lamp',room:62},{id:'kuerbisWeg',room:32},{id:'cat',room:34},{id:'grandma',room:34,left:true},{id:'grandpa',room:36,left:true},{id:'trumpet',room:72}]},
    // Essen, Technik & Reise (6)
    {id:'clusterZeltPlatz',title:'Camping-Abend',weather:['sun','mixed'],seasons:['summer'],items:[{id:'tent',room:88},{id:'grill',room:36},{id:'backpack',room:32},{id:'benchGuitar',room:42},{id:'fernglasWanderer',room:34},{id:'getraenkekiste',room:32},{id:'mundharmonika',room:40},{id:'cat',room:34}]},
    {id:'clusterTankeBox',title:'Boxenstopp',items:[{id:'gasstation',room:138},{id:'workshop',room:98},{id:'toolbox',room:32},{id:'trafficCone',room:32},{id:'mechanic',room:34},{id:'bucket',room:32},{id:'hydrant',room:32},{id:'watchLook',room:38,left:true},{id:'kaffeeToGo',room:40,left:true}]},
    {id:'clusterRecyclingHof',title:'Wertstoffhof',items:[{id:'recycling',room:148},{id:'bin',room:32},{id:'kartonStapel',room:32},{id:'gabelstapler',room:66},{id:'bucket',room:32},{id:'suitcase',room:32},{id:'trafficCone',room:32},{id:'worker',room:50}]},
    {id:'clusterKuehlPause',title:'Abkühlung im Sommer',weather:['sun'],seasons:['summer'],items:[{id:'fountainTrough',room:66},{id:'elefantWasser',room:82},{id:'iceLick',room:34},{id:'sunBask',room:38},{id:'rubberDuck',room:32},{id:'gartenschlauch',room:38},{id:'hoop',room:38},{id:'bucket',room:32}]},
    {id:'clusterSchornstein',title:'Glücksbringer & Feuerwehr',items:[{id:'chimneySweep',room:40},{id:'firehouse',room:120},{id:'hydrant',room:32},{id:'thumbsUp',room:46,left:true},{id:'cat',room:34},{id:'bucket',room:32},{id:'toolbox',room:32},{id:'trafficCone',room:32}]},
    {id:'clusterSilvesterNacht',title:'Silvester-Countdown',seasons:['newyear'],items:[{id:'silvesterRakete',room:34},{id:'konfettiTor',room:70},{id:'jubelFan',room:50,left:true},{id:'clap',room:42,left:true},{id:'trumpet',room:72},{id:'fotograf',room:38,left:true},{id:'thumbsUp',room:46,left:true},{id:'ballonSchwebt',room:34}]}
  ];
  // Recurring sidekicks that pop up twice in the same run (~3-4 km apart) as a friendly running gag.
  const RUNNING_GAGS=[
    {id:'juggler',title:'Der Jongleur'},
    {id:'airGuitar',title:'Der Luftgitarrist'},
    {id:'balloons',title:'Der Ballon-Fan'},
    {id:'dogTree',title:'Der neugierige Hund'},
    {id:'blitzerGag',title:'Der Blitzer'},
    {id:'eiswagen',title:'Der Eiswagen',weather:['sun','mixed']},
    {id:'blumenfahrrad',title:'Das Blumenfahrrad',weather:['sun','mixed']},
    {id:'cat',title:'Die neugierige Katze'}
  ];
  const runningGag=(weather,rnd)=>{
    const list=RUNNING_GAGS.filter(g=>!g.weather||g.weather.includes(weather));
    return list.length?list[Math.floor(rnd()*list.length)]:null;
  };
  // What only looks on or lies about. It never makes a cluster on its own, somebody or something has to be there to look at.
  const ASIDE=new Set(['trafficCone','toolbox','bucket','bin','hydrant','lamp','fence','kabelbruecke','backpack','suitcase','rollkoffer','kartonStapel','getraenkekiste','flowerPot','findling','clap','thumbsUp','jubelFan','headScratch','fotograf','watchLook','pointFar','yawnStretch','kaffeeToGo','appleBite','listen','grandma','grandpa','cat','rubberDuck','gnome','fernglasWanderer']);
  // No cluster gets wider than this, however many there are in it.
  const WIDEST=320,FEWEST=2,MOST=6;
  const shuffle=(list,rnd)=>{for(let i=list.length;i-->1;){const j=Math.floor(rnd()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
  const together=items=>{const groups=[];for(const it of items)it.keep&&groups.length?groups.at(-1).push(it):groups.push([it]);return groups};
  // The first choice of exactly so many motifs that is not too wide, or nothing. Whoever belongs together comes together or not at all.
  const choice=(groups,count,left=WIDEST+8,main=false,at=0)=>{
    if(!count)return main?[]:null;
    for(let i=at;i<groups.length;i++){
      const g=groups[i],room=g.reduce((sum,it)=>sum+it.room+8,0);
      if(g.length>count||room>left)continue;
      const rest=choice(groups,count-g.length,left-room,main||g.some(it=>!ASIDE.has(it.id)),i+1);
      if(rest)return [g,...rest];
    }
    return null;
  };
  const howMany=rnd=>FEWEST+Math.floor(rnd()*(MOST-FEWEST+1));
  // So many motifs of a cluster, others every time. If there are not enough, as many as there are.
  const take=(items,count,rnd)=>{
    const groups=shuffle(together(items),rnd);
    for(let n=count;n>=FEWEST;n--){const found=choice(groups,n);if(found)return found.flat()}
    return [];
  };
  // Shuffles the motifs and gives each its place, so that nothing overlaps in any order. Whoever looks to the left turns round in the first place, where nobody stands on the left.
  const arrange=(items,rnd)=>{
    let at=0;
    return shuffle(together(items),rnd).flat().map((it,i,all)=>{
      if(i)at+=(all[i-1].room+it.room)/2+8;
      return {...it,dx:at,left:!!it.left&&i>0};
    });
  };
  // First how many, then a cluster that has as many to show: that way two are as frequent as six.
  const cluster=(weather,night,season,canUse,rnd)=>{
    const open=[];
    for(const c of CLUSTERS){
      if(c.weather&&!c.weather.includes(weather)||c.day&&night||!canUse(c.id))continue;
      const groups=together(c.items).filter(g=>g.every(it=>canUse(it.id)));
      open.push({c,groups,times:c.seasons?.includes(season)?3:1});
    }
    for(let n=howMany(rnd);n>=FEWEST;n--){
      const pool=open.filter(({groups})=>choice(groups,n)).flatMap(it=>Array(it.times).fill(it));
      if(!pool.length)continue;
      const {c,groups}=pool[Math.floor(rnd()*pool.length)];
      return {...c,active:take(groups.flat(),n,rnd)};
    }
    return null;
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
  return {THROW,THEMES,REACT,CLUSTERS,WIDEST,RUNNING_GAGS,seasonOf,cluster,runningGag,howMany,take,arrange,react,pick,regional,all};
})();
