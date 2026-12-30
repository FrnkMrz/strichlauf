motif('Tankstelle',{
  things:{
    gasstation:'<path d="M-44 0V-44M44 0V-44" fill="none" stroke="#8b90a0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60-54H60V-44H-60Z" fill="#d21f2b" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-58-50.5H58V-47.5H-58Z" fill="white"/><path d="M-8 1V-30H8V1Z" fill="white" stroke="#20242f" stroke-width="1.9" stroke-linejoin="round"/><path d="M-5-27H5V-19H-5Z" fill="#cfe4fb" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-8-8H8V-4H-8Z" fill="#d21f2b"/><path d="M8-22Q15-20 14-9 14-4 18-6L18-13 22-15" fill="none" stroke="#20242f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(42 0) scale(0.74)"><path d="M-32-6V-15Q-32-19-27-19L-17-20-9-32H9L19-20 28-18Q32-17 32-12V-6Z" fill="#9fb0f5" stroke="#20242f" stroke-width="2.6" stroke-linejoin="round"/><path d="M-14-20H16L8-29H-7Z" fill="white" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-18" cy="-5" r="6" fill="#20242f"/><circle cx="-18" cy="-5" r="2.4" fill="white"/><circle cx="18" cy="-5" r="6" fill="#20242f"/><circle cx="18" cy="-5" r="2.4" fill="white"/></g><path d="M-58 1V-26H-46V1Z" fill="#f2c230" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M-55-21H-49M-55-16H-49M-55-11H-49" fill="none" stroke="#20242f" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    GAS:{sights:2,once:true,wide:true,
      scene(x,{put,person,things}){put(x+60,things.gasstation,{back:true,room:130});person(x+30,'reach');return 170}
    }
  }
});
