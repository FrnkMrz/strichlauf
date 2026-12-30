// An underpass where the path dips down below the crossing road and climbs back up.
motif('Unterführung (Abtauchen)',{
  things:{
    senke:'<path d="M-86 1L-54 1V-14H54V1H86" fill="none" stroke="#8b90a0" stroke-width="2" stroke-linecap="round"/><rect x="-54" y="-14" width="108" height="15" fill="#d5d9e4" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-54-14H54M-52-20H52M-46-20V-14M-24-20V-14M0-20V-14M24-20V-14M46-20V-14" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linecap="round"/><g data-do="cross" data-w="44"><path d="M-9-15V-18.5L-5-19-3-22.5H4L6-19 9-18V-15Z" fill="#d6006e" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><circle cx="-5" cy="-15" r="1.8" fill="#20242f"/><circle cx="5" cy="-15" r="1.8" fill="#20242f"/></g>'
  },
  rules:{
    senke:{shown:'DIP'}
  }
});
