// Draws one living guppy on a canvas. You don't need to edit this file.
// Local space: the body runs from x = 50 (nose) to x = -50 (base of the tail), facing right.

const Guppy = (() => {
  const hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c || '') ? c : d;
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const fade = (c, a) => `rgba(${rgb(c).join()},${a})`;

  // Half-heights of the body from nose (0) to tail base (1)
  const P = [0, .05, .14, .28, .43, .6, .8, 1];
  const TOP = [1, 4.6, 8.4, 11, 11.6, 10, 7.4, 6];
  const BOT_M = [1, 4.2, 8.2, 11.6, 12, 9.6, 7, 6];
  const BOT_F = [1, 5, 10.5, 16.5, 18.5, 14, 8.6, 6.4];

  // Fixed speckle positions, so spots stay on the fin as it moves
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const SPOTS = [[-.8,.92],[-.45,.9],[-.1,.93],[.28,.9],[.65,.92],[.9,.8],[-.92,.72],[-.6,.7],[-.24,.72],[.1,.7],[.46,.71],[.75,.62],[-.78,.5],[-.38,.5],[0,.5],[.36,.48],[.7,.42],[-.5,.32],[.1,.3],[.5,.26]].map(([u, v]) => [u, v, 2.6 + rnd() * 2.4]);
  const SPECKS = Array.from({ length: 95 }, () => [rnd() * 1.9 - .95, .22 + rnd() * .75, .8 + rnd() * 1.1]);

  function draw(ctx, f, ph, female = false) {
    if (!f.short) return paint(ctx, f, ph, female);
    ctx.save(); ctx.scale(.74, 1.14); paint(ctx, f, ph, female); ctx.restore();   // short-bodied guppies
  }
  function paint(ctx, f, ph, female) {
    const base = hex(f.body, '#e2382c'), tailC = hex(f.tail, '#c4161f'), m = hex(f.marks, '#3a0a14');
    const c = female ? mix(base, '#cfc39a', .5) : base, t = tailC;
    const bend = x => { const k = (50 - x) / 100; return Math.sin(ph - k * 2.4) * 5.5 * k * k; };
    const bot = female ? BOT_F : BOT_M;
    ctx.lineCap = ctx.lineJoin = 'round';

    // Tail: rays fan out from the base, and a wave travels along them
    const L = female ? (f.short ? 50 : 40) : f.short ? 74 : 98, spread = (female ? .5 : .8) * (.9 + .1 * Math.cos(ph * .5)), y0 = bend(-49);
    const at = (u, v) => {
      const a = u * spread, r = L * v * (1 + (female ? -.05 : .16) * u * u + (v > .95 ? Math.sin(u * 19 + ph * .3) * .012 : 0));
      const wave = (Math.sin(ph - 2.4 - v * 2.5 - Math.abs(u) * .5) * 15 + Math.sin(ph * .55 + u * 3.2 - v * 3) * 6) * v * v * (female ? .35 : 1);
      return [-48 - r * Math.cos(a), y0 + r * Math.sin(a) + wave + u * 5 * (1 - v)];
    };
    const line = pts => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); };
    const ray = (u, a = 0, b = 1, n = 9) => Array.from({ length: n + 1 }, (_, i) => at(u, a + (b - a) * i / n));
    const edge = Array.from({ length: 41 }, (_, i) => at(-1 + i / 20, 1));
    line([...ray(-1), ...edge, ...ray(1).reverse()]); ctx.closePath();
    let g = ctx.createRadialGradient(-46, y0, 4, -50, y0, L * 1.2);
    g.addColorStop(0, fade(mix(c, t, .5), .95)); g.addColorStop(.25, fade(t, .95)); g.addColorStop(.72, fade(t, .86)); g.addColorStop(1, fade(mix(t, m, .45), .62));
    ctx.fillStyle = g; ctx.fill();
    const N = female ? 14 : 36;
    for (let i = 0; i <= N; i++) {
      const u = -1 + 2 * i / N;
      line(ray(u, .04, 1, 8)); ctx.lineWidth = i % 2 ? .5 : 1;
      ctx.strokeStyle = i % 2 ? fade(mix(t, '#ffffff', .6), .42) : fade(mix(t, m, .75), .34); ctx.stroke();
    }
    if (!female || f.pattern === 'grass') {
      ctx.fillStyle = fade(m, .88);
      const dots = f.pattern === 'spots' ? SPOTS : f.pattern === 'grass' ? SPECKS : [];
      for (const [u, v, r] of dots) { const [x, y] = at(u, v); ctx.beginPath(); ctx.ellipse(x, y, r * 1.35, r, u * -spread, 0, 7); ctx.fill(); }
      if (f.pattern === 'cobra') for (let j = 0; j < 8; j++) {
        ctx.lineWidth = 1.4 + j * .26; ctx.strokeStyle = fade(m, .85);
        line(Array.from({ length: 45 }, (_, i) => { const u = -.98 + i * 1.96 / 44; return at(u, .18 + j * .108 + .03 * Math.sin(u * (9 + j * 2) + j * 1.9)); })); ctx.stroke();
      }
    }
    line(edge); ctx.lineWidth = .9; ctx.strokeStyle = fade(mix(t, '#ffffff', .55), .55); ctx.stroke();

    // Softer fins: a row of rays from a line on the body to a waving tip line
    const fin = (x0, x1, yy, dx, dy, n, sway, alpha = .8) => {
      const b = [], e = [];
      for (let i = 0; i <= n; i++) {
        const k = i / n, x = x0 + (x1 - x0) * k, y = yy(x) + bend(x);
        b.push([x, y]);
        const q = Math.sin(ph - 1.6 - k * 1.2) * sway;
        e.push([x + dx * (.55 + .6 * k), y + dy * (1 - .55 * k * k) + q]);
      }
      const bow = (p, q) => [(p[0] + q[0]) / 2 + 3, (p[1] + q[1]) / 2 + dy * .16];
      ctx.beginPath(); ctx.moveTo(...b[0]); ctx.quadraticCurveTo(...bow(b[0], e[0]), ...e[0]);
      e.forEach(p => ctx.lineTo(...p)); ctx.quadraticCurveTo(...bow(b[n], e[n]), ...b[n]); ctx.closePath();
      ctx.fillStyle = fade(t, alpha); ctx.fill();
      ctx.lineWidth = .6; ctx.strokeStyle = fade(mix(t, '#ffffff', .6), .45);
      b.forEach((p, i) => { ctx.beginPath(); ctx.moveTo(...p); ctx.quadraticCurveTo(...bow(p, e[i]), ...e[i]); ctx.stroke(); });
    };
    fin(8, -20, () => -8, female ? -13 : -44, female ? -13 : -27, female ? 6 : 11, female ? 1 : 5);
    fin(-6, -18, () => female ? 11 : 7, female ? -9 : -20, female ? 10 : 17, 5, 2);
    fin(14, 7, () => female ? 14 : 9, -12, 11, 4, 1.5, .65);

    // Body
    const up = [], dn = [];
    P.forEach((p, i) => { const x = 50 - p * 100; up.push([x, bend(x) - TOP[i]]); dn.push([x, bend(x) + bot[i]]); });
    const outline = () => {
      const smooth = pts => { for (let i = 1; i < pts.length - 1; i++) ctx.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); ctx.lineTo(...pts[pts.length - 1]); };
      ctx.beginPath(); ctx.moveTo(...up[0]); smooth(up); ctx.lineTo(...dn[7]); smooth([...dn].reverse()); ctx.closePath();
    };
    outline();
    g = ctx.createLinearGradient(0, -13, 0, female ? 18 : 13);
    g.addColorStop(0, mix(c, '#05070f', .42)); g.addColorStop(.36, c); g.addColorStop(.62, mix(c, '#ffffff', .22)); g.addColorStop(1, mix(c, '#ffffff', .5));
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); outline(); ctx.clip();
    if (f.pattern === 'half') {
      g = ctx.createLinearGradient(6, 0, -10, 0); g.addColorStop(0, fade(m, 0)); g.addColorStop(1, fade(m, female ? .6 : .96));
      ctx.fillStyle = g; ctx.fillRect(-60, -30, 70, 60);
    } else if (f.pattern === 'cobra' && !female) {
      ctx.strokeStyle = fade(m, .72); ctx.lineWidth = 1.7;
      for (let x = 24; x > -50; x -= 6.5) { line(Array.from({ length: 9 }, (_, i) => [x + Math.sin(i * 1.5 + x) * 2.4, bend(x) - 13 + i * 3.3])); ctx.stroke(); }
    } else {
      // colour from the tail washes forward along the body
      g = ctx.createLinearGradient(-50, 0, 6, 0); g.addColorStop(0, fade(t, .8)); g.addColorStop(1, fade(t, 0));
      ctx.fillStyle = g; ctx.fillRect(-60, -30, 70, 60);
      if (f.pattern === 'spots' && !female) { ctx.fillStyle = fade(m, .7); for (const [x, y, r] of [[2, -2, 3.4], [-14, 3, 2.8], [-30, -1, 2.6]]) { ctx.beginPath(); ctx.arc(x, y + bend(x), r, 0, 7); ctx.fill(); } }
    }
    if (f.koi) { g = ctx.createLinearGradient(50, 0, 24, 0); g.addColorStop(0, fade(t, .95)); g.addColorStop(.45, fade(t, .8)); g.addColorStop(1, fade(t, 0)); ctx.fillStyle = g; ctx.fillRect(20, -30, 40, 60); }
    ctx.lineWidth = .5; ctx.strokeStyle = 'rgba(255,255,255,.17)';                         // scales
    for (let j = 0; j < 7; j++) for (let x = 22 - (j % 2) * 2.4; x > -48; x -= 4.8) { ctx.beginPath(); ctx.arc(x, bend(x) - 10 + j * 3.6, 2.5, 2, 4.3); ctx.stroke(); }
    ctx.globalCompositeOperation = 'lighter';                                              // shine along the side
    ctx.lineWidth = 3.6; ctx.strokeStyle = 'rgba(190,235,255,.2)';
    line(Array.from({ length: 13 }, (_, i) => { const x = 32 - i * 6.4; return [x, bend(x) - 4]; })); ctx.stroke();
    ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,.34)'; ctx.stroke();
    ctx.restore();

    // Head
    const ey = bend(38);
    ctx.lineWidth = .9; ctx.strokeStyle = fade(mix(c, '#05070f', .6), .5);
    ctx.beginPath(); ctx.arc(20, ey + 1, 9, -1, 1.15); ctx.stroke();
    const dot = (x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = col; ctx.fill(); };
    dot(38, ey - 1.6, 4.3, '#e9e2c4'); dot(38.4, ey - 1.6, 2.9, '#07080d'); dot(39.4, ey - 2.8, .95, '#fff');

    // Side fin, beating faster than the tail
    const s = f.ears ? 25 : 12, flap = Math.sin(ph * 2.1) * .3;
    ctx.save(); ctx.translate(17, ey + 4); ctx.rotate(2.75 + flap - .5);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(s * .4, -s * .62, s * 1.1, -s * .6, s * 1.15, 0); ctx.bezierCurveTo(s * 1.1, s * .5, s * .4, s * .34, 0, 0);
    ctx.fillStyle = fade(mix(f.ears ? t : c, '#ffffff', .25), f.ears ? .78 : .5); ctx.fill();
    ctx.lineWidth = .5; ctx.strokeStyle = 'rgba(255,255,255,.45)';
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(s * 1.08, i * s * .14); ctx.stroke(); }
    ctx.restore();
  }
  return { draw, hex, fade, mix };
})();
