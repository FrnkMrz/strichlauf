motif('Schach',{
  things:{
    chess:'<path class="x" stroke-width="2.6" d="M0-15V0M-7 0H7"/><path class="b" stroke-width="3" d="M-13-16H13"/><path d="M-10-18V-22M-5-18V-24M1-18V-21" stroke="#20242f" stroke-width="2.6" stroke-linecap="round"/><path d="M5-18V-24M10-18V-22" stroke="#d6006e" stroke-width="2.6" stroke-linecap="round"/>'
  },
  rules:{
    CHESS:{people:1,weather:['sun','mixed'],day:true,once:true,
      scene(x,{put,person,things}){person(x-22,'think');put(x,things.chess);person(x+22,'listen',{left:true})}
    }
  }
});
