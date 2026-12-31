# Geschichten, Slapstick-Kettenreaktionen & Kombinationsregeln

Dieses Dokument plant die nächste Ausbaustufe von **strichlauf**: Aus rund **1.000 Einzelmotiven** entstehen durch feste, witzige **Kombinationsregeln** und **Slapstick-Kettenreaktionen** Hunderte überraschende, stumme Mini-Geschichten – immer charmant, nie gemein, und technisch sauber im `71 px`-Streifen lesbar.

---

## 1. Goldene Regeln: Was Sinn macht – und was nicht

### A. Ton & Humor-Leitplanken
- **Cartoon-Slapstick ja, Schaden oder Trauer nein:** Eine harmlose Comic-Beule mit kleinen Sternchen, ein wegfliegender Hut, ein langsam blubbernd sinkendes Tretboot (Fahrer winkt fröhlich im Schwimmring!), ein zerplatzender Ballon oder ein verdutzter Blick sind perfekt.
- **Tabus:** Kein Blut, keine echten Verletzungen, kein Militär, keine Waffen/Schießereien, keine aktuellen politischen Anspielungen, keine Marken-Logos.
- **Stumm in 2–4 Sekunden lesbar:** Keine Sprechblasen-Romane. Jede Pointe funktioniert rein visuell über das Dreischritt-Prinzip: **Ursache → Flugbahn/Bewegung → witzige Reaktion**.
- **Gutes Ende:** Nach jeder Slapstick-Panne geht es locker weiter (Winken, Lachen, Daumen hoch, Schulterzucken).

### B. Welt-, Physik- & Kompatibilitäts-Regeln

| Regelbereich | Was Sinn macht (erlaubt) | Was keinen Sinn macht (verboten) |
|---|---|---|
| **Wetter** | Schneeballschlacht, Pinguin-Rutsche, Curling, Maronistand nur bei `winter`; Eiswagen, Sonnenbad, Rasensprenger, Schneemann im Liegestuhl nur bei `sun`; Schirm & Pfützenspritzer nur bei `rain`/Schauer. | Schirm bei Sonne; Eiswagen bei Schneesturm; Sonnenfinsternis im Regen. |
| **Tageszeit** | Astronom, Glühwürmchen, Polarlicht, leuchtendes Autokino, beleuchtete Fenster nur bei `NIGHT`; Sonnenfinsternis, Schatten-Gags, Sonnenbad nur bei `day`. | Kind am Limonadenstand nachts; Sternschnuppe am hellen Mittag. |
| **Ort & Untergrund** | Boote, Enten, Wale, Angler, Schwanen-Tretboot brauchen Wasser/Teich/Fluss; Kühe, Schafe, Traktoren, Heuballen passen zu Land/Weiden; Ding-Ding, Doppeldeckerbus, Taxi, Kabelverzweiger zu Stadt/Skylines. | Sinkendes Boot mitten auf der trockenen Autobahn; Kuhherde vor dem Opernhaus (außer bewusster Almabtrieb-Gag). |
| **Platz & Timing (`room`)** | Jede Kettenreaktion reserviert **ihren kompletten Wirkungsbereich** (inkl. Flug- und Landezone!) per `room` in `put(...)`, sodass keine andere Szene oder Kilometerstein dazwischensteht. | Speer/Diskus fliegt in eine zufällig daneben stehende Ampel oder einen Kilometerstein. |
| **Kein Stau** | Kettenreaktionen laufen neben der Straße oder auf freiem Abschnitt (`free()`). Keine Szene darf Ampeln, Bahnübergänge oder Brücken dauerhaft blockieren. | Langer Slapstick-Halt direkt auf dem Zebrastreifen oder Bahngleis. |
| **Dosierung & Seltenheit** | Jede große Slapstick-Kette höchstens **1× je Lauf** (`once: true`) und insgesamt **3–5 Slapstick-Ketten** pro 10 km – damit jeder Gag ein echtes Highlight bleibt. | Alle 50 Meter eine Kettenreaktion (Überladung, Unruhe). |
| **Uhr-Gags (Signatur)** | **2–5 Uhr-Pannen** pro Lauf (beim Start, nach Stopps/Interaktionen oder im Ziel). Wenn der Läufer wegen eines Gags stehen bleibt, darf er anschließend gern vergessen, die Uhr wieder zu starten! | 0 Uhr-Pannen (verschenkt die Kernidee von MissingMile) oder 10 Pannen (wirkt wie Fehler). |

