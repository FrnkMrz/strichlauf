motif('Regenschauer',{
  figures:{
    rain:{time:800,poses:[
      '4,-38 2,-30 0,-16 6,-22 12,-25 -5,-24 -2,-18 7,-10 4,-1 -3,-8 -11,-5',
      '4,-36 2,-28 0,-14 1,-21 7,-21 0,-21 5,-19 3,-7 1,0 3,-8 -5,-7',
      '4,-38 2,-30 0,-16 -5,-24 -2,-18 6,-22 12,-25 -3,-8 -11,-5 7,-10 4,-1',
      '4,-36 2,-28 0,-14 0,-21 5,-19 1,-21 7,-21 3,-8 -5,-7 3,-7 1,0'
    ],
      air:'<path class="l" data-do="fall" data-p="0.1" d="M-24-52l-2 6"/><path class="l" data-do="fall" data-p="0.55" d="M-15-54l-2 6"/><path class="l" data-do="fall" data-p="0.85" d="M-6-54l-2 6"/><path class="l" data-do="fall" data-p="0.3" d="M3-54l-2 6"/><path class="l" data-do="fall" data-p="0.7" d="M12-54l-2 6"/><path class="l" data-do="fall" data-p="0.05" d="M21-54l-2 6"/><path class="l" data-do="fall" data-p="0.45" d="M27-54l-2 6"/><path class="l" d="M-9 0l-4-4M9 0l4-4"/>'}
  },
  rules:{
    rain:{weather:['rain','mixed'],rush:4200}
  }
});
