// Out come the notes.
motif('Geldautomat',{
  things:{
    atm:'<path d="M-11 1V-41H13V1Z" fill="#3a45d6" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-8-37H10V-27H-8Z" fill="#cfe4fb" stroke="#20242f" stroke-width="1.3" stroke-linejoin="round"/><path d="M-5-33H7M-5-30H3" fill="none" stroke="#3a45d6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-5" cy="-22.5" r="1.1" fill="white"/><circle cx="-5" cy="-19" r="1.1" fill="white"/><circle cx="-5" cy="-15.5" r="1.1" fill="white"/><circle cx="-1" cy="-22.5" r="1.1" fill="white"/><circle cx="-1" cy="-19" r="1.1" fill="white"/><circle cx="-1" cy="-15.5" r="1.1" fill="white"/><circle cx="3" cy="-22.5" r="1.1" fill="white"/><circle cx="3" cy="-19" r="1.1" fill="white"/><circle cx="3" cy="-15.5" r="1.1" fill="white"/><path d="M6-23.5H11V-19.5H6Z" fill="#f2c230" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/><path d="M-8-11H-1" fill="none" stroke="#20242f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><g data-do="along" data-t="4200" data-path="1500 -6 -9 0|2100 -10 -8 0|3300 -10 -8 0|3900 -26 -20 -20"><path d="M-6-2.5H3V2.5H-6Z" fill="#7fc79b" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/><circle cx="-1.5" cy="0" r="1.2" fill="white"/></g>'
  },
  rules:{
    ATM:{sights:1,once:true,
      scene(x,{put,person,things}){put(x+34,things.atm);person(x+6,'reach');return 90}
    }
  }
});
