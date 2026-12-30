// A caravan at rest, with an awning and a cup on the table.
motif('Camping mit Wohnwagen',{
  things:{
    awning:'<path d="M-52-34Q-52-39-47-39H-4Q4-39 6-30L8-7H-52Z" fill="white" stroke="#20242f" stroke-width="2.2" stroke-linejoin="round"/><path d="M-51-19H7V-14H-51Z" fill="#7fc3cf"/><path d="M-46-33H-32V-23H-46Z" fill="#cfe4fb" stroke="#20242f" stroke-width="1.4" stroke-linejoin="round"/><path d="M-24-33H-12V-8H-24Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-34" cy="-5" r="5.6" fill="#20242f"/><circle cx="-34" cy="-5" r="2.2" fill="white"/><path d="M8-9H18M14-9V1" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8-37 34-29 34-25 -8-33Z" fill="#e8602c" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M33-27V1" fill="none" stroke="#20242f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M20-12H30M25-12V1" fill="none" stroke="#20242f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23-17H27V-12H23Z" fill="#f2c230" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/>'
  },
  rules:{
    CAMPING:{sights:1,weather:['sun','rain','mixed'],day:true,once:true,wide:true,
      scene(x,{put,person,things}){put(x+50,things.awning,{back:true,room:100});person(x+100,'deckchair');return 160}
    }
  }
});
