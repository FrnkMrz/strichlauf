motif('Trompetengruppe',{
  rules:{
    BRASS:{people:1,once:true,
      scene(x,{person}){for(let i=0;i<3;i++)person(x+i*30,'trumpet',{left:true,size:[1,.9,1.04][i]})}
    }
  }
});
