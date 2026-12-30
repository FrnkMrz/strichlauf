motif('Zwei im Gespräch',{
  rules:{
    PAIR:{people:1,once:true,
      scene(x,{person}){person(x-16,'talk');person(x+16,'listen',{left:true})}
    }
  }
});