---

## 2. Bauplan für die Kombinations-Engine (Architektur-Idee)

Statt jede Kombination als starre Einzeldatei zu duplizieren, trennen wir **Auslöser**, **Ziel/Partner** und **Pointe**:

```js
// Konzept-Skizze für eine zukünftige src/combos.js:
// Ein Auslöser (z. B. Speerwurf) wählt je nach Wetter/Ort ein passendes Ziel (Target)
// und reserviert per room den gesamten Abschnitt.
const COMBOS = {
  javelin: [
    { target: 'swanBoat',  room: 280, weather: ['sun','mixed'], payoff: 'sinkWave' },
    { target: 'balloons',  room: 270, weather: ['sun','mixed'], payoff: 'popFloatDown' },
    { target: 'haybale',   room: 265, weather: ['sun','mixed'], payoff: 'stickInHay' },
    { target: 'carRoof',   room: 275, weather: ['sun','rain','mixed'], payoff: 'roofWobble' },
    { target: 'hatBump',   room: 265, weather: ['sun','rain','mixed'], payoff: 'hatFlyBump' },
    { target: 'baguette',  room: 265, weather: ['sun','mixed'], payoff: 'skewerBread' },
    { target: 'targetBull',room: 265, weather: ['sun','rain','mixed'], payoff: 'bullseyeCheer' }
  ]
};
```

**Der Multiplikator-Effekt:**
- **20 Auslöser** × **6–8 passende Ziele** = **120–160 Slapstick-Kettenreaktionen**
- × **Läufer-Reaktionen** (stehen bleiben, klatschen, ducken, ausweichen, mitmachen, Foto machen)
- × **Uhr-Gags** (Stopp drücken → nach der Pointe vergessen wieder Start zu drücken!)
- × **Wetter, Tageszeit & regionale Skyline**
→ Ergibt mühelos **Hunderte bis über 1.000 einzigartige, witzige Lauf-Geschichten**, ohne dass sich zwei Läufe gleich anfühlen.

---

## 3. Ideen-Katalog: 120+ konkrete Slapstick-Kettenreaktionen & Mini-Geschichten

### A. Flugobjekte & Wurf-Kettenreaktionen (24 Ideen)
*(Kampfrichter steht immer sicher **hinter** dem Werfer und hebt die Fahne beim Abwurf!)*

