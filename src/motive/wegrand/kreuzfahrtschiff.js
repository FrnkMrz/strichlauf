motif('Hafen mit Kreuzfahrtschiff',{
  things:{
    kreuzfahrtschiff:'<path d="M-66 1V-4H66V1Z" fill="#cfd8f7"/><path d="M-62-4H62L54-16H-58Z" fill="#20242f"/><path d="M-54-16V-30H50V-16ZM-44-30V-40H40V-30Z" fill="white" stroke="#20242f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-46-22H42M-36-35H32" fill="none" stroke="#3a45d6" stroke-width="2.6" stroke-dasharray="5 4"/><path d="M-18-40V-52H-6V-40ZM4-40V-52H16V-40Z" fill="#d21f2b" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle data-do="pulse" data-p="0" cx="-10" cy="-56" r="3" fill="#dfe2ea"/>'
  },
  rules:{
    KREUZFAHRTSCHIFF:{sights:1,once:true,wide:true,
      scene(x,{put,things}){put(x+66,things.kreuzfahrtschiff,{back:true,room:136});return 170}
    }
  }
});
