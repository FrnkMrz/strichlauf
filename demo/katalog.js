(() => {
  const host = document.getElementById('engineHost');
  const engine = strichlauf({ strip: host, calm: true });
  const {
    FIGS, poseAt, bodyPath, draw, animate, piece, line,
    REGIONS, WARM, WINTER, STREETS, HALF
  } = engine.inside;

  const landscapeSet = new Set([
    ...REGIONS.flat(), ...WARM.flat(), ...WINTER.flat(),
    ...STREETS, ...Object.keys(HALF)
  ]);
  landscapeSet.delete('CITY');

  const skySet = new Set([
    'glider', 'jet', 'heli', 'aerobat', 'aerobatRoll',
    'starship', 'falcon', 'catcher', 'capsule',
    'hotAir', 'plane', 'rainbow', 'ufo', 'cloud'
  ]);

  const skylineSet = new Set([
    'skyline', 'rothenberg', 'glatzenstein', 'schnaittach',
    'hohenstein', 'moritzberg', 'lauf', 'nuernberg'
  ]);
  const isSkyline = name => skylineSet.has(name) || /^sky[A-Z]/.test(name);

  const CATEGORIES = [
    { id: 'all', label: 'Alle' },
    { id: 'figure', label: 'Figuren' },
    { id: 'skyline', label: 'Skylines' },
    { id: 'landscape', label: 'Hintergründe' },
    { id: 'sky', label: 'Himmel & Raketen' },
    { id: 'thing', label: 'Orte & Dinge' }
  ];

  const items = [];
  for (const name of Object.keys(STORY_FIGURES)) {
    items.push({ name, kind: 'figure', category: 'figure', label: 'Figur' });
  }
  for (const name of Object.keys(STORY_THINGS)) {
    let category = 'thing';
    let label = 'Ding';
    if (skySet.has(name)) {
      category = 'sky';
      label = 'Himmel';
    } else if (isSkyline(name)) {
      category = 'skyline';
      label = 'Skyline';
    } else if (landscapeSet.has(name)) {
      category = 'landscape';
      label = 'Hintergrund';
    }
    items.push({ name, kind: 'thing', category, label });
  }

  const grid = document.getElementById('grid');
  const filtersEl = document.getElementById('filters');
  const searchEl = document.getElementById('search');
  const summaryEl = document.getElementById('summary');
  const toggleMotion = document.getElementById('toggleMotion');
  const toggleNight = document.getElementById('toggleNight');

  const visibleCards = new Set();
  const cards = [];

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const rec = entry.target._rec;
      if (!rec) continue;
      if (entry.isIntersecting) visibleCards.add(rec);
      else visibleCards.delete(rec);
    }
  }, { rootMargin: '200px' });

  const walkPose = poseAt(FIGS.walk, 0);

  function buildCard(item, index) {
    const card = document.createElement('article');
    card.className = index >= 24 ? 'card deferred' : 'card';
    card.dataset.category = item.category;
    card.dataset.name = item.name.toLowerCase();

    const canvas = document.createElement('div');
    canvas.className = 'canvas';

    const svg = piece('svg', { 'aria-hidden': 'true' });
    const g = piece('g', {});
    const extra = piece('g', {});
    let body = null;
    let head = null;
    let fig = null;

    if (item.kind === 'figure') {
      fig = FIGS[item.name];
      const joints = poseAt(fig, 0);
      body = line('#20242f', 3.6);
      body.setAttribute('d', bodyPath(joints));
      head = piece('circle', { r: 5, fill: '#d6006e', cx: joints[0][0], cy: joints[0][1] });
      draw(fig.floor + fig.air, extra);
      g.append(body, head, extra);
      animate(extra, joints, 0);
    } else {
      draw(STORY_THINGS[item.name], extra);
      g.append(extra);
      animate(extra, walkPose, 1200);
    }

    svg.append(g);
    canvas.append(svg);

    const meta = document.createElement('div');
    meta.className = 'meta';
    const code = document.createElement('code');
    code.textContent = item.name;
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.label;
    meta.append(code, badge);

    card.append(canvas, meta);
    grid.append(card);

    let box = { x: -30, y: -50, width: 60, height: 55 };
    try {
      const measured = g.getBBox();
      if (measured.width > 0 || measured.height > 0) box = measured;
    } catch (_) {
      // Fallback box if hidden
    }
    const padX = Math.max(8, Math.min(20, box.width * 0.12));
    const minX = Math.min(-32, box.x - padX);
    const maxX = Math.max(32, box.x + box.width + padX);
    const minY = Math.min(-62, box.y - 6);
    const maxY = Math.max(10, box.y + box.height + 6);
    svg.prepend(piece('path', {
      d: `M${minX.toFixed(1)} 1.5H${maxX.toFixed(1)}`,
      stroke: 'var(--ground,#c3c7d0)',
      'stroke-width': '1.6',
      'stroke-linecap': 'round'
    }));
    svg.setAttribute('viewBox', `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`);

    const rec = { item, card, fig, body, head, extra, svg };
    card._rec = rec;
    cards.push(rec);
    observer.observe(card);
  }

  items.forEach(buildCard);

  let activeCategory = 'all';
  const counts = Object.fromEntries(CATEGORIES.map(c => [c.id, 0]));
  for (const it of items) {
    counts.all++;
    counts[it.category]++;
  }

  const filterButtons = [];
  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = `${cat.label} (${counts[cat.id]})`;
    btn.setAttribute('aria-pressed', cat.id === activeCategory ? 'true' : 'false');
    btn.addEventListener('click', () => {
      activeCategory = cat.id;
      for (const b of filterButtons) b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      applyFilter();
    });
    filterButtons.push(btn);
    filtersEl.append(btn);
  }

  function applyFilter() {
    const q = searchEl.value.trim().toLowerCase();
    let shown = 0;
    for (const rec of cards) {
      const catOk = activeCategory === 'all' || rec.item.category === activeCategory;
      const qOk = !q || rec.card.dataset.name.includes(q) || rec.item.label.toLowerCase().includes(q);
      const match = catOk && qOk;
      rec.card.hidden = !match;
      if (match) shown++;
    }
    summaryEl.textContent = `${shown} von ${items.length} Motiven sichtbar`;
  }

  searchEl.addEventListener('input', applyFilter);
  applyFilter();

  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function syncMotionButton() {
    toggleMotion.setAttribute('aria-pressed', paused ? 'true' : 'false');
    toggleMotion.textContent = paused ? 'Abspielen' : 'Anhalten';
  }
  syncMotionButton();
  toggleMotion.addEventListener('click', () => {
    paused = !paused;
    syncMotionButton();
  });

  toggleNight.addEventListener('click', () => {
    const night = !document.body.classList.contains('night');
    document.body.classList.toggle('night', night);
    toggleNight.setAttribute('aria-pressed', night ? 'true' : 'false');
    toggleNight.textContent = night ? 'Tagansicht' : 'Nachtansicht';
  });

  let elapsed = 1200;
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(50, now - last);
    last = now;
    if (!paused) {
      elapsed += dt;
      for (const rec of visibleCards) {
        if (rec.card.hidden) continue;
        if (rec.fig) {
          const t = elapsed % rec.fig.time;
          const joints = poseAt(rec.fig, t);
          rec.body.setAttribute('d', bodyPath(joints));
          rec.head.setAttribute('cx', joints[0][0].toFixed(1));
          rec.head.setAttribute('cy', joints[0][1].toFixed(1));
          animate(rec.extra, joints, t);
        } else if (rec.extra.moving?.length) {
          animate(rec.extra, walkPose, elapsed % 12000);
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
