motif('Absperrung',{
  figures:{
    barrier:{time:820,poses:[
      '10,-49 6,-42 0,-30 13,-37 19,-33 -1,-41 -8,-38 12,-31 22,-29 -8,-27 -17,-29',
      '10,-47 6,-40 0,-28 13,-35 19,-31 -1,-39 -8,-36 12,-28 21,-23 -8,-25 -17,-26'
    ],
      floor:'<path d="M-15 1V-15M15 1V-15M-20 1H-10M10 1H20" stroke="#20242f" stroke-width="2.4" stroke-linecap="round"/><path d="M-20-17H20V-9H-20Z" fill="white"/><path d="M-20-9l6-8h7l-6 8ZM-6-9l6-8h7l-6 8ZM8-9l6-8h6v1l-5 7Z" fill="#d21f2b"/><path d="M-20-17H20V-9H-20Z" fill="none" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><circle data-do="pulse" data-p="0" cx="-15" cy="-19.5" r="2.6" fill="#f2c230" stroke="#20242f" stroke-width="1"/><circle data-do="pulse" data-p=".5" cx="15" cy="-19.5" r="2.6" fill="#f2c230" stroke="#20242f" stroke-width="1"/>'}
  },
  things:{
    barrier:'<path class="x" stroke-width="2.4" d="M-46-16H46M-46-6H46M-42-16V1M-14-16V1M14-16V1M42-16V1"/>'
  },
  rules:{
    barrier:{over:[-50,16]}
  }
});
