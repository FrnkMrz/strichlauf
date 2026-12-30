motif('Demonstration',{
  figures:{
    protest:{time:1100,poses:[
      '1,-34 0,-27 0,-13 5,-28 7,-36 -5,-21 -3,-15 5,-7 6,0 -3,-6 -7,0',
      '1,-34.5 0,-27 0,-13 5,-29 7,-38 -5,-21 -3,-15 -3,-6 -5,-1 4,-7 3,0'
    ],
      air:'<g data-do="follow" data-j="4"><path class="a" d="M0 4V-8"/><rect class="w" x="-9" y="-23" width="18" height="16" rx="2"/><path class="r" stroke-width="2.6" d="M0-20v6M0-10.5h0"/></g>'}
  },
  rules:{
    DEMO:{sights:1,weather:['sun','mixed'],once:true,wide:true,group:true,slow:true,
      scene(x,{person}){for(let i=0;i<4;i++)person(x+i*27,i===3?'drummer':'protest',{v:-13,left:true});return 150}
    }
  }
});
