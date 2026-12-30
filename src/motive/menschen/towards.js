motif('Noch ein Läufer entgegen',{
  rules:{
    TOWARDS:{people:1,moves:true,
      scene(x,{oncoming}){oncoming(x)}
    }
  }
});
