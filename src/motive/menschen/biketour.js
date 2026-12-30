motif('Radgruppe',{
  rules:{
    BIKETOUR:{people:1,weather:['sun','rain','mixed'],once:true,group:true,
      scene(x,{behind}){for(const [i,size] of [1,.94,1,.9,1,.96,.92].entries())behind(i%3===1?'racer':'cyclist',112+i%2*3,size,i*52)}
    }
  }
});
