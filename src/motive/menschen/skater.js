motif('Skater unterwegs',{
  rules:{
    SKATER:{people:1,weather:['sun','mixed'],moves:true,
      scene(x,{person,random,close}){random()<.6?person(close,'skate',{v:135}):person(x+90,'skate',{v:-70,left:true})}
    }
  }
});
