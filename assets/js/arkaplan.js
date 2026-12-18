// Arka plan: yavaş hareket eden veri düğümleri, aralarında akan paketler ve ekranı yatay tarayan bir EKG çizgisi.
(() => {
  const tuval = document.getElementById('arkaplan');
  const c = tuval.getContext('2d');
  // Hareketi azalt ayarında arka plan durmaz, yarı hızda akar.
  const hiz = matchMedia('(prefers-reduced-motion: reduce)').matches ? .5 : 1;
  const azHareket = false;
  let g = 0, y = 0, oran = 1, dugumler = [], paketler = [], fare = { x: -9999, y: -9999 };
  let ekgX = 0, ekgIz = [], calisiyor = true, son = 0;

  function boyutla() {
    oran = Math.min(window.devicePixelRatio || 1, 2);
    g = innerWidth; y = innerHeight;
    tuval.width = g * oran; tuval.height = y * oran;
    c.setTransform(oran, 0, 0, oran, 0, 0);
    const adet = Math.round(Math.min(70, Math.max(28, (g * y) / 26000)));
    dugumler = Array.from({ length: adet }, () => ({
      x: Math.random() * g, y: Math.random() * y,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      r: Math.random() * 1.6 + .8, ana: Math.random() < .12,
    }));
    ekgIz = [];
  }

  // EKG dalga biçimi: 0..1 arası faz için dikey sapma
  function ekgDalga(f) {
    if (f < .08) return Math.sin(f / .08 * Math.PI) * -6;          // P
    if (f < .14) return 0;
    if (f < .16) return 8;                                          // Q
    if (f < .19) return -46;                                        // R
    if (f < .22) return 18;                                         // S
    if (f < .34) return 0;
    if (f < .46) return Math.sin((f - .34) / .12 * Math.PI) * -12;  // T
    return 0;
  }

  function ciz(t) {
    const dt = Math.min(48, t - son || 16) * hiz; son = t;
    c.clearRect(0, 0, g, y);
    const esik = Math.min(170, g / 7);

    // düğümler ve bağlantılar
    for (const d of dugumler) {
      if (!azHareket) {
        d.x += d.vx * dt / 16; d.y += d.vy * dt / 16;
        if (d.x < -20) d.x = g + 20; if (d.x > g + 20) d.x = -20;
        if (d.y < -20) d.y = y + 20; if (d.y > y + 20) d.y = -20;
        const fx = d.x - fare.x, fy = d.y - fare.y, fu = Math.hypot(fx, fy);
        if (fu < 140 && fu > 0) { d.x += fx / fu * .6; d.y += fy / fu * .6; }
      }
    }
    for (let i = 0; i < dugumler.length; i++) {
      const a = dugumler[i];
      for (let j = i + 1; j < dugumler.length; j++) {
        const b = dugumler[j];
        const u = Math.hypot(a.x - b.x, a.y - b.y);
        if (u < esik) {
          c.strokeStyle = `rgba(34, 211, 238, ${(1 - u / esik) * .16})`;
          c.lineWidth = 1;
          c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
          if (!azHareket && paketler.length < 14 && Math.random() < .0009) paketler.push({ a, b, p: 0, h: Math.random() < .25 ? 'amber' : 'cyan' });
        }
      }
    }
    for (const d of dugumler) {
      c.fillStyle = d.ana ? 'rgba(16, 185, 129, .85)' : 'rgba(148, 197, 230, .55)';
      c.beginPath(); c.arc(d.x, d.y, d.ana ? d.r + 1 : d.r, 0, Math.PI * 2); c.fill();
      if (d.ana) { c.strokeStyle = 'rgba(16,185,129,.25)'; c.beginPath(); c.arc(d.x, d.y, d.r + 5 + Math.sin(t / 500 + d.x) * 2, 0, Math.PI * 2); c.stroke(); }
    }

    // düğümler arasında akan veri paketleri
    paketler = paketler.filter((k) => k.p <= 1);
    for (const k of paketler) {
      k.p += dt / 1400;
      const px = k.a.x + (k.b.x - k.a.x) * k.p, py = k.a.y + (k.b.y - k.a.y) * k.p;
      const renk = k.h === 'amber' ? '245, 158, 11' : '34, 211, 238';
      const gr = c.createRadialGradient(px, py, 0, px, py, 7);
      gr.addColorStop(0, `rgba(${renk}, .95)`); gr.addColorStop(1, `rgba(${renk}, 0)`);
      c.fillStyle = gr; c.beginPath(); c.arc(px, py, 7, 0, Math.PI * 2); c.fill();
    }

    // EKG tarama çizgisi (ekranın alt üçte birinde)
    const taban = y * .78;
    if (!azHareket) {
      ekgX += dt * .19;
      if (ekgX > g + 40) { ekgX = 0; ekgIz = []; }
      const faz = (ekgX % 260) / 260;
      ekgIz.push({ x: ekgX, y: taban + ekgDalga(faz) });
      if (ekgIz.length > 340) ekgIz.shift();
    }
    if (ekgIz.length > 1) {
      for (let i = 1; i < ekgIz.length; i++) {
        const al = i / ekgIz.length;
        c.strokeStyle = `rgba(34, 211, 238, ${al * .5})`;
        c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(ekgIz[i - 1].x, ekgIz[i - 1].y); c.lineTo(ekgIz[i].x, ekgIz[i].y); c.stroke();
      }
      const bas = ekgIz[ekgIz.length - 1];
      const gr = c.createRadialGradient(bas.x, bas.y, 0, bas.x, bas.y, 18);
      gr.addColorStop(0, 'rgba(165, 243, 252, .9)'); gr.addColorStop(1, 'rgba(34, 211, 238, 0)');
      c.fillStyle = gr; c.beginPath(); c.arc(bas.x, bas.y, 18, 0, Math.PI * 2); c.fill();
    }

    if (calisiyor && !azHareket) requestAnimationFrame(ciz);
  }

  addEventListener('resize', () => { boyutla(); if (azHareket) ciz(0); });
  addEventListener('pointermove', (e) => {
    fare.x = e.clientX; fare.y = e.clientY;
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    const onceki = calisiyor; calisiyor = !document.hidden;
    if (calisiyor && !onceki) { son = performance.now(); requestAnimationFrame(ciz); }
  });

  boyutla();
  requestAnimationFrame(ciz);
})();
