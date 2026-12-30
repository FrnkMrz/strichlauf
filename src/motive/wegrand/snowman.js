motif('Schneemann',{
  things:{
    snowman:'<circle class="w" cx="0" cy="-8" r="9"/><circle class="w" cx="0" cy="-22" r="6.5"/><circle class="w" cx="0" cy="-32" r="5"/><path class="f" d="M-6-36H6V-38H4V-45H-4V-38H-6Z"/><path d="M1-32 9-31 1-30Z" fill="#d6006e"/><path class="x" d="M-6-23-14-28M6-23 14-29"/><circle class="f" cx="0" cy="-23" r="1"/><circle class="f" cx="0" cy="-8" r="1.2"/>'
  },
  rules:{
    SNOWMAN:{sights:1,weather:['winter'],once:true,
      scene(x,{put,things}){put(x,things.snowman);return 60}
    }
  }
});
