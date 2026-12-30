motif('Weihnachtsbaum',{
  things:{
    xmas:'<path d="M-3 1V-9H3V1Z" fill="#8a5a33" stroke="#20242f" stroke-width="1.6"/><path d="M0 -27L20 -7Q10 -4 0 -5T-20 -7Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -37L16 -20Q8 -17 0 -18T-16 -20Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -48L11 -32Q5.5 -29 0 -30T-11 -32Z" fill="#2f7d4f" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-15-11Q-2-5 13-14M-11-24Q0-18 10-26M-7-35Q0-31 6-37" fill="none" stroke="#f2c230" stroke-width="1.5"/><circle cx="-12" cy="-10.5" r="2.1" fill="#d6006e"/><circle cx="0" cy="-8.5" r="2.1" fill="#3640d6"/><circle cx="9" cy="-12" r="2.1" fill="#f2c230"/><circle cx="-6" cy="-22" r="2.1" fill="#f2c230"/><circle cx="5" cy="-22.5" r="2.1" fill="#d6006e"/><circle cx="-1" cy="-33" r="2.1" fill="#3640d6"/><g data-do="pulse" data-p="0"><circle cx="-6" cy="-13" r="2.1" fill="#fff3b0"/><circle cx="9" cy="-24" r="2.1" fill="#fff3b0"/><circle cx="3" cy="-37" r="2.1" fill="#fff3b0"/></g><g data-do="pulse" data-p=".5"><circle cx="5" cy="-15" r="2.1" fill="#fff3b0"/><circle cx="-10" cy="-24" r="2.1" fill="#fff3b0"/><circle cx="-4" cy="-38" r="2.1" fill="#fff3b0"/></g><path d="M0-56 1.9-51.5 6.7-51.2 3-48.1 4.2-43.5 0-46 -4.2-43.5 -3-48.1 -6.7-51.2 -1.9-51.5Z" fill="#f2c230" stroke="#20242f" stroke-width="1.1" stroke-linejoin="round"/><path d="M14 1V-7H24V1Z" fill="#d6006e" stroke="#20242f" stroke-width="1.5"/><path d="M19 1V-7M19-7q-5-5-5-1M19-7q5-5 5-1" fill="none" stroke="white" stroke-width="1.5"/><path d="M-26 1V-6H-15V1Z" fill="#3640d6" stroke="#20242f" stroke-width="1.5"/><path d="M-20.5 1V-6M-26-2.5H-15" stroke="#f2c230" stroke-width="1.5"/>'
  },
  rules:{
    XMAS:{sights:1,weather:['winter'],once:true,
      scene(x,{put,things}){put(x+8,things.xmas);return 80}
    }
  }
});