1. **Speer → Schwanen-Tretboot:** Speer bohrt sich ins Boot → Boot blubbert langsam nach unten → Fahrer taucht mit Schwimmring wieder auf und winkt fröhlich.
2. **Speer → Passant mit Hut:** Speer streift den Hut → Hut fliegt im Bogen hoch, kleine Comic-Beule mit 2 Sternchen ploppt kurz auf, Passant grinst und fängt seinen Hut wieder auf.
3. **Speer → Parkendes Auto:** Speer bleibt oben im Autodach / an der Scheibe stecken → Auto wackelt kurz, Scheibenwischer geht erschrocken 2× an.
4. **Speer → Ballonverkäufer (schwebend):** Speer piekst einen der Ballons → *Plopp!* → der schwebende Verkäufer sinkt erleichtert zurück auf den Boden.
5. **Speer → Bäcker mit Riesen-Baguette / Brezelstand:** Speer spießt sauber eine Brezel oder das Baguette auf → Bäcker staunt und zeigt Daumen hoch.
6. **Speer → Heuballen:** Speer steckt tief im Heuballen → Bauer kratzt sich verwundert am Kopf.
7. **Speer → Bogenschützen-Zielscheibe:** Speer landet exakt im Gold der benachbarten Bogenscheibe → Bogenschütze applaudiert sportlich.
8. **Speer → Schneemann (Winter):** Speer ersetzt die Karottennase des Schneemanns → Schneemann bekommt eine riesige Speer-Nase!
9. **Diskus → Picknick-Decke:** Diskus segelt weit und landet exakt mittig als perfekter Teller auf der Picknick-Decke.
10. **Diskus → Hund:** Diskus fliegt wie ein Frisbee → ein Hund springt hoch, fängt ihn im Maul und bringt ihn stolz zurück.
11. **Diskus → Pizzabote mit Kartonturm:** Diskus landet punktgenau oben auf dem wackelnden Pizzakarton-Turm als extra Deckel.
12. **Diskus → Ententeich:** Diskus hüpft wie ein flacher Stein 3× übers Wasser („Flitschen!“), Enten schauen begeistert zu.
13. **Kugelstoß → 9 Kegel (Outdoor-Bowling):** Die schwere Kugel rollt nach dem Aufprall genau in eine Kegel-Reihe → *STRIKE!*, alle Kegel fliegen.
14. **Kugelstoß → Wippe am Spielplatz:** Kugel landet auf einer Seite der Wippe → auf der anderen Seite fliegt ein kleiner Ball hoch in die Luft.
15. **Kugelstoß → Maulwurfshügel:** Kugel landet direkt neben dem Hügel → ein kleiner Maulwurf mit Bauhelm schaut kurz raus und schüttelt den Kopf.
16. **Golfball → Läufer duckt sich:** „Fore!“ – Golfball fliegt im hohen Bogen knapp über den Läufer hinweg, Läufer duckt sich elegant im Lauf.
17. **Golfball → Betonmischer → Hole-in-One:** Ball prallt an der Trommel des Betonmischers ab und fällt direkt ins Minigolf-Loch.
18. **Golfball → Glocke am Kirchturm:** Ball fliegt hoch und trifft die kleine Glocke → *Bimm-Bamm!* (kleine Schallwellen).
19. **Dartpfeil → Luftballon:** Dart fliegt vorbei und lässt einen Ballon am Stand zerplatzen → Hauptgewinn-Teddy fällt runter.
20. **Bumerang → eigener Werfer:** Werfer wirft stolz, dreht sich weg → Bumerang saust zurück und fegt ihm den eigenen Hut vom Kopf.
21. **Frisbee → Baumkrone → Eichhörnchen:** Frisbee landet im Baum → ein Eichhörnchen wirft ihn einfach wieder runter.
22. **Schneeballschlacht → Läufer (Winter):** Schneeball fliegt auf den Läufer zu → Läufer weicht Matrix-mäßig aus oder wirft lachend einen zurück.
23. **Schneeball → Schornsteinfeger (Winter):** Schneeball trifft den schwarzen Zylinder → der Zylinder ist plötzlich schneeweiß.
24. **Wasserball vom Seelöwen → Läufer-Kopfball:** Seelöwe wirft den Ball hoch → Läufer köpft ihn im Vorbeilaufen elegant zurück auf die Seelöwen-Nase!

### B. Läufer × Figuren, Gruppen & Berufe (18 Ideen)
25. **Humanoider Roboter lernt laufen:** Roboter läuft erst steif-eckig neben dem Läufer her und übernimmt nach 3 Schritten den lockeren Laufstil.
26. **Alien-Begegnung:** Alien winkt mit 3 Fingern → Läufer winkt entspannt zurück, als wäre es das Normalste der Welt.
27. **Ordnungsamt-Blitzer-Gag:** Läufer sprintet vorbei → Ordnungsamt hält imaginäre Kelle / Blitzer-Blitz hoch („Zu schnell!“) → beide lachen und winken.
28. **Fotograf / Selfie-Gruppe:** Läufer macht im Vorbeilaufen automatisch eine Siegerpose oder Peace-Zeichen → Blitzlicht!
29. **Musik-Mitmach-Gag (Kleine Bühne / Spielmannszug / Schuhplattler / Trachtentanz):** Läufer bleibt kurz stehen, tanzt 2 Sekunden mit, klatscht und rennt weiter.
30. **Hütchenspieler-Volltreffer:** Läufer tippt auf einen Becher → Becher hebt sich → Volltreffer! Läufer jubelt und joggt weiter.
31. **Fingerhakler-Anfeuerung:** Läufer schaut kurz am Tisch zu, feuert mit beiden Fäusten an, Sieger reißt die Arme hoch.
32. **Stadtführung-Anschluss:** Läufer stellt sich 2 Sekunden neben die Gruppe, schaut mit allen hoch zum gleichen Gebäude, nickt anerkennend und läuft weiter.
33. **Lebende Statue bewegt sich:** Läufer läuft vorbei → erst hinter seinem Rücken winkt die Statue verschmitzt hinterher.
34. **Pantomime-Wand:** Pantomime tastet unsichtbare Wand ab → Läufer klopft kurz an die „unsichtbare Scheibe“ und joggt drumherum.
35. **Zauberer-Zylinder:** Zauberer zieht Kaninchen aus dem Hut → das Kaninchen hoppelt kurz 3 Schritte mit dem Läufer mit.
36. **Techniker am Kabelverzweiger:** Techniker winkt mit buntem Kabel in der Hand, genau in dem Moment blinkt das GPS-Symbol an der Läufer-Uhr wieder grün!
37. **Vogelbeobachter-Pointe:** Vogelbeobachter sucht mit Fernglas den Himmel ab, während der gesuchte gelbe Vogel direkt auf seinem Hut wippt → Läufer zeigt lachend nach oben.
38. **Dirigent & Vögel:** Dirigent hebt den Taktstock → beim Vorbeilaufen des Läufers zwitschern die Vögel im Rhythmus der Schritte.
39. **Bunte Laufgruppe-Windschatten:** Läufer reiht sich 3 Sekunden in eine Gruppe aus sehr kleinen und sehr großen Läufern ein, hebt die Hand zum Gruß und zieht weiter.
40. **Sprinter im Startblock:** Läufer joggt gemütlich vorbei → *Peng!* → der Sprinter zischt mit Turbo-Strichen an ihm vorbei.
41. **Hochrad & Tandem:** Auf dem Tandem liest der Hintermann entspannt Zeitung, während der Vordermann strampelt → Läufer schüttelt schmunzelnd den Kopf.
42. **Offener Bücherschrank:** Läufer bremst kurz, blättert 1 Sekunde in einem Buch, stellt es ordentlich zurück und läuft weiter.

