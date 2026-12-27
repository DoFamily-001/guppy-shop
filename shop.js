// Runs the page: the tank, the shop list and the order. You don't need to edit this file.
{
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const from = f => Math.min(...f.options.map(o => o.price ?? Infinity));   // Infinity means no price is set yet
const cost = p => p == null || p === Infinity ? 'Ask for price' : money(p);
const fromText = f => { const p = from(f); return p === Infinity ? 'Ask for price' : (f.options.length > 1 ? 'From ' : '') + money(p); };

/* ---------- Words ---------- */
document.title = `${SITE.name}: ${SITE.title}`; $('title').textContent = SITE.title;
$('brand').textContent = SITE.name; $('intro').textContent = SITE.intro;
$('notice').textContent = SITE.notice; $('notice').hidden = !SITE.notice;
$('note').hidden = !SITE.sample; $('area').textContent = SITE.area ? `Based in ${SITE.area}` : '';
for (const [k, v] of SITE.care) { const d = el('div'); d.append(el('h3', '', k), el('p', '', v)); $('tips').append(d); }
for (const [k, v] of SITE.questions) { const d = el('details'); d.append(el('summary', '', k), el('p', '', v)); $('faq').append(d); }

const contact = (text, subject, verb) => {
  const q = encodeURIComponent(text), out = [];
  const add = (t, h) => { const a = el('a', 'btn', t); a.href = h; out.push(a); };
  if (SITE.phone) add(`${verb} ${SITE.phone}`, `sms:${SITE.phone.replace(/[^+0-9]/g, '')}?&body=${q}`);
  if (SITE.email) add(`Email ${SITE.email}`, `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${q}`);
  if (SITE.messenger) {
        add(verb === 'Text' ? 'Message on Facebook' : 'Copy order and open Messenger', SITE.sample ? 'https://www.facebook.com/' : `https://m.me/${encodeURIComponent(SITE.messenger)}`);
    const a = out[out.length - 1]; a.target = '_blank'; a.rel = 'noopener';
    if (verb !== 'Text') a.onclick = () => { try { navigator.clipboard.writeText(text).catch(() => {}); } catch {} };   // Messenger can't be pre-filled, so buyers paste
  }
  return { out, add };
};
{
  const { out, add } = contact('Hi, I have a question about your guppies.', 'Guppies', 'Text');
  if (SITE.instagram) { const u = SITE.instagram.replace(/^@/, ''); add(`Instagram @${u}`, `https://instagram.com/${encodeURIComponent(u)}`); }
  if (SITE.facebook) { add('See more on Facebook', SITE.facebook); const a = out[out.length - 1]; a.target = '_blank'; a.rel = 'noopener'; }
  $('ways').append(...out);
}

/* ---------- Order ---------- */
let order = {}, how = SITE.pickup ? 'pickup' : 'post';
try { order = JSON.parse(localStorage.getItem('guppy-order')) || {}; } catch {}
const key = (f, o) => f.name + '|' + o.label;
const lines = () => FISH.flatMap(f => f.options.map(o => ({ f, o, k: key(f, o), n: order[key(f, o)] || 0 }))).filter(l => l.n > 0 && l.f.stock > 0);
const used = f => lines().filter(l => l.f === f).reduce((s, l) => s + l.n, 0);
const total = ls => ls.some(l => l.o.price == null) ? 'To be confirmed' : money(ls.reduce((s, l) => s + l.n * l.o.price, 0));
const message = () => {
  const ls = lines(), pc = $('postcode').value.trim();
  return ['Hi, I\'d like to order:', ...ls.map(l => `${l.n} x ${l.f.name}, ${l.o.label.toLowerCase()} (${l.o.price == null ? 'price please' : money(l.n * l.o.price)})`),
    ...(ls.some(l => l.o.price == null) ? [] : [`Total: ${total(ls)}${how === 'post' ? ' plus postage' : ''}`]), how === 'post' ? `Australia Post${pc ? ' to ' + pc : ''}` : 'Pickup'].join('\n');
};
const links = () => $('sendWays').replaceChildren(...contact(message(), 'Guppy order', 'Text order to').out);
const paint = () => {
  try { localStorage.setItem('guppy-order', JSON.stringify(order)); } catch {}
  const ls = lines(), count = ls.reduce((s, l) => s + l.n, 0);
  $('openOrder').textContent = `Your order (${count})`;
  $('empty').hidden = count > 0; $('rest').hidden = !count;
  $('total').textContent = total(ls);
  $('lines').replaceChildren(...ls.map(l => {
    const d = el('div', 'ln'), q = el('div', 'qty');
    const step = (t, by, label, off) => { const b = el('button', '', t); b.type = 'button'; b.disabled = off; b.setAttribute('aria-label', `${label} ${l.f.name} ${l.o.label}`); b.onclick = () => { order[l.k] = l.n + by; paint(); }; return b; };
    q.append(step('−', -1, 'Remove one', false), el('span', '', l.n), step('+', 1, 'Add one', used(l.f) >= l.f.stock));
    d.append(el('b', '', l.f.name), el('b', '', l.o.price == null ? '' : money(l.n * l.o.price)), el('small', '', `${l.o.label}, ${cost(l.o.price).toLowerCase()}`), el('span'), q);
    return d;
  }));
  $('lp').hidden = !SITE.pickup; $('le').hidden = !SITE.post; $('hp').checked = how === 'pickup'; $('he').checked = how === 'post';
  $('postcode').hidden = how !== 'post';
  links(); refresh.forEach(r => r());
};
const refresh = [];
$('openOrder').onclick = () => $('order').showModal();
$('close').onclick = () => $('order').close();
$('order').onclick = e => { if (e.target === $('order')) $('order').close(); };
$('how').onchange = e => { if (e.target.name === 'how') { how = e.target.value; paint(); } };
$('postcode').oninput = links;
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(message()); $('copy').textContent = 'Order copied'; } catch { $('copy').textContent = 'Could not copy. Use text or email.'; }
  setTimeout(() => $('copy').textContent = 'Copy order', 2500);
};

