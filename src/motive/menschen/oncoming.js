motif('Entgegenkommender Läufer',{
  rules:{
    ONCOMING:{people:1,moves:true,
      scene(x,{oncoming}){oncoming(x)}
    }
  }
});
