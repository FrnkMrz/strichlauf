// A road sign: a saucer takes the cow along.
motif('Schild: Ufo holt Kuh',{
  things:{
    schildUfo:'<path class="x" stroke-width="2.6" d="M0 1V-22"/><path d="M0-60 20.5-39.5 0-19-20.5-39.5Z" fill="#f2c230" stroke="#1c2030" stroke-width="2" stroke-linejoin="round"/><g transform="translate(0 -39.5)"><path d="M-5-7 5-7 9 9H-9Z" fill="#fff3c4"/><path d="M-11-8Q0-13 11-8 0-3-11-8Z" fill="#1c2030"/><path d="M-5-10Q0-17 5-10Z" fill="#1c2030"/><g data-do="along" data-t="2600" data-path="0 0 7 0|1800 0 1 -12|2600 0 -2 8"><path d="M-6-3H4L6-5 8-2 5 0V4H3V1H-3V4H-5V0Z" fill="#1c2030"/></g></g>'
  },
  rules:{schildUfo:{sights:1,dark:1}}
});
