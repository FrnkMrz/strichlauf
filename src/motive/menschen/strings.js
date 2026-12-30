motif('Streicher',{
  figures:{
    violin:{time:1100,poses:[
      '1,-37 0,-29 0,-15 8,-24 17,-29 5,-22 6,-29 -3,-8 -5,0 3,-8 5,0',
      '2,-36.5 0,-29 0,-15 8,-24 17,-29 8,-21 13,-23 -3,-8 -5,0 3,-8 5,0'
    ],
      air:'<g data-do="follow" data-j="1"><path d="M2 0Q5-4 8-1 10-3 12-1 14 2 11 4 7 6 3 4 0 3 2 0Z" fill="#b5562a" stroke="#20242f" stroke-width="1.2"/><path d="M12 1 20-1" stroke="#20242f" stroke-width="1.8" stroke-linecap="round"/></g><g data-do="follow" data-j="6"><path d="M-3-7 5 11" stroke="#8b90a0" stroke-width="1.5" stroke-linecap="round"/></g>'},
    bass:{time:1500,poses:[
      '1,-38 0,-30 0,-15 7,-33 13,-37 5,-21 9,-13 -3,-8 -5,0 3,-8 5,0',
      '2,-37 0,-30 0,-15 7,-31 13,-33 7,-20 16,-13 -3,-8 -5,0 3,-8 5,0'
    ],
      floor:'<path d="M12-1Q3-1 4-9 5-14 8-15 4-19 7-24 10-27 14-27 18-27 20-24 23-19 19-15 23-14 23-9 23-1 14-1Z" fill="#b5562a" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M13.5-8V-46M11-46H16" stroke="#20242f" stroke-width="2.2" stroke-linecap="round"/><path d="M13.5-1V2" stroke="#20242f" stroke-width="1.5"/>',
      air:'<g data-do="follow" data-j="6"><path d="M-9 0H9" stroke="#8b90a0" stroke-width="1.6" stroke-linecap="round"/></g>'}
  },
  rules:{
    STRINGS:{people:1,weather:['sun','mixed'],once:true,
      scene(x,{person}){for(const [i,name] of ['violin','violin','bass'].entries())person(x+i*31,name,{left:true,size:[.94,1,1][i]})}
    }
  }
});
