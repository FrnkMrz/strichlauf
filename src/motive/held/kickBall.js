// Hero kicks a stray soccer ball back to roadside jugglers while jogging past.
motif('Fußball mitkicken',{
  figures:{
    kickBall:{time:560,poses:[
      '2,-37 0,-29 -1,-15 7,-23 11,-17 -7,-22 -12,-17 12,-9 20,-11 -5,-8 -8,0',
      '3,-36 1,-28 -1,-14 8,-24 13,-19 -6,-21 -11,-16 14,-11 22,-15 -3,-8 -4,0',
      '2,-37 0,-29 -1,-15 6,-22 9,-16 -6,-22 -10,-17 5,-8 8,0 -5,-8 -10,-2',
      '2,-36 1,-28 -1,-14 7,-23 11,-18 -5,-22 -9,-17 0,-7 -1,0 1,-8 -4,-3'
    ]}
  },
  things:{
    ballPass:'<g data-do="kickArc"><circle cx="0" cy="-3.8" r="3.6" fill="white" stroke="#20242f" stroke-width="1.4"/><circle cx="0" cy="-3.8" r="1.2" fill="#20242f"/></g>'
  },
  rules:{
    kickBall:{shown:'SOCCERKICK'},
    SOCCERKICK:{weather:['sun','mixed']}
  }
});
