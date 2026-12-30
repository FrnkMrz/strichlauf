motif('Zwei Musiker',{
  rules:{
    BAND:{people:1,once:true,
      scene(x,{person}){person(x-14,'drummer',{left:true});person(x+18,'trumpet',{left:true})}
    }
  }
});