/* ---------- Shop list ---------- */
const moving = [];   // every small drawing that swims
const slug = (f, i) => f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'guppy-' + (i + 1);
const people = o => { const p = (n, w) => n ? `${n} ${w}${n > 1 ? 's' : ''}` : ''; return [p(o.male, 'male'), p(o.female, 'female')].filter(Boolean).join(', '); };
const cards = FISH.map((f, i) => {
  const gone = !(f.stock > 0), s = el('article', gone ? 'one gone' : 'one'); s.id = slug(f, i);
  const card = { f, s, i, pick: f.options[0], seen: false, ph: i * 1.7 };
  const pic = el('div', 'pic');
  const useCanvas = () => { const c = card.canvas = el('canvas'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Drawing of ${f.name} guppies`); pic.prepend(c); moving.push(card); eye.observe(c); };
  if (f.photo) { const img = el('img'); img.alt = `${f.name} guppy`; img.loading = 'lazy'; img.onerror = () => { img.remove(); useCanvas(); }; img.src = 'photos/' + encodeURIComponent(f.photo); pic.append(img); }
  const flag = gone ? 'Sold out' : f.stock <= 2 ? `Only ${f.stock} left` : f.options.some(o => o.was) ? 'On sale' : '';
  if (flag) pic.append(el('span', 'flag', flag));
  const row = el('div', 'row'), price = el('span', 'price'); row.append(el('h3', '', f.name), price);
  const showPrice = () => { price.replaceChildren(); if (card.pick.was) price.append(el('del', '', money(card.pick.was))); price.append(cost(card.pick.price)); };
  const opts = el('fieldset', 'opts'); opts.append(el('legend', '', `${f.name} options`));
  f.options.forEach((o, j) => {
    const l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'opt' + i; r.checked = !j; r.disabled = gone;
    r.onchange = () => { card.pick = o; showPrice(); card.dirty = true; };
    const who = people(o), same = f.options.length === 1 && !o.male;
    l.append(r, el('span', '', same || !who ? o.label : `${o.label} (${who})`), el('b', '', o.price == null ? '' : money(o.price))); opts.append(l);
  });
  const btn = el('button', gone ? 'btn quiet' : 'btn'); btn.type = 'button';
  let said = 0;
  const label = () => { if (gone) { btn.textContent = 'Ask when more arrive'; return; } const full = used(f) >= f.stock; btn.disabled = full; btn.style.opacity = full ? .55 : ''; btn.textContent = full ? 'All of them are in your order' : said ? 'Added' : 'Add to order'; };
  btn.onclick = () => {
    if (gone) { location.hash = '#contact'; const { out } = contact(`Hi, please let me know when you have more ${f.name} guppies.`, `More ${f.name}`, 'Text'); $('ways').replaceChildren(...out); return; }
    const k = key(f, card.pick); order[k] = (order[k] || 0) + 1; clearTimeout(said); said = setTimeout(() => { said = 0; label(); }, 1400); paint();
  };
  refresh.push(label); showPrice();
  s.append(pic, row, el('p', 'about', f.about), opts, btn);
  card.start = () => { if (!f.photo) useCanvas(); };
  return card;
});
const arrange = () => {
  const q = $('find').value.trim().toLowerCase(), by = $('sort').value;
  const on = cards.filter(c => (!q || (c.f.name + ' ' + c.f.about).toLowerCase().includes(q)) && (!$('instock').checked || c.f.stock > 0));
  on.sort((a, b) => by === 'low' ? from(a.f) - from(b.f) : by === 'high' ? from(b.f) - from(a.f) : by === 'name' ? a.f.name.localeCompare(b.f.name) : a.i - b.i);
  $('list').replaceChildren(...on.map(c => c.s)); $('none').hidden = on.length > 0;
};
$('find').oninput = $('sort').onchange = $('instock').onchange = arrange;

/* ---------- Drawing helpers ---------- */
const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return [x, w, h]; };
const drawCard = card => {
  const [x, w, h] = fit(card.canvas), f = card.f, o = card.pick, tint = Guppy.hex(f.tail, '#2447e0');
  x.fillStyle = '#03060f'; x.fillRect(0, 0, w, h);
  let g = x.createRadialGradient(w * .5, h * -.1, 10, w * .5, h * .1, w * .95); g.addColorStop(0, Guppy.fade(Guppy.mix(tint, '#6fb4ff', .6), .34)); g.addColorStop(1, 'rgba(3,6,15,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const put = (px, py, s, face, female, off) => { x.save(); x.translate(w * px, h * py + Math.sin(card.ph * .3 + off) * 4); x.scale(face * s * w / 330, s * w / 330); x.rotate(-.06); Guppy.draw(x, f, card.ph + off, female); x.restore(); };
  if (o.male) { if (o.female > 1) put(.24, .26, .72, 1, true, 2.2); if (o.female) put(.72, .81, .9, -1, true, 4); put(.62, o.female ? .46 : .5, 1.34, 1, false, 0); }
  else { put(.6, .28, 1.15, 1, true, 0); put(.36, .54, 1.25, -1, true, 2); put(.66, .78, 1.1, 1, true, 4); }
};
const eye = new IntersectionObserver(es => es.forEach(e => { const c = moving.find(c => c.canvas === e.target); if (c) { c.seen = e.isIntersecting; c.dirty = true; } }), { rootMargin: '80px' });

/* ---------- The tank ---------- */
const water = $('water'), tag = $('tag');
let W = 0, H = 0, back = null, flakes = [], hover = null, pinned = null, pinTime = 0, tankSeen = true;
const live = FISH.filter(f => f.stock > 0);
const DEPTH = [1, .78, .92, .6, .7, .52, .84, .46];
const shoal = live.length ? Array.from({ length: clamp(live.length + 3, 9, 11) }, (_, i) => {
  const f = live[i % live.length], few = live.length < 4, z = DEPTH[i % DEPTH.length] * (!few && i >= live.length ? .62 : 1);
  return { f, i, z, female: (few ? i % 3 === 1 : i >= live.length) || f.options.every(o => !o.male), x: (i * .381 + .56) % 1, y: .14 + (i * .29) % .5, vx: i % 2 ? -20 : 20, vy: 0, face: i % 2 ? -1 : 1, ph: i * 2, wait: 0, tx: 0, ty: 0 };
}).sort((a, b) => a.z - b.z) : [];
const motes = Array.from({ length: 46 }, (_, i) => ({ x: (i * .618) % 1, y: (i * .377) % 1, r: .5 + (i % 4) * .4 }));

const makeBack = () => {
  back = document.createElement('canvas'); back.width = W; back.height = H; const x = back.getContext('2d');
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12356e'); g.addColorStop(.3, '#0a1f4c'); g.addColorStop(.75, '#050c24'); g.addColorStop(1, '#04081a');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'lighter'; x.filter = 'blur(18px)';
  for (let i = 0; i < 7; i++) { const a = W * (.08 + i * .15), w = W * (.03 + (i % 3) * .022); g = x.createLinearGradient(0, 0, 0, H * .85); g.addColorStop(0, `rgba(120,190,255,${.16 + (i % 2) * .08})`); g.addColorStop(1, 'rgba(120,190,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(a, -20); x.lineTo(a + w, -20); x.lineTo(a + w * 2.4 - W * .1, H * .85); x.lineTo(a - W * .14, H * .85); x.fill(); }
};
const plants = (x, t) => {
  for (let i = 0; i < 26; i++) {
    const left = i < 12, px = left ? W * (.0 + i * .012) : W * (.78 + (i - 12) * .0175), h = H * (.3 + ((i * 37) % 43) / 100) * (left ? .95 : 1);
    const sway = Math.sin(t * .6 + i * .7) * 12, w = 7 + (i % 3) * 3;
    x.beginPath(); x.moveTo(px - w, H); x.bezierCurveTo(px - w, H - h * .4, px + sway * .4 - w, H - h * .7, px + sway * 1.6, H - h); x.bezierCurveTo(px + sway * .4 + w, H - h * .7, px + w, H - h * .4, px + w, H);
    x.fillStyle = i % 3 ? 'rgba(12,58,66,.8)' : 'rgba(24,92,84,.72)'; x.fill();
  }
};
const scale = s => s.z * clamp(W / 560, .82, 2.2);
const swim = (s, dt) => {
  const reach = 50 * scale(s); s.wait -= dt;
  let food = null, best = 1e9;
  for (const k of flakes) { const d = Math.hypot(k.x - s.x * W, k.y - s.y * H); if (d < best) { best = d; food = k; } }
  if (food) { s.tx = food.x; s.ty = food.y; }
  else if (s.wait <= 0) { s.wait = 4 + Math.random() * 6; s.tx = W * (.06 + Math.random() * .88); s.ty = H * (.1 + Math.random() * .52); }
  const mx = s.x * W + Math.sign(s.face) * reach * .9, dx = s.tx - (food ? mx : s.x * W), dy = s.ty - s.y * H, d = Math.hypot(dx, dy) || 1;
  const top = food ? 190 : hover === s || pinned === s ? 6 : 34 + s.z * 16, want = Math.min(top, d * 1.6), ease = 1 - Math.exp(-dt * (food ? 3.2 : 1.1));
  s.vx += (dx / d * want - s.vx) * ease; s.vy += (dy / d * want * .8 - s.vy) * ease;
  s.x += s.vx * dt / W; s.y = clamp(s.y + s.vy * dt / H, .07, .86);
  const side = Math.abs(dx) > reach * .5 ? Math.sign(dx) : Math.sign(s.face) || 1; s.face = clamp(s.face + (side - s.face * .999) * Math.min(1, dt * 3.4), -1, 1);
  s.ph += dt * (3.1 + Math.hypot(s.vx, s.vy) * .05);
  if (food && Math.hypot(food.x - mx, food.y - s.y * H) < 16 + reach * .3) flakes.splice(flakes.indexOf(food), 1);
};
const drawTank = t => {
  const [x] = fit(water);
  if (back) x.drawImage(back, 0, 0, W, H);
  plants(x, t);
  x.fillStyle = 'rgba(190,220,255,.35)';
  for (const m of motes) { x.beginPath(); x.arc(((m.x + Math.sin(t * .1 + m.y * 9) * .02) % 1) * W, ((m.y + t * .006 * m.r) % 1) * H, m.r, 0, 7); x.fill(); }
  for (const s of shoal) {
    const k = scale(s), fx = Math.abs(s.face) < .16 ? .16 * (Math.sign(s.face) || 1) : s.face;
    x.save(); x.globalAlpha = .5 + s.z * .5; x.translate(s.x * W, s.y * H); x.scale(fx * k, k); x.rotate(clamp(s.vy / 160, -.4, .4)); Guppy.draw(x, s.f, s.ph, s.female); x.restore();
  }
  for (const k of flakes) { x.save(); x.translate(k.x, k.y); x.rotate(k.a); x.fillStyle = k.c; x.fillRect(-3.4, -2, 6.8, 4); x.restore(); }
  const s = pinned || hover; tag.hidden = !s;
  if (s) {
    tag.textContent = `${s.f.name}, ${fromText(s.f).replace(/^[AF]/, c => c.toLowerCase())}`; tag.href = '#' + cards[FISH.indexOf(s.f)].s.id;
    tag.style.transform = `translate(${clamp(s.x * W - tag.offsetWidth / 2, 8, W - tag.offsetWidth - 8)}px,${clamp(s.y * H - 34 * scale(s) - 48, 8, H - 60)}px)`;
  }
};
const drop = (px, py, n = 7) => { for (let i = 0; i < n; i++) flakes.push({ x: clamp(px + (Math.random() - .5) * 90, 10, W - 10), y: py + (Math.random() - .5) * 26, a: Math.random() * 6, c: ['#ffb35c', '#ff7a4d', '#ffd98a'][i % 3] }); flakes = flakes.slice(-60); };
const hit = e => { const b = water.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top; return [px, py, [...shoal].reverse().find(s => { const k = scale(s), dx = (px - s.x * W) * Math.sign(s.face || 1) / k, dy = (py - s.y * H) / k; return dx < 56 && dx > (s.female ? -90 : -140) && Math.abs(dy) < (dx < -50 ? 50 : 26); })]; };
water.onpointermove = e => { if (e.pointerType === 'mouse') hover = hit(e)[2] || null; };
water.onpointerleave = () => { hover = null; };
water.onclick = e => { const [px, py, s] = hit(e); if (s) { pinned = s; pinTime = 5; if (!run) drawTank(clock); } else { pinned = null; if (!run) setRun(true); drop(px, py); } };
$('feed').onclick = () => { if (!run) setRun(true); drop(W * (.3 + Math.random() * .4), H * .12, 10); };
const goTo = hash => { const c = cards.find(c => '#' + c.s.id === hash); if (c && !c.s.isConnected) { $('find').value = ''; $('instock').checked = false; arrange(); } if (c) { cards.forEach(o => o.s.classList.toggle('lit', o === c)); } return c; };
tag.onclick = () => { goTo(tag.getAttribute('href')); };

/* ---------- Facebook videos ---------- */
const FB = /^https:\/\/((www|m|web)\.)?(facebook\.com|fb\.watch)\//i;
const day = d => {
  const [y, m, n] = d.split('-').map(Number), then = new Date(y, m - 1, n), now = new Date(), gap = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - then) / 864e5);
  return gap === 0 ? 'Today' : gap === 1 ? 'Yesterday' : then.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' });
};
const FILE = /\.(mp4|webm|mov|m4v)$/i;
const clips = VIDEOS.filter(v => SITE.sample || FB.test(v.link || '') || FILE.test(v.file || '')).map((v, i) => [v, i]).sort(([a, i], [b, j]) => (b.date || '').localeCompare(a.date || '') || i - j).map(p => p[0]);

// The newest video with a file plays at the top of the page
const lead = clips.find(v => FILE.test(v.file || ''));
if (lead) {
  const v = el('video'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('aria-label', `${lead.guppy} swimming in the tank`);
  if (lead.cover) v.poster = 'photos/' + encodeURIComponent(lead.cover);
  const say = () => { $('vpause').textContent = v.paused ? 'Play' : 'Pause'; };
  v.onplay = v.onpause = say; $('vpause').onclick = () => { v.paused ? v.play().catch(() => {}) : v.pause(); };
  v.onerror = () => { $('vpause').hidden = true; if (lead.cover) { const i = el('img'); i.src = v.poster; i.alt = lead.guppy; v.replaceWith(i); } else $('film').hidden = true; };
  v.src = 'videos/' + encodeURIComponent(lead.file); $('film').prepend(v); $('film').hidden = false;
  if (!still) v.play().catch(() => {}); say();
  clips.splice(clips.indexOf(lead), 1);
}
clips.splice(6);
clips.forEach((v, i) => {
  const n = FISH.findIndex(f => f.name.toLowerCase() === v.guppy.trim().toLowerCase()), f = FISH[n], d = el('article', 'vid'), box = el('div', 'clip');
  if (f) { const c = el('canvas'); c.setAttribute('aria-hidden', 'true'); box.append(c); const m = { f, canvas: c, i, ph: i * 2.3 + 1, seen: false, pick: f.options.some(o => o.male) ? { male: 1, female: 0 } : f.options[0] }; moving.push(m); eye.observe(c); }
  const here = FILE.test(v.file || ''), play = el(here ? 'button' : 'a', 'play');
  play.innerHTML = '<svg viewBox="0 0 17 20" aria-hidden="true"><path d="M1 0l16 10L1 20z"/></svg>';
  play.append(el('span', '', here ? 'Play video' : 'Watch on Facebook'));
  play.setAttribute('aria-label', `${here ? 'Play' : 'Watch on Facebook:'} the ${v.guppy} video`);
  if (here) {
    play.type = 'button';
    play.onclick = () => {
      const t = el('video'); t.src = 'videos/' + encodeURIComponent(v.file); t.controls = t.playsInline = t.loop = true; t.style.background = '#000';
      t.onerror = () => { t.remove(); play.querySelector('span').textContent = 'This video could not be loaded'; box.append(play); };
      play.remove(); box.append(t); t.play().catch(() => {});
    };
  } else { play.href = FB.test(v.link || '') ? v.link : 'https://www.facebook.com/'; play.target = '_blank'; play.rel = 'noopener'; }   // opens on Facebook, since clips with music can't play on other sites
  box.append(play); d.append(box, el('h3', '', v.guppy));
  if (v.date) d.append(el('p', 'when', day(v.date)));
  if (f) { const a = el('a', 'go', f.stock > 0 ? 'See options and order' : 'Sold out, ask for more'); a.href = '#' + cards[n].s.id; a.onclick = () => { goTo(a.getAttribute('href')); }; d.append(a); }
  $('reel').append(d);
});
$('reel').classList.toggle('solo', clips.length === 1);
$('videos').hidden = $('navVideos').hidden = !clips.length;
$('allVideos').hidden = !SITE.facebook; if (SITE.facebook) $('allVideos').href = SITE.facebook;
$('list').classList.toggle('solo', FISH.length === 1);
document.querySelector('.tools').hidden = FISH.length < 4;

/* ---------- One clock for everything ---------- */
let run = !matchMedia('(prefers-reduced-motion:reduce)').matches, last = 0, clock = 0, tick = 0;
const setRun = v => { run = v; $('pause').textContent = run ? 'Pause' : 'Play'; };
$('pause').onclick = () => setRun(!run);
const frame = now => {
  const dt = Math.min(.05, (now - last) / 1000); last = now; tick++;
  if (run && !document.hidden) {
    clock += dt;
    if (tankSeen && W) {
      for (const k of flakes) { k.y += 16 * dt; k.x += Math.sin(clock * 2 + k.a) * 6 * dt; }
      flakes = flakes.filter(k => k.y < H * .84);
      if (pinned && (pinTime -= dt) < 0) pinned = null;
      for (const s of shoal) swim(s, dt);
      drawTank(clock);
    }
    for (const c of moving) if (c.seen) { c.ph += dt * 3.2; if ((tick + c.i) % 2 === 0) drawCard(c); }
  } else for (const c of moving) if (c.seen && c.dirty) { drawCard(c); c.dirty = false; }
  requestAnimationFrame(frame);
};
const watch = new ResizeObserver(() => { W = water.clientWidth; H = water.clientHeight; if (W && H) { makeBack(); drawTank(clock); } moving.forEach(c => c.dirty = true); });
watch.observe($('tank'));
const tankEye = new IntersectionObserver(e => tankSeen = e[0].isIntersecting); tankEye.observe($('tank'));
cards.forEach(c => c.start()); arrange(); paint(); setRun(run); requestAnimationFrame(frame);
// A link such as yoursite/#blue-moscow in a Facebook post opens on that guppy
const land = () => { const c = goTo(location.hash); if (c) c.s.scrollIntoView(); };
land(); addEventListener('load', land); addEventListener('hashchange', land);
}
