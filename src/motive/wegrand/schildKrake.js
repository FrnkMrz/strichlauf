// A road sign: a tentacle has hold of the post.
motif('Schild: Krake greift zu',{
  things:{
    schildKrake:'<path class="x" stroke-width="2.6" d="M0 1V-22"/><circle cy="-40" r="18.5" fill="#fdfdfd" stroke="#d21f2b" stroke-width="3.6"/><g transform="translate(0 -40)"><path d="M-8 1Q-9-11 0-11T8 1Z" fill="#d6006e"/><circle cx="-3" cy="-3" r="2" fill="#fdfdfd"/><circle cx="3" cy="-3" r="2" fill="#fdfdfd"/><circle cx="-2.5" cy="-3" r="1" fill="#1c2030"/><circle cx="3.5" cy="-3" r="1" fill="#1c2030"/><path d="M-7 1Q-8 8-13 5M-3 1Q-3 9-7 10M3 1Q3 9 7 10M7 1Q8 8 13 5" fill="none" stroke="#d6006e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M4-21Q9-15 0-13-8-11 0-7 9-3 3 0" fill="none" stroke="#d6006e" stroke-width="3" stroke-linecap="round"/>'
  },
  rules:{schildKrake:{sights:1,dark:1}}
});
