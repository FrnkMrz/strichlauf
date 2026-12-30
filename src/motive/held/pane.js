// Two of them carry a pane of glass across the way. Whoever is quick rolls through below it, whoever is not, does not.
// Whole until somebody runs through. Then the pieces fly and stay where they fall.
motif('Durch die Glasscheibe',{
  figures:{
    glazier:{time:900,poses:[
      '0,-37 0,-29 -2,-15 7,-30 13,-32 7,-19 13,-15 -4,-8 -7,0 3,-8 4,0',
      '0,-37.6 0,-29.6 -2,-15.6 7,-30.6 13,-32.6 7,-19.6 13,-15.6 -4,-8 -7,0 3,-8 4,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-5.4-1.2Q-5.6-7 0-7T5.4-1.2H9.5V.2H-5.4Z" fill="#3a45d6" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'},
    glazierGone:{time:520,poses:[
      '-1,-37 0,-29 0,-15 8,-24 13,-31 -8,-24 -13,-31 -3,-8 -5,0 3,-8 5,0',
      '1,-36 0,-28.4 0,-15 8,-25 14,-29 -8,-25 -14,-29 -3,-8 -5,0 3,-8 5,0'
    ],
      air:'<g data-do="follow" data-j="0"><path d="M-5.4-1.2Q-5.6-7 0-7T5.4-1.2H9.5V.2H-5.4Z" fill="#3a45d6" stroke="#20242f" stroke-width="1.2" stroke-linejoin="round"/></g>'},
    burst:{time:600,poses:[
      '7,-37 4,-29 0,-16 12,-30 13,-39 10,-27 15,-35 9,-14 8,-4 -5,-8 -14,-10',
      '7,-35 4,-27 0,-14 12,-28 13,-37 10,-25 15,-33 4,-7 0,0 4,-9 -6,-10',
      '7,-37 4,-29 0,-16 12,-30 13,-39 10,-27 15,-35 -5,-8 -14,-10 9,-14 8,-4',
      '7,-35 4,-27 0,-14 12,-28 13,-37 10,-25 15,-33 4,-9 -6,-10 4,-7 0,0'
    ]}
  },
  things:{
    pane:'<g data-do="during" data-a="-1" data-b="1"><path d="M-9-44 9-40V1L-9-3Z" fill="#cfe4fb" fill-opacity=".72" stroke="#6f86dd" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5-31 2-38M-5-24 5-34" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g><path data-do="shard" data-x="38" data-y="-36" data-r="300" d="M-4-3 4-4 1 4Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="27" data-y="-27" data-r="-240" d="M-3-4 4 0-3 4Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="48" data-y="-24" data-r="420" d="M-3-2 3-3 2 3Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="20" data-y="-40" data-r="200" d="M-4 0 2-4 4 3Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="-14" data-y="-34" data-r="-260" d="M-3-3 4-1-1 4Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="33" data-y="-14" data-r="350" d="M-3-2 3-1 0 3Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="-8" data-y="-20" data-r="180" d="M-2-3 3 0-2 3Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/><path data-do="shard" data-x="56" data-y="-33" data-r="-380" d="M-2-3 3-1 0 3Z" fill="#cfe4fb" stroke="#6f86dd" stroke-width="1" stroke-linejoin="round"/>'
  },
  rules:{
    pane:{shown:'PANE'}
  }
});
