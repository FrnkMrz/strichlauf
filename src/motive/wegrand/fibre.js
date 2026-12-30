// Fibre for everybody: a reel of orange pipe, a trench, a grey box, and the light is running through already.
motif('Glasfaserbaustelle',{
  things:{
    fibre:'<path d="M-52 1H-24" fill="none" stroke="#20242f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-24 0H40V3H-24Z" fill="#8a5a33"/><path d="M52 1Q56-9 64-7 72-8 75 1Z" fill="#b98a5e" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M-34-3Q-14-20-6-2 0 4 40 1" fill="none" stroke="#e8602c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle data-do="pulse" data-p="0" cx="-25" cy="-10" r="1.7" fill="#ffe873"/><circle data-do="pulse" data-p="0.25" cx="-14" cy="-12" r="1.7" fill="#ffe873"/><circle data-do="pulse" data-p="0.5" cx="-6" cy="-2" r="1.7" fill="#ffe873"/><circle data-do="pulse" data-p="0.75" cx="14" cy="1" r="1.7" fill="#ffe873"/><circle cx="-38" cy="-13" r="14" fill="#c58a4a" stroke="#20242f" stroke-width="2"/><circle cx="-38" cy="-13" r="9" fill="#e8602c" stroke="#20242f" stroke-width="1.3"/><circle cx="-38" cy="-13" r="5.6" fill="none" stroke="#20242f" stroke-width="1"/><circle cx="-38" cy="-13" r="3" fill="#c58a4a" stroke="#20242f" stroke-width="1.2"/><path d="M44 1V-15H53V1Z" fill="#9aa0ae" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M46-11H51M46-8H51" fill="none" stroke="#20242f" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><circle data-do="pulse" data-p=".2" cx="48.5" cy="-3.5" r="1.2" fill="#2f7d4f"/>'
  },
  rules:{
    FIBRE:{sights:2,weather:['sun','rain','mixed'],once:true,wide:true,
      scene(x,{put,person,things}){put(x+50,things.fibre,{room:140});person(x+58,'worker',{back:true});put(x+140,things.fence);return 190}
    }
  }
});
