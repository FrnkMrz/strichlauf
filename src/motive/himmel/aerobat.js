// A glider that flies level and turns occasional wide-spaced loops.
motif('Kunstflug',{
  things:{
    aerobat:'<g data-do="along" data-t="11500" data-path="0 -26 -32 0|2800 0 -32 0|3150 5.5 -33.5 -30|3500 9.5 -37.5 -60|3850 11 -43 -90|4200 9.5 -48.5 -120|4550 5.5 -52.5 -150|4900 0 -54 -180|5250 -5.5 -52.5 -210|5600 -9.5 -48.5 -240|5950 -11 -43 -270|6300 -9.5 -37.5 -300|6650 -5.5 -33.5 -330|7000 0 -32 -360|9800 22 -32 -360|11500 -26 -32 -360"><path d="M-15 1Q-4-2 8-1.5 12-1 12 0 8 1.5-2 1.5L-15 1Z" fill="#8b90a0"/><path d="M2-.5-9 6H-5L6 0Z" fill="#c3c7d0"/><path d="M2-1-7-6H-4L6-1Z" fill="#c3c7d0"/><path d="M-15 1-17-4H-14L-11 .5Z" fill="#8b90a0"/></g>'
  },
  rules:{
    aerobat:{sky:30}
  }
});
