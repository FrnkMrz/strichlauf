motif('Bahnübergang',{
  things:{
    crossing:'<path class="b" stroke-width="3" d="M0 0V-32"/><g transform="translate(0 -42) rotate(90)"><path d="M-13-8 13 8M13-8-13 8" stroke="#20242f" stroke-width="7.5" stroke-linecap="square"/><path d="M-13-8 13 8M13-8-13 8" stroke="white" stroke-width="4.2" stroke-linecap="square"/><path d="M-13-8-9-5.5M13-8 9-5.5M-13 8-9 5.5M13 8 9 5.5" stroke="#d6006e" stroke-width="4.2"/></g><path class="b" stroke-width="3" d="M16 0V-17"/><g data-arm="16,-17"><path d="M-6 0H44" stroke="#20242f" stroke-width="6" stroke-linecap="round"/><path d="M-6 0H44" stroke="white" stroke-width="3.2" stroke-linecap="round"/><path d="M4 0h8M20 0h8M36 0h7" stroke="#d6006e" stroke-width="3.2"/></g>'
  },
  rules:{
    CROSSING:{halt:true}
  }
});
