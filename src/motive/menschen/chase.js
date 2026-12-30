motif('Kinder beim Wettlauf',{
  rules:{
    CHASE:{people:1,once:true,group:true,
      scene(x,{behind}){[0,26,48].forEach((back,i)=>behind(i%2?'jogWoman':'jog',96,.62,back))}
    }
  }
});
