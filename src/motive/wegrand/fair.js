motif('Volksfest',{
  things:{
    ferris:'<path class="b" stroke-width="2.8" d="M-13 1 0-32 13 1"/><g data-do="spin" data-x="0" data-y="-32" data-r="90"><path class="a" stroke-width="1.4" d="M0 0 22.0 0.0M0 0 15.6 15.6M0 0 0.0 22.0M0 0 -15.6 15.6M0 0 -22.0 0.0M0 0 -15.6 -15.6M0 0 -0.0 -22.0M0 0 15.6 -15.6"/><circle r="22" fill="none" stroke="#20242f" stroke-width="2"/><circle cx="22.0" cy="0.0" r="3.6" fill="#d6006e" stroke="#20242f" stroke-width="1.2"/><circle cx="15.6" cy="15.6" r="3.6" fill="#3a45d6" stroke="#20242f" stroke-width="1.2"/><circle cx="0.0" cy="22.0" r="3.6" fill="#f2c230" stroke="#20242f" stroke-width="1.2"/><circle cx="-15.6" cy="15.6" r="3.6" fill="#d6006e" stroke="#20242f" stroke-width="1.2"/><circle cx="-22.0" cy="0.0" r="3.6" fill="#3a45d6" stroke="#20242f" stroke-width="1.2"/><circle cx="-15.6" cy="-15.6" r="3.6" fill="#f2c230" stroke="#20242f" stroke-width="1.2"/><circle cx="-0.0" cy="-22.0" r="3.6" fill="#d6006e" stroke="#20242f" stroke-width="1.2"/><circle cx="15.6" cy="-15.6" r="3.6" fill="#3a45d6" stroke="#20242f" stroke-width="1.2"/></g><circle cx="0" cy="-32" r="3" fill="#d6006e"/>',
    stall:'<path class="w" stroke-width="2.2" d="M-16 1V-20H16V1Z"/><path d="M-20-20 0-36 20-20Z" fill="#f2c230" stroke="#20242f" stroke-width="2" stroke-linejoin="round"/><path d="M-9-20-3-34 3-34 9-20Z" fill="#d6006e"/><path class="x" d="M-16-9H16M0-36V-43"/><path d="M0-44 8-41 0-38Z" fill="#3a45d6"/>'
  },
  rules:{
    FAIR:{sights:1,dark:1,weather:['sun','mixed'],once:true,wide:true,
      scene(x,{put,person,things}){put(x+12,things.ferris,{back:true});put(x+58,things.stall,{back:true});person(x+92,'balloons',{left:true});return 170}
    }
  }
});
