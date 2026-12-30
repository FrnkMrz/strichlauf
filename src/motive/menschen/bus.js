motif('Bushaltestelle',{
  things:{
    bus:'<g transform="translate(-14 0)"><path d="M0 1V-44" stroke="#20242f" stroke-width="2.4" stroke-linecap="round"/><circle cx="0" cy="-45" r="8" fill="#f2c230" stroke="#1f7a4d" stroke-width="2.4"/><path d="M-3-49V-41M3-49V-41M-3-45H3" stroke="#1f7a4d" stroke-width="2" stroke-linecap="round"/><path d="M-5-33H5V-24H-5Z" fill="white" stroke="#20242f" stroke-width="1.4"/><path d="M-3-30H3M-3-27H2" stroke="#20242f" stroke-width="1"/></g>'
  },
  rules:{
    BUS:{people:1,once:true,
      scene(x,{put,person,things}){put(x-4,things.bus);person(x+18,'phone',{left:true})}
    }
  }
});
