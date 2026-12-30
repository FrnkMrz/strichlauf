motif('Gespenst',{
  things:{
    ghost:'<g data-do="bob"><path d="M-9-5V-26a9 9 0 0 1 18 0V-5l-3-3.5-3 3.5-3-3.5-3 3.5-3-3.5Z" fill="#f4f5ff" stroke="#8a93d8" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3.4" cy="-26" r="1.7" fill="#11152b"/><circle cx="3.4" cy="-26" r="1.7" fill="#11152b"/><ellipse cx="0" cy="-19.5" rx="2" ry="2.8" fill="#11152b"/></g>'
  },
  rules:{
    GHOST:{dark:1,once:true,moves:true,slow:true,
      scene(x,{put,things}){put(x+30,things.ghost,{v:-14});return 60}
    }
  }
});
