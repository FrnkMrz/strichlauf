motif('Radrennen',{
  rules:{
    RACE:{people:1,weather:['sun','mixed'],once:true,group:true,
      scene(x,{behind}){for(let i=0;i<5;i++)behind('racer',190+i%2*8,1,i*48)}
    }
  }
});
