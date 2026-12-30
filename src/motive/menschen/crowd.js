motif('Zuschauer am Zaun',{
  rules:{
    CROWD:{once:true,
      scene(x,{put,person,random,things}){
        put(x+30,things.barrier,{crowd:true});
        for(const [i,name] of ['clap','sign','bell'].entries())person(x+4+i*26,name,{left:i>0,size:i===1&&random()<.5?.75:1,crowd:true});
      }
    }
  }
});