### C. Läufer × Tiere (16 Ideen)
43. **Känguru-Gleichtakt:** Läufer und Känguru hüpfen 3 Sprünge im exakten Takt nebeneinander.
44. **Entenfamilie im Gänsemarsch:** Läufer bremst höflich ab, winkt Mama-Ente samt Küken über den Weg und läuft erst danach weiter.
45. **Elefant-Abkühlung (Sonne):** Elefant spritzt eine kleine blaue Wasserfontäne genau über den erhitzten Läufer → Läufer schüttelt sich erfrischt und zeigt Daumen hoch.
46. **Giraffe über Zaun:** Giraffe beugt sich neugierig runter und stupst kurz die Laufmütze des Läufers an.
47. **Waschbär & Apfel:** Läufer wirft im Vorbeilaufen einen Apfel zu → Waschbär wäscht ihn sofort eifrig in seiner Pfütze.
48. **Faultier in Zeitlupe:** Läufer winkt flott → das Faultier hebt seinen Arm in extremer Zeitlupe erst, als der Läufer schon 20 m weiter ist.
49. **Pinguin-Wettrennen (Winter):** Pinguin rutscht auf dem Bauch den Schneehügel runter und überholt den Läufer kurzzeitig!
50. **Einhorn-Glitzer:** Einhorn trabt vorbei, hinterlässt kurz Glitzersterne → Läufer schaut ungläubig zurück.
51. **Nessie-Blick:** Nessie taucht genau auf, als der Läufer kurz wegschaut (z. B. auf seine Uhr!), und taucht wieder ab, sobald er hochschaut!
52. **Storch-Balance:** Storch steht auf einem Bein → Läufer macht beim Aufwärmen/Vorbeilaufen kurz die gleiche Yoga-Baum-Pose.
53. **Hund läuft 3 Sekunden mit:** Hund reißt sich kurz fröhlich von der Leine los, joggt begeistert neben dem Läufer und flitzt dann brav zum Herrchen zurück.
54. **Schafherde & Wolf (Hintergrund):** Im Hintergrund schaut der Wolf neidisch, während die Schafe seelenruhig weitergrasen (völlig harmlos!).
55. **Biber-Holzstamm:** Biber nagt einen kleinen Ast um → der Ast wird sofort zum kleinen Sprung-Hindernis (`log`) für den Läufer!
56. **Wal-Fontäne an der Küste:** Genau wenn der Läufer am Hafen/Deich vorbeikommt, steigt die große Wal-Fontäne auf.
57. **Koala-Nickerchen:** Läufer klatscht leise, Koala blinzelt einmal und schläft weiter.
58. **Frosch-Synchronhüpfer:** Kleiner Frosch auf dem Weg hüpft exakt im selben Moment hoch, in dem der Läufer über ihn springt!

