motif('Staffel',{
  rules:{
    RELAY:{people:1,weather:['sun','rain','mixed'],day:true,once:true,group:true,moves:true,
      scene(x,{behind,BUILD}){for(let i=0;i<4;i++)behind('runNumber',106+i%2*4,BUILD[i],i*34)}
    }
  }
});
