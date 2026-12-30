motif('Rückwärtsläufer',{
  rules:{
    BACKWARDS:{people:1,moves:true,
      scene(x,{person,close}){person(close,'jog',{v:86,left:true,reverse:true})}
    }
  }
});
