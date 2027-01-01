const layout = () => {
  if(!slot) return;
  const hr = hero.getBoundingClientRect();
  const note = mq.matches ? $('.hero-note') : null;
  const r = (note || slot).getBoundingClientRect();
  const pad = mq.matches ? 8 : 16;
  const availW = Math.max(0, r.width - pad * 2);
  const availH = Math.max(0, r.height - pad * 2);
  const w = note ? Math.min(availW * 0.62, 210) : Math.min(availW, availH * 544 / 1070);
  const h = w * 1070 / 544;
  const offsetY = note ? Math.max(70, h * 0.36) : 0;

  visual.style.setProperty('--vx', (r.left - hr.left + r.width / 2).toFixed(1) + 'px');
  visual.style.setProperty('--vy', (r.top - hr.top + r.height / 2 + offsetY).toFixed(1) + 'px');
  visual.style.setProperty('--vw', w.toFixed(1) + 'px');
  visual.style.setProperty('--vh', h.toFixed(1) + 'px');
};
