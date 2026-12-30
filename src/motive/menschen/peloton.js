motif('Radrennen, großes Feld',{
  rules:{
    PELOTON:{people:1,weather:['sun','mixed'],once:true,group:true,
      scene(x,{behind}){for(let i=0;i<13;i++)behind('racer',178+i%3*5,1,i*42)}
    }
  }
});
