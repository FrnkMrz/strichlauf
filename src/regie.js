// The order of things: what follows what, before the run, on the way and after it, and which pieces of the landscape stand next to each other.
// Capital letters are places and events, small letters are what the figure itself does. Everything else about a motif stands in its own file in src/motive.
const REGIE=(()=>{
  const BEFORE={
    plan:['think','draw','heights','desk'],
    warm:['lunge','toes','thigh','yoga','bend','arms','jack','sideLunge','knees','legSwing','buttKicks','shoulderRoll','hipCircle','calfStretch','lungeTwist','windmillStretch','ankleCircle','neckStretch','catCow','downDog','skaterHops','airRope','shadowBox'],
    strong:['squat','pushup','burpee','plank','sidePlank','climbers','tuckJump'],
    start:['press','forgotStart','satellite']
  };
  const STREETS=['gables','towers','townhall','shops','crane','dome','towers','gables'];
  const RUN={
    // At first there is only running, with a jump at most.
    easy:[['puddle'],['WARNING','trip','limp'],['HILL'],['log'],['barrier']],
    faster:[['sprint','spent'],['drone'],['drone','stitch'],['chased','spent'],['watch','sprint'],['sprint','stitch']],
    // The watch is stopped at the red light. Sometimes nobody thinks of it when it turns green.
    light:[['LIGHT'],['RED','STOP','GREEN','RECORD'],['RED','STOP','GREEN','GAP','forgotStart','RECORD']],
    jump:[['LEAP'],['LEAP','RUN','log'],['puddle','log'],['bales'],['bales','RUN','log'],['barrier','RUN','log'],['WARNING','trip','limp','blister'],['rain','puddle','freeze'],['WARNING','trip','limp','lace']],
    place:[['LEMONADE','straw'],['SPAETI','drink'],['UNDERPASS'],['PANE'],['PANEROLL'],['CROSSING'],['BARRIER','STOP','TRAIN','GAP','forgotStart','RECORD'],['BRIDGE'],['BARRIER','STOP','TRAIN','RECORD'],['SIGNPOST','map'],['BAKERY','banana'],['CHURCH','watch'],['BRIDGE','bench'],['SNACK','sausage'],['PIZZA','slice'],['DONER','kebab'],['FLORIST','bouquet'],['GELATO','cone'],['GELATO','cone'],['CROWD'],['bales'],['WEDDING','photo'],['TUNNEL'],['TUNNEL']],
    snow:[['SKIER','SNOWMAN','XMAS','FAR'],['XMAS','FAR','SKIER','freeze'],['FAR','SNOWMAN','XMAS']],
    water:[['WATER','drink'],['WATER','cup'],['WATER','banana','drink']],
    photo:[['FLOWERS','photo'],['phone'],['phoneCall'],['phoneSearch'],['phoneDeep'],['FLOWERS','photo'],['music'],['withDog'],['withDog','wave'],['pram']],
    relief:[['urgent','behindTree'],['urgent','behindBush'],['urgent','TOILET']],
    // The second half of every kilometre.
    extra:[['LEAP'],['LEAP'],['LEAP'],['UNDERPASS'],['PANE'],['PANEROLL'],['log'],['barrier'],['HILL'],['FAR'],['drone'],['chased'],['LIGHT'],['phone'],['withDog'],['SIGNPOST','map'],['WARNING','trip','limp'],['bales'],['puddle'],['lace'],['wave']]
  };
  const AFTER={
    cool:['toes','thigh','bend','lunge','yoga','squat','sideLunge','pushup','shoulderRoll','hipCircle','calfStretch','lungeTwist','windmillStretch','ankleCircle','neckStretch','catCow','downDog'],
    finish:[['selfie'],['won'],['cheer'],['BAND','dance']],
    rest:[['SNACK','sausage'],['SPAETI','drink'],['GELATO','cone'],['PIZZA','slice'],['DONER','kebab'],['WATER','drink'],['massage'],['massage'],['flat'],['WATER','drink','talk'],['WATER','banana']],
    // Not everybody goes home at once.
    outside:[['deckchair'],['bench'],['WATER','drink','deckchair'],['SNACK','sausage','bench'],['deckchair','read']],
    home:['eat','bed','read','eat','bed']
  };
  // CITY is a whole row of streets, one close to the next.
  // The landscape changes from region to region, so that what stands next to each other belongs together.
  const REGIONS=[
    ['oak','cottage','village','mobile','barn','pasture','fields','apple','hedge','cloud'],['wood','mountains','mobile','pine','birches','cloud','cottage'],['rothenberg','pasture','pferdeweide','hopfenfeld','schnaittach','fields','glatzenstein','wood','cloud'],['hohenstein','schafweide','moritzberg','village','lauf','nuernberg','oak'],['almabtrieb','bergweide','berghuette','gebirge','pine'],['pferdeweide','schafweide','schweineweide','heuballenFarm','getreidefeld','sonnenblumenfeld','hopfenfeld'],['deich','flussfaehre','harbour','delfine'],['wildgehege','wolfSchafe','wolfsrudel','forest','wood'],['zooPark','zirkuszelt','freizeitpark','dreiFlaggen'],['autohaus','anhaengerverleih','baumarkt','supermarkt','lkwParkplatz'],['datencenter','klaerwerk','fitnesscenter','reihenhaus','stadtmauer'],['dachdecker','zimmermann','village','oak'],['basketballFeld','golfplatz','springreiten','fallschirmGruppe','stadium'],['skyBerlin','skyHamburg','skyKoeln','skyFrankfurt','skyMuenchen','skyDresden','skyUlm'],['skyWien','skySalzburg','skyInnsbruck','skyZuerich','skyBern','skyLuzern','skyGenf'],['skyParis','skyStrassburg','skyLondon','skyDublin','skyEdinburgh','skyAmsterdam','skyBruessel'],['skyRom','skyVenedig','skyFlorenz','skyPisa','skyBarcelona','skyMadrid','skyBilbao','skyLissabon'],['skyPrag','skyBudapest','skyKrakau','skyWarschau','skyBukarest','skyAthen','skyIstanbul'],['skyKopenhagen','skyMalmoe','skyStockholm','skyOslo','skyHelsinki','skyReykjavik','skyMoskau'],['skyNewYork','skyBoston','skyWashington','skyChicago','skyStLouis','skyToronto','skyMontreal'],['skySanFrancisco','skyLosAngeles','skySeattle','skyVancouver','skyLasVegas','skyDallas','skyAustin'],['skyMexikoStadt','skyHavanna','skyPanamaStadt','skyBogota','skyLima','skySantiago','skyBuenosAires','skySaoPaulo','skyRio'],['skyTokio','skyKyoto','skyOsaka','skySeoul','skyTaipeh','skyShanghai','skyPeking','skyChongqing','skyXian'],['skyHongkong','skyShenzhen','skyGuangzhou','skyMacau','skySingapur','skyKualaLumpur','skyBangkok','skyHanoi'],['skyDubai','skyMumbai','skyNeuDelhi','skyAgra','skyKairo','skyTunis','skyCasablanca','skyMarrakesch'],['skyKapstadt','skyJohannesburg','skyNairobi','skyAddisAbeba','skyLagos','skyDakar'],['skySydney','skyMelbourne','skyBrisbane','skyPerth','skyAuckland','skyHonolulu'],['forest','lumberjack','forest'],['chargers','tree'],['chargers','billboard'],['brewery','fields','hotel'],['sawmill','forest'],['greenhouse','fields','greenhouse'],['hotel','brewery'],['sawmill','oak'],['village','cemetery','oak'],['lowlands','billboard','vineyard','ruin','oak','lowlands'],['harbour','oilrig','beach'],['alps','pine','alps','cottage'],['factory','billboard','stadium','billboard','tree'],['willow','campsite','pond','poplars','shrubs','bush','broom'],
    ['windfarm','mobile','powerplant','pylon','solarfarm','fields','tree','cloud'],['tree','cottage','autumn','shrubs','village','oak'],['pasture','barn','tree','willow'],['railway','tree','barn'],['CITY']
  ],WARM=[['cottage','washday','apple'],['beach','volleyball','palms'],['delfine','freizeitpark','fallschirmGruppe','golfplatz'],['sonnenblumenfeld','hopfenfeld','springreiten','basketballFeld'],['skyMiami','palms','beach','skyHonolulu'],['skyRio','skySydney','skyKapstadt','palms'],['campsite','festival'],['bonfire','birches'],['beach','palms','oilrig'],['billboard','soccer','billboard','beach'],['palms','pool','cactus','palm'],['soccer','tennis','padel','pingpong','skatepark']],WINTER=[['hotel','alps'],['berghuette','gebirge','wolfsrudel','pine'],['rothenberg','pine','schnaittach','glatzenstein','wood'],['hohenstein','moritzberg','pine','lauf','nuernberg'],['skyInnsbruck','pine','skySalzburg','skyWien','skyZuerich'],['skyBerlin','skyMuenchen','skyPrag','skyStockholm','skyOslo','skyHelsinki','skyReykjavik','skyMoskau'],['skyNewYork','skyChicago','skyToronto','skyMontreal','skyVancouver','skyTokio'],['sawmill','pine','brewery'],['trickSki','pine','snowboard'],['skiJump','pine'],['biathlon','snowboard'],['skiJump','trickSki'],['forest','lumberjack'],['village','cemetery','pine'],['alps','pine','alps','lowlands'],['factory','billboard','stadium'],['pine','cottage','mountains','wood','cloud'],['village','birches','mobile','pine','barn','cloud'],['mountains','pine','wood'],['railway','pine','cottage'],['CITY']];
  return {BEFORE,RUN,AFTER,REGIONS,WARM,WINTER,STREETS};
})();