### D. Fahrzeuge, Baustelle & Technik (14 Ideen)
59. **Taxi / Cybercab hupt („Mitfahren?“):** Taxi hält kurz hupend neben dem Läufer → Läufer winkt stolz ab („Ich lauf selbst!“) und sprintet los.
60. **Hongkong Ding-Ding klingelt:** Klassische Doppeldecker-Tram fährt *Ding-Ding!* vorbei, Fahrgäste oben winken herunter.
61. **Lieferroboter-Vorfahrt:** Kleiner 6-Rad-Lieferroboter wartet brav am Wegesrand, lässt den Läufer passieren und rollt mit wehendem Fähnchen weiter.
62. **Mähroboter-Ausweichmanöver:** Mähroboter stößt sanft gegen ein Hindernis, dreht sich 180° um und surrt in die Gegenrichtung.
63. **Seifenkiste überholt:** Holz-Seifenkiste mit Fähnchen saust bergab am Läufer vorbei, Fahrer grüßt lässig.
64. **Schweißer-Funken:** Schweißer sprüht Funken → Läufer hält kurz schützend die Hand vor die Augen und joggt weiter.
65. **Gärtner mit Laubbläser:** Laubbläser bläst Blätter nach rechts → leichter Wind weht sie postwendend wieder zurück, Gärtner zuckt die Schultern.
66. **Fensterputzer-Schreck:** Läufer winkt durch die Scheibe → Fensterputzer winkt zurück und quietscht mit dem Abzieher ein Smiley aufs Glas.
67. **Kehrmaschine-Sauberkeit:** Kehrmaschine fegt direkt hinter einem Laubhaufen sauber auf.
68. **Arbeitsbühne fährt hoch:** Gerade als der Läufer drunter vorbeijoggt, fährt die Hebebühne hoch und gibt den Weg frei.
69. **Dampflok-Wettrennen:** Dampflok schnauft parallel am Horizont/Bahnübergang, Läufer macht 3 Sekunden Voll-Sprint dagegen!
70. **Düsenjet-Schallwelle:** Überschall-Jet zischt mit Schallkegel oben vorbei → Läufer schaut staunend hoch, Mütze wackelt kurz!
71. **Kunstflugzeug-Schraube:** Doppeldecker zieht oben eine Schraube/Looping → Läufer applaudiert im Lauf.
72. **Raketenstart (Starship / Falcon):** Immer mit voller Start- & Lande-Animation im Hintergrund – Läufer bleibt kurz staunend stehen oder schaut beim Laufen gebannt nach oben.

### E. Essen, Trinken & Stände (10 Ideen)
73. **Späti-Zufallsstopp:** Läufer stoppt spontan am Späti (tags wie nachts!), holt sich ein Getränk, trinkt und läuft weiter – oft mit anschließendem Uhr-Gag!
74. **Eiswagen-Balance (Sonne):** Läufer holt sich eine große Eiswaffel, joggt vorsichtig weiter, damit die Kugel nicht kippt.
75. **Brezelstand-Tanken:** Schnelle Brezel im Vorbeilaufen schnappen, abbeißen, Daumen hoch.
76. **Maronistand (Winter):** Kurz Hände an den dampfenden Maroni wärmen, pusten, weiterlaufen.
77. **Pizzabote-Wackelturm:** Beim Vorbeijoggen wackelt der 5-Karton-Turm gefährlich, fängt sich aber akrobatisch wieder!
78. **Bäcker mit 2-m-Baguette:** Läufer muss sich kurz ducken, als sich der Bäcker mit dem Riesen-Baguette umdreht.
79. **Limonadenstand-Kind (Tag, trocken):** Kind schenkt feierlich ein Glas ein, Läufer gibt High-Five!
80. **Spritzender Gartenschlauch (Sonne):** Statt drüberzuspringen, läuft der Läufer bei Hitze auch mal genüsslich mitten durch den Wasserstrahl.
81. **Kaffee-Pusten vorm Start:** Zu heißer Kaffee → kurzes Pusten, Schulterzucken, dann ab auf die Strecke.
82. **Getränkekiste als Hürde:** Läufer springt elegant über die vergessene Getränkekiste, ohne dass eine Flasche wackelt.

### F. Uhr-Gag-Kombinationen – das MissingMile-Signatur-Feature (10 Ideen)
*(2 bis 5 Mal pro Lauf – genau das, wofür MissingMile steht!)*

