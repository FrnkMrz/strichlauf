// A child behind the counter, home-made lemonade in front of it.
motif('Limonadenstand',{
  things:{
    lemonade:'<path d="M-18-36V-14M18-36V-14" stroke="#20242f" stroke-width="2"/><path d="M-23-36H23L20-28H-20Z" fill="#f2c230" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-15-35H-7L-6-29H-14ZM1-35H9L8-29H1Z" fill="white"/><path d="M-20-14H20V1H-20Z" fill="white" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-20-14H20V-10H-20Z" fill="#f2c230"/><path d="M-20-14H20V1H-20Z" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-4.5" r="4" fill="#f2c230" stroke="#20242f" stroke-width="1.2"/><path d="M0-8V-1M-3.5-4.5H3.5" fill="none" stroke="white" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M8-24H15L14-14H9Z" fill="#fff3cf" stroke="#20242f" stroke-width="1.3" stroke-linejoin="round"/><path d="M8.8-20H14.3L14-15H9.2Z" fill="#f2c230"/><path d="M15-22q4 1 0 5" fill="none" stroke="#20242f" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16-19H-12L-12.5-14H-15.5ZM-10-19H-6L-6.5-14H-9.5Z" fill="#f2c230" stroke="#20242f" stroke-width="1" stroke-linejoin="round"/>'
  },
  rules:{
    LEMONADE:{sights:2,weather:['sun','mixed'],day:true,once:true,
      scene(x,{put,person,things}){put(x+20,things.lemonade);person(x+19,'kid',{size:.7,back:true});return 100}
    },
    lemonade:{litter:true}
  }
});
