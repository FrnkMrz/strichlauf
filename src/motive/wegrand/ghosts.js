motif('Gespenstergruppe',{
  things:{
    ghosts:'<g data-do="bob"><g transform="translate(-26 -7) scale(.8)"><path d="M-9-5V-26a9 9 0 0 1 18 0V-5l-3-3.5-3 3.5-3-3.5-3 3.5-3-3.5Z" fill="#f4f5ff" stroke="#8a93d8" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3.4" cy="-26" r="1.7" fill="#11152b"/><circle cx="3.4" cy="-26" r="1.7" fill="#11152b"/><ellipse cx="0" cy="-19.5" rx="2" ry="2.8" fill="#11152b"/></g></g><g data-do="bob" transform="translate(0 0)"><path d="M-9-5V-26a9 9 0 0 1 18 0V-5l-3-3.5-3 3.5-3-3.5-3 3.5-3-3.5Z" fill="#f4f5ff" stroke="#8a93d8" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3.4" cy="-26" r="1.7" fill="#11152b"/><circle cx="3.4" cy="-26" r="1.7" fill="#11152b"/><ellipse cx="0" cy="-19.5" rx="2" ry="2.8" fill="#11152b"/></g><g transform="translate(24 -12) scale(.62)"><g data-do="bob"><path d="M-9-5V-26a9 9 0 0 1 18 0V-5l-3-3.5-3 3.5-3-3.5-3 3.5-3-3.5Z" fill="#f4f5ff" stroke="#8a93d8" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3.4" cy="-26" r="1.7" fill="#11152b"/><circle cx="3.4" cy="-26" r="1.7" fill="#11152b"/><ellipse cx="0" cy="-19.5" rx="2" ry="2.8" fill="#11152b"/></g></g>'
  },
  rules:{
    GHOSTS:{dark:1,once:true,group:true,slow:true,
      scene(x,{put,things}){put(x+20,things.ghosts,{v:-9,back:true});return 110}
    }
  }
});
