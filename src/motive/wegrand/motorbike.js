// A motorcycle and a small scooter from Suhl, two strokes and all.
motif('Motorrad',{
  things:{
    motorbike:'<circle cx="-19" cy="-8.5" r="8.5" fill="white" stroke="#20242f" stroke-width="3.4"/><g data-do="spin" data-x="-19" data-r="8.5" data-y="-8.5"><path d="M-7.5 0H7.5M0-7.5V7.5" stroke="#8b90a0" stroke-width="1.1"/></g><circle cx="20" cy="-8.5" r="8.5" fill="white" stroke="#20242f" stroke-width="3.4"/><g data-do="spin" data-x="20" data-r="8.5" data-y="-8.5"><path d="M-7.5 0H7.5M0-7.5V7.5" stroke="#8b90a0" stroke-width="1.1"/></g><path d="M20-8.5 12-27 8-29M-19-8.5-4-12" fill="none" stroke="#20242f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-24-21-10-21-6-24Q4-29 11-24L8-16 2-9H-8L-11-16-23-18Z" fill="#d6006e" stroke="#20242f" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6-7H-24" fill="none" stroke="#8b90a0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9-23-1-38M-9-23 1-19-3-9M-1-36 5-30 10-28" fill="none" stroke="#20242f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="3" cy="-44" r="5.8" fill="#3a45d6" stroke="#20242f" stroke-width="1.4"/><path d="M3-46H9V-42H4Z" fill="#cfd8f7" stroke="#20242f" stroke-width="1"/><path d="M-32-25H-44M-30-15H-46M-34-6H-42" fill="none" stroke="#8b90a0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  rules:{
    motorbike:{sights:2,dark:1,weather:['sun','rain','mixed'],once:true,drive:235}
  }
});
