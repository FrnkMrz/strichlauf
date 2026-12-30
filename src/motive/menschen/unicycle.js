motif('Einrad',{
  figures:{
    unicycle:{time:700,poses:[
      '1,-44 0,-36 0,-22 9,-38 17,-41 -9,-34 -17,-31 6,-15 3,-4 4,-17 -3,-11',
      '-1,-44 0,-36 0,-22 9,-34 17,-31 -9,-38 -17,-41 4,-17 -3,-11 6,-15 3,-4'
    ],
      floor:'<circle cx="0" cy="-8" r="7.5" fill="white" stroke="#20242f" stroke-width="2.4"/><path data-do="spin" data-x="0" data-y="-8" data-r="7.5" d="M-6 0H6M0-6V6" stroke="#8b90a0" stroke-width="1.3"/><path d="M0-8V-20M-5-20H5" stroke="#d6006e" stroke-width="2.6" stroke-linecap="round"/>'}
  },
  rules:{
    UNICYCLE:{people:1,weather:['sun','mixed'],once:true,moves:true,
      scene(x,{behind}){behind('unicycle',104)}
    }
  }
});
