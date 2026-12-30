// Arms up when the wave comes along.
// The wave goes along the way with the hero.
motif('La-Ola-Welle',{
  figures:{
    ola:{time:700,poses:[
      '0,-38 0,-30 0,-16 7,-38 10,-47 -7,-38 -10,-47 -2,-8 -4,0 2,-8 4,0',
      '0,-39 0,-31 0,-17 7,-39 8,-48.5 -7,-39 -8,-48.5 -2,-8 -4,0 2,-8 4,0'
    ]}
  },
  rules:{
    LAOLA:{people:1,once:true,
      scene(x,{person,figs}){for(let i=0;i<8;i++)person(x+i*18,'ola',{rest:figs.listen,busy:0,ola:true,back:true,size:[1,.92,1.04,.7,.96,1,.75,1][i]})}
    }
  }
});
