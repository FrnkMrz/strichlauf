motif('Traktorpanne',{
  things:{
    smoke:'<path class="a" stroke-width="2.6" data-do="pulse" data-p="0" d="M14-20q-5-5 0-10t0-10"/><path class="a" stroke-width="2.6" data-do="pulse" data-p=".4" d="M22-20q-5-5 0-10t0-12"/>'
  },
  rules:{
    BROKEN:{sights:1,weather:['sun','rain','mixed'],once:true,wide:true,
      scene(x,{put,person,things}){put(x+16,things.tractor);put(x+16,things.smoke);person(x-28,'farmer');return 120}
    }
  }
});
