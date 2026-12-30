motif('Bank',{
  things:{
    bank:'<path d="M-34 1V-4H34V1Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-28-4V-32H28V-4Z" fill="white" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-26-4V-30H-20V-4Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M-13-4V-30H-7V-4Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M7-4V-30H13V-4Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M20-4V-30H26V-4Z" fill="#dfe2ea" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M-33-32 0-51 33-32Z" fill="#dfe2ea" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="-38.5" r="5.2" fill="#f2c230" stroke="#20242f" stroke-width="1.3"/><path d="M2.3-41A3 3 0 1 0 2.3-36M-3.5-39.5H.8M-3.5-37.5H.8" fill="none" stroke="#20242f" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5-4V-20H5V-4Z" fill="#8a5a33" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="2.8" cy="-12" r="0.9" fill="#f2c230"/>'
  },
  rules:{
    BANK:{sights:2,once:true,wide:true,
      scene(x,{put,things}){put(x+30,things.bank,{room:80});return 120}
    }
  }
});
