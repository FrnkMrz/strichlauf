// The running group, this time the other way.
motif('Laufgruppe',{
  rules:{
    TEAM:{people:2,once:true,group:true,
      scene(x,{person}){for(const [i,name] of ['jog','jogWoman','jog','jogWoman','jog'].entries())person(x+80+i*34,name,{v:-60,left:true,size:[1,.94,1.04,.88,1][i]})}
    }
  }
});