83. **Start vergessen:** Läuft motiviert los → nach 15 m Schreck → Stirnklatscher → drückt Start.
84. **Ampel-Pause vergessen:** Drückt bei Rot brav Stopp → Grün → rennt los → 10 m später Blick aufs Handgelenk → „Mist!“ → drückt wieder Start.
85. **Bahnübergang-Pause vergessen:** Schranke geht auf → winkt dem Zug hinterher → vergisst die Uhr wieder anzumachen.
86. **Späti- oder Trinkstopp-Vergesser:** Uhr gestoppt, Getränk genossen, losgelaufen – und erst 200 m später gemerkt, dass die Pause noch blinkt.
87. **Gesprächs-Vergesser:** Quatscht fröhlich mit einem Bekannten (`talk`), verabschiedet sich und läuft mit gestoppter Uhr weiter.
88. **Slapstick-Ablenkung:** Bleibt staunend bei einer Kettenreaktion (z. B. Speer → Boot) stehen → vergisst vor lauter Lachen die Uhr wieder zu starten!
89. **Toiletten-Stopp-Vergesser:** Kommt erleichtert aus dem Häuschen (`TOILET`), läuft los und klatscht sich nach ein paar Metern an die Stirn.
90. **Im Ziel vergessen:** Kommt jubelnd unterm großen `ZIEL`-Banner an, hält die Medaille hoch oder stößt an – und merkt erst Sekunden später, dass die Uhr noch weiterläuft!
91. **GPS-Suche vor dem Start:** Arm hoch in den Himmel, dreht sich suchend im Kreis, bis der Satellit endlich grün blinkt.
92. **Abends am Laptop reparieren (`draw` / `laptopRoute`):** Nach jedem Lauf mit Uhr-Lücke setzt sich der Läufer abends an den Rechner, zeichnet die fehlende Meile auf der Karte nach – und nickt zufrieden!

### G. Wetter-, Tageszeit- & Himmels-Gags (10 Ideen)
93. **Kurzer Regenschauer im Mischwetter:** Himmel graut kurz ein, 11 Sekunden Schauer → Spaziergänger klappen blitzschnell Schirme auf (`umbrellaFlip`), danach sofort wieder trocken.
94. **Morgens im Dunkeln aus dem Bett:** Wecker klingelt (`alarmClock`), Läufer startet im Dunkeln mit Stirnlampe, nach km 2–3 geht die Sonne auf (`DAY`)!
95. **Abends in die Dunkelheit:** Start im Hellen, nach km 7–8 wird es dunkel (`NIGHT`), Straßenlaternen & beleuchtete Fenster gehen an, zu Hause geht es optional ins Bett (`bed`).
96. **15-Sekunden-Sonnenfinsternis (`eclipse`):** Bei strahlender Sonne schiebt sich der Mond vor die Sonne, der Himmel dunkelt dramatisch ab, der goldene Korona-Ring leuchtet – 15 Sekunden später ist wieder heller Tag!
97. **Schneemann im Liegestuhl (Sonne):** Mitten im Hochsommer chillt ein Schneemann mit Sonnenbrille im Liegestuhl – Läufer schaut verdutzt zweimal hin.
98. **Sternwarte & Astronom (Nacht):** Nachts schwenkt das Teleskop genau in dem Moment, in dem eine Sternschnuppe aufleuchtet.
99. **Autokino (Nacht):** Nachts flimmert die große Leinwand im Hintergrund.
100. **Heißluftballon / Zeppelin / Fliegender Teppich:** Schweben gemächlich am Himmel, während unten der Alltag tobt.
101. **Gleitschirm & Fallschirmspringer:** Segeln genau über Berg- oder Gebirgs-Kulissen hinweg.
102. **Abtauch-Unterführung (`DIP` / `senke`):** Weg senkt sich real nach unten ab, Kamera taucht sanft mit unter die Straßenbrücke (oben fährt ein Auto drüber) und steigt dahinter wieder hoch.

