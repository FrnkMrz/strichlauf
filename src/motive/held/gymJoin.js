// Hero stops briefly to join a roadside park workout group for a few reps.
motif('Gymnastik mitmachen',{
  things:{
    gymMat:'<path d="M-38 1L-33-4H33L38 1Z" fill="#2aa198" stroke="#20242f" stroke-width="1.5" stroke-linejoin="round"/><path d="M-28-1.5H28" fill="none" stroke="white" stroke-width="1.2" opacity=".7"/>'
  },
  rules:{
    GYMJOIN:{halt:true,weather:['sun','mixed']}
  }
});
