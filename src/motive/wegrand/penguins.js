motif('Pinguine',{
  things:{
    penguins:'<g transform="translate(-24 0) scale(1)"><g data-do="bob" data-p="0"><path d="M-7-2Q-9-22 0-24 9-22 7-2Z" fill="#20242f"/><path d="M-4-2Q-5-15 1-16 6-14 5-2Z" fill="white"/><circle cx="2" cy="-19" r="1.2" fill="white"/><path d="M5-19 10-17 5-16Z" fill="#f28c1e"/><path d="M-7-14-11-6" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/></g><path d="M-6 1H-1M2 1H7" stroke="#f28c1e" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(0 0) scale(0.8)"><g data-do="bob" data-p="0.3"><path d="M-7-2Q-9-22 0-24 9-22 7-2Z" fill="#20242f"/><path d="M-4-2Q-5-15 1-16 6-14 5-2Z" fill="white"/><circle cx="2" cy="-19" r="1.2" fill="white"/><path d="M5-19 10-17 5-16Z" fill="#f28c1e"/><path d="M-7-14-11-6" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/></g><path d="M-6 1H-1M2 1H7" stroke="#f28c1e" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(22 0) scale(1.1)"><g data-do="bob" data-p="0.6"><path d="M-7-2Q-9-22 0-24 9-22 7-2Z" fill="#20242f"/><path d="M-4-2Q-5-15 1-16 6-14 5-2Z" fill="white"/><circle cx="2" cy="-19" r="1.2" fill="white"/><path d="M5-19 10-17 5-16Z" fill="#f28c1e"/><path d="M-7-14-11-6" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/></g><path d="M-6 1H-1M2 1H7" stroke="#f28c1e" stroke-width="2.6" stroke-linecap="round"/></g>'
  },
  rules:{
    PENGUINS:{people:1,sights:1,weather:['winter'],group:true,slow:true,
      scene(x,{put,things}){put(x+20,things.penguins,{v:-7});return 90}
    }
  }
});