### H. Regionale Skyline- & Heimat-Paarungen (10 Ideen)
103. **Rollhofen & Schnaittachtal:** Skyline `rollhofen` (Gemeindezentrum mit grünem Dachreiter, Brauerei, Fabrik, Kreisverkehr) + `rothenberg` + `glatzenstein` kombiniert mit Hopfenfeldern, Pferdeweiden, Almabtrieb/Trachtentanz und Brezelstand.
104. **Hongkong:** Skyline `skyHongkong` + `dingDing` (grün-cremefarbene Doppeldecker-Tram) + Containerhafen.
105. **London:** Skyline `skyLondon` + `doppeldeckerBus` + `telefonzelleUk` + kurzer Regenschauer.
106. **Tokio / Kyoto:** Skyline `skyTokio` / `fuji` + `kirschblueten` + `pagode` + `japanGarten`.
107. **Paris:** Skyline `skyParis` + `baeckereiBaguette` + `strassencafe`.
108. **Sydney / Australien:** Skyline `skySydney` + `kaenguru` + `koalaBaum` + `surfer`.
109. **Bangkok / Südostasien:** Skyline `skyBangkok` + `tuktuk` + `reisterrassen`.
110. **Amsterdam / Niederlande:** Skyline `skyAmsterdam` + `tulpenfeld` + `windmuehlenReihe` + `lastenrad`.
111. **München / Alpen:** Skyline `skyMuenchen` / `skyInnsbruck` + `biergarten` + `schuhplattler` + `fingerhakler` + `brezelstand`.
112. **San Francisco / USA:** Skyline `skySanFrancisco` + `tramAlt` + `cybercab` + `haengebrueckeGross`.

### I. Start- & Ziel-Pointen (Akt 1 & Akt 4, 8 Ideen)
113. **Wecker-Klatscher:** Hand haut im Halbschlaf auf den klingelnden Wecker (`alarmClock`), kurz danach steht er topfit in Laufschuhen da.
114. **Wetter-Check am Fenster:** Kurzer Blick aus dem Fenster (`windowCheck`) – bei Regen/Winter kurz schütteln, Mütze/Jacke an, trotzdem raus!
115. **Großes `ZIEL`-Banner (`finishBanner`):** Sprint durch den großen magenta Zielbogen → Medaille hochhalten (`medalJoy`) oder mit Weizenglas anstoßen (`toastGlass`).
116. **Uhr-Stopp-Schreck im Ziel:** Erst feiern, dann *Ups!* – die Uhr läuft noch (`forgotStop`).
117. **Katze auf dem Schoß:** Nach 10 km tiefenentspannt im Sessel mit schnurrender Katze (`catLap`).
118. **Pasta-Belohnung:** Große Pfanne schwenken (`cookPan`) und danach am Esstisch schlemmen (`eat`).
119. **Hängematte im Garten (bei gutem Wetter):** Gemütlich schaukeln (`hammock`) statt direkt reinzugehen.
120. **MissingMile-Feierabend:** Am Laptop die Strecke begutachten (`laptopRoute`), fehlende Lücke ergänzen (`draw`), Zähne putzen (`brushTeeth`) und abends ins Bett (`bed`).

---

## 4. Priorisierte Umsetzungs-Roadmap (nach Erreichen der ~1.000 Motive)

1. **Phase 1 – Wurf- & Flug-Kettenreaktionen (`src/combos.js`):**
   - `throwing()` um 6–8 zufällige, wetter- und ortskompatible Ziele erweitern (Speer → Schwanenboot sinkt / Ballon platzt / Autodach wackelt / Hut+Beule / Heuballen / Brezel; Diskus → Hund fängt / Picknick; Kugel → 9 Kegel Strike).
   - Vollständige `room`-Reservierung für Auslöser + Flugbahn + Ziel.
2. **Phase 2 – Läufer-Interaktionen unterwegs:**
   - Kurze 2-Sekunden-Reaktionen des Läufers auf ausgewählte Wegrand-Szenen (ducken beim Golfball, mitwippen bei Musik/Tanz, winken beim Alien/Roboter, abwinken beim Taxi) – optional direkt gekoppelt mit einem Uhr-Vergesser!
3. **Phase 3 – Regionale Themen-Läufe (Brücke zu `laufjahr`):**
   - Skyline-gebundene Motiv-Gewichtung (z. B. Hongkong-Lauf bevorzugt `dingDing`, London-Lauf `doppeldeckerBus` & `telefonzelleUk`, Rollhofen-Lauf `rothenberg` + `hopfenfeld` + `brezelstand`), direkt ansteuerbar für die tägliche „Virtueller Läufer“-Serie.
