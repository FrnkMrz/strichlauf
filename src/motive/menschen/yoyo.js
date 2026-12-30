// The yo-yo runs down its string and up again.
motif('Jo-Jo',{
  figures:{
    yoyo:{time:900,poses:[
      '0,-36.5 0,-29 0,-15 6,-23 12,-24 -5,-22 -4,-15 -2,-8 -4,0 2,-8 4,0',
      '0,-36.5 0,-29 0,-15 6,-24 12,-29 -5,-22 -4,-15 -2,-8 -4,0 2,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="4"><path data-do="yoyo" data-part="string" d="M0 0V1" stroke="#8b90a0" stroke-width="1.2" vector-effect="non-scaling-stroke"/><g data-do="yoyo"><circle cx="0" cy="0" r="4" fill="#d6006e" stroke="#20242f" stroke-width="1.3"/><circle cx="0" cy="0" r="1.4" fill="white"/></g></g>'}
  },
  rules:{
    yoyo:{people:2,weather:['sun','mixed'],day:true,once:true,faces:true}
  }
});
