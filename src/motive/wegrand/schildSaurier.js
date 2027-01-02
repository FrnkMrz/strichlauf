// A road sign: somebody runs, and right behind comes something with teeth.
motif('Schild: Saurier jagt Läufer',{
  things:{
    schildSaurier:'<path class="x" stroke-width="2.6" d="M0 1V-22"/><path d="M0-60 20.5-39.5 0-19-20.5-39.5Z" fill="#f2c230" stroke="#1c2030" stroke-width="2" stroke-linejoin="round"/><g transform="translate(0 -39.5)"><path d="M-15 3Q-9 2-8-4L-7-10-1-10V-7H-4L-1-5-4-3-3 1-5 3-5 8H-8V4L-10 8H-13L-10 4Z" fill="#1c2030"/><circle cx="7" cy="-6" r="2.2" fill="#1c2030"/><path d="M6-3 5 2 9 5M5 2 2 7M6-2 10 0M6-2 2-1" fill="none" stroke="#1c2030" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></g>'
  },
  rules:{schildSaurier:{sights:1,dark:1}}
});
