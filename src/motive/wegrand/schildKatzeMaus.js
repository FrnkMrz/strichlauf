// A road sign: mice, says the sign. The cat is already there.
motif('Schild: Katze wartet auf Maus',{
  things:{
    schildKatzeMaus:'<path class="x" stroke-width="2.6" d="M0 1V-22"/><path d="M0-58.5 23-20.5H-23Z" fill="#fdfdfd" stroke="#d21f2b" stroke-width="3.6" stroke-linejoin="round"/><g transform="translate(0 -32)"><path d="M-10 7Q-9-1-1-1 5-1 10 6L9 8H-9Z" fill="#8b90a0"/><circle cx="0" cy="-1" r="3" fill="#8b90a0"/><circle cx="6" cy="4" r="0.9" fill="#1c2030"/><path d="M-10 7Q-14 7-13 2" fill="none" stroke="#8b90a0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(19 0)"><path class="f" d="M-7 0Q-8-9-3-12L-4-19-1-16H3L6-19 6-12Q8-6 6 0Z"/><circle cx="-1" cy="-13" r="1.1" fill="#f2c230"/><circle cx="3" cy="-13" r="1.1" fill="#f2c230"/><path class="x" d="M6-1Q12-1 11-7"/></g>'
  },
  rules:{schildKatzeMaus:{sights:1,dark:1}}
});
