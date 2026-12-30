motif('Pizza essen',{
  figures:{
    slice:{time:1500,poses:[
      '0,-34 0,-27 0,-13 6,-20 13,-21 -4,-20 -2,-14 -2,-6 -3,0 2,-6 3,0',
      '1,-33.5 0,-27 0,-13 6,-21 6,-31 -4,-20 -2,-14 -2,-6 -3,0 2,-6 3,0'
    ],
      air:'<g data-do="follow" data-j="4"><path d="M-3-4 11-2-1 5Z" fill="#f2c230" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3-4-1 5" stroke="#c58a4a" stroke-width="3" stroke-linecap="round"/><circle cx="2.5" cy="-.8" r="1.5" fill="#d6006e"/></g>'}
  },
  rules:{
    slice:{beside:'PIZZA',at:46,halt:true}
  }
});
