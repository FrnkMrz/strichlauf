motif("Taxi hupt – Ich lauf selbst!",{
  things:{
    taxiAbwinken:'<g transform="translate(-22 0)"><path d="M-24-6V-14Q-24-17-20-17L-12-18-6-27H7L14-18 21-16Q24-15 24-11V-6Z" fill="#fff1c2" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-10-18H12L6-25H-5Z" fill="#cfe4fb" stroke="#20242f" stroke-width="1.2"/><rect x="-4" y="-31" width="8" height="4" fill="#f2c230" stroke="#20242f" stroke-width="1.1"/><circle cx="-13" cy="-5" r="4.5" fill="#20242f"/><circle cx="13" cy="-5" r="4.5" fill="#20242f"/><g data-do="phase" data-t="2600" data-a="200" data-b="1200"><path d="M27-16Q31-13 27-10M31-18Q36-13 31-8" fill="none" stroke="#d6006e" stroke-width="1.6" stroke-linecap="round"/></g></g><g transform="translate(26 0)"><circle cx="0" cy="-35" r="3.6" fill="#d6006e"/><path d="M0-31V-15M0-24 6-19M0-15 5-7 6 0M0-15-5-7-6 0" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><g data-do="phase" data-t="2600" data-a="0" data-b="1100"><path d="M0-24-8-20" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/></g><g data-do="phase" data-t="2600" data-a="1100" data-b="2600"><path d="M0-24-10-32" fill="none" stroke="#20242f" stroke-width="2.3" stroke-linecap="round"/><path d="M-14-35-17-37M-11-37-12-40" fill="none" stroke="#3a45d6" stroke-width="1.4" stroke-linecap="round"/></g></g>'
  },
  rules:{
    TAXIABWINKEN:{sights:1,once:true,scene(x,{put,things}){put(x+52,things.taxiAbwinken,{back:true,shift:0,room:104});return 134;}}
  }
});
