motif('Familie auf Rädern',{
  rules:{
    BIKEFAMILY:{people:1,weather:['sun','mixed'],once:true,group:true,
      scene(x,{behind}){for(const [i,size] of [1,.62,.55,.95].entries())behind('cyclist',98,size,i*46)}
    }
  }
});
