// The guppy care game. You don't need to edit this file. It uses the guppies in fish.js.
{
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- Rules. Food, water and calm all run from 0 to 100 ---------- */
const DAYS = 10, DAY = 11;        // days in a game, seconds in a day
const TANK = 25;                  // tank temperature
const kinds = FISH.filter(f => !f.soon).sort((a, b) => (b.name === WEEK.guppy) - (a.name === WEEK.guppy));
let S = null, W = 0, H = 0, X = null, back = null, said = 0, sayRank = 0, last = 0;

const sea = $('sea'), small = () => W < 640;
const size = () => {
  const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2), w = sea.clientWidth, h = sea.clientHeight;
  if (w === W && h === H && back) return;
  if (S && W) for (const f of S.fish) { f.x *= w / W; f.y *= h / H; f.wait = 0; }
  W = w; H = h; sea.width = Math.round(w * d); sea.height = Math.round(h * d); X = sea.getContext('2d'); X.setTransform(d, 0, 0, d, 0, 0);
  back = document.createElement('canvas'); back.width = W; back.height = H; const x = back.getContext('2d');
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a78c4'); g.addColorStop(.5, '#12488c'); g.addColorStop(1, '#0a2a5c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const a = W * (.05 + i * .18); g = x.createLinearGradient(0, 0, 0, H * .8); g.addColorStop(0, 'rgba(190,226,255,.16)'); g.addColorStop(1, 'rgba(190,226,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + W * .06, 0); x.lineTo(a + W * .02, H * .8); x.lineTo(a - W * .12, H * .8); x.fill(); }
  g = x.createLinearGradient(0, floor(), 0, H); g.addColorStop(0, '#d8bd84'); g.addColorStop(1, '#9a7c4a'); x.fillStyle = g; x.beginPath(); x.moveTo(0, floor() + 12); x.quadraticCurveTo(W * .3, floor() - 12, W * .6, floor() + 6); x.quadraticCurveTo(W * .85, floor() + 18, W, floor()); x.lineTo(W, H); x.lineTo(0, H); x.fill();
};
const floor = () => H - (small() ? 104 : 112);
const roof = () => small() ? 212 : 184;

/* ---------- Messages ---------- */
const say = (t, rank = 1, secs = 4.5) => { const now = performance.now() / 1000; if (now < said && rank < sayRank) return false; if ($('say').textContent !== t) $('say').textContent = t; said = now + secs; sayRank = rank; return true; };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

/* ---------- Panels. The game waits while one is open ---------- */
const open = (...parts) => { const b = el('div', 'box'); b.append(...parts); $('panel').replaceChildren(b); $('panel').hidden = false; $('panel').scrollTop = 0; const h = b.querySelector('h2'); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); $('panel').setAttribute('aria-label', h.textContent); } };
const shut = () => { $('panel').hidden = true; };
const row = (...b) => { const d = el('div', 'go'); d.append(...b); return d; };
const button = (t, fn, quiet) => { const b = el('button', quiet ? 'btn quiet' : 'btn', t); b.type = 'button'; b.onclick = fn; return b; };
const go = (t, href, quiet) => { const a = el('a', quiet ? 'btn quiet' : 'btn', t); a.href = href; return a; };

/* ---------- 1. Pick a guppy ---------- */
const start = () => {
  S = null; $('hud').hidden = $('acts').hidden = true; $('say').textContent = '';
  let pick = kinds.find(f => f.name === WEEK.guppy) || kinds[0];
  const grid = el('div'); grid.id = 'kinds';
  kinds.forEach(f => { const b = el('button'), c = el('canvas'); b.type = 'button'; b.setAttribute('aria-pressed', String(f === pick)); c.width = 260; c.height = 140; const x = c.getContext('2d'); x.translate(158, 70); x.scale(1.02, 1.02); Guppy.draw(x, f, 1.2, false); b.append(c, f.name); b.onclick = () => { pick = f; [...grid.children].forEach(o => o.setAttribute('aria-pressed', String(o === b))); }; grid.append(b); });
  const l = el('label', '', 'Name your guppy'), i = el('input'); i.type = 'text'; i.maxLength = 12; i.value = WEEK.petName || 'Ruby'; i.autocomplete = 'off'; l.append(i);
  open(el('h2', '', 'Look after your guppies'), el('p', '', `Keep them happy for ${DAYS} days. If you do it well, they might even have babies!`), el('p', 'lab', 'Pick your guppies'), grid, l, row(button('Bring them home', () => home(pick, i.value.trim() || 'Ruby'))));
};

/* ---------- 2. Bring them home: match the water first ---------- */
const make = (f, name, female, grow) => ({ f, name, female, grow, tum: 55, stress: 0, hp: 100, hurt: { water: 0, shock: 0, food: 0 }, x: W / 2, y: H / 2, vx: 0, vy: 0, tx: W / 2, ty: H / 2, face: female ? 1 : -1, ph: rnd(0, 6), wait: 0, gone: 0 });
const home = (f, name) => {
  shut(); size();
  const mate = ['Kiko', 'Bubbles', 'Finn'].find(n => n.toLowerCase() !== name.toLowerCase());
  S = { phase: 'bag', kind: f, day: 0, dirt: 0, waste: 0, natural: 0, plants: 0, bag: 18, happy: 0, due: null, born: 0, lost: 0, shocks: 0, hide: null, flakes: [], bubbles: [], puffs: [], changes: 0, fish: [make(f, name, true, 1), make(f, mate, false, 1)] };
  $('acts').hidden = false; $('hud').hidden = true; $('aOut').hidden = false; $('aFeed').hidden = $('aWater').hidden = $('aPlant').hidden = true;
  said = 0;
};
$('aOut').onclick = () => {
  const gap = TANK - S.bag, shock = Math.max(0, gap - 1) * 12;
  S.phase = 'play'; $('hud').hidden = false; $('aOut').hidden = true; $('aFeed').hidden = $('aWater').hidden = $('aPlant').hidden = false; $('aPlant').disabled = false;
  S.fish.forEach((a, i) => { a.stress = shock; a.x = W / 2 + (i ? 30 : -30); a.y = roof() + 40; a.wait = 0; });
  said = 0; shock > 20 ? say(`Too soon! The tank was ${Math.round(gap)} degrees warmer than the bag. That's a shock for a fish.`, 5, 6) : say('Well done! The bag warmed up first, so they feel calm.', 5, 5);
};

/* ---------- 3. Look after them ---------- */
const alive = () => S.fish.filter(f => !f.gone), adults = () => alive().filter(f => f.grow >= 1 && !f.baby), babies = () => alive().filter(f => f.baby);
const feed = (px, py) => {
  if (!S || S.phase !== 'play' || !$('panel').hidden) return;
  const full = alive().every(f => f.tum > 82);
  for (let i = 0; i < 6; i++) S.flakes.push({ x: clamp(px + rnd(-46, 46), 12, W - 12), y: py + rnd(-10, 10), a: rnd(0, 6), c: ['#ffb35c', '#ff7a4d', '#ffd98a'][i % 3], rest: 0 });
  S.flakes = S.flakes.slice(-90);
  if (full) say("They're full! Food they don't eat makes the water dirty.", 4, 5);
};
sea.onclick = e => { const b = sea.getBoundingClientRect(); feed(e.clientX - b.left, clamp(e.clientY - b.top, roof() - 10, floor() - 30)); };
$('aFeed').onclick = () => feed(W * rnd(.3, .7), roof());
$('aPlant').onclick = () => { if (!S || S.plants) return; S.plants = .01; $('aPlant').disabled = true; $('aPlant').hidden = true; say('Good idea! Baby guppies can hide in plants.', 3); };
$('aWater').onclick = () => {
  if (!S || S.phase !== 'play') return;
  let much = 'A quarter'; const temp = el('input'), out = el('span'), tick = el('input'), seg = el('div', 'seg'), tl = el('label', 'tick'), l = el('label', '', 'New water: '), cold = Math.round(rnd(13, 18));
  ['A quarter', 'Half', 'All of it'].forEach(t => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', String(t === much)); b.onclick = () => { much = t; [...seg.children].forEach(o => o.setAttribute('aria-pressed', String(o === b))); }; seg.append(b); });
  temp.type = 'range'; temp.min = 10; temp.max = 35; temp.value = cold; temp.setAttribute('aria-label', 'New water temperature'); const show = () => { out.textContent = `${temp.value} °C`; }; temp.oninput = show; show(); l.append(out);
  tick.type = 'checkbox'; tl.append(tick, 'Add water conditioner');
  open(el('h2', '', 'Change the water'), el('p', '', `Your tank is ${TANK} °C. Tap water is colder, and has chlorine in it.`), el('p', 'lab', 'How much?'), seg, l, temp, tl,
    row(button('Pour it in', () => pour(much, +temp.value, tick.checked)), button('Not now', shut, true)));
};
const pour = (much, temp, safe) => {
  shut(); const k = much === 'A quarter' ? 1 : much === 'Half' ? 1.5 : 2, gap = Math.abs(temp - TANK), wrong = []; let shock = 0;
  if (gap > 2) { shock += (gap - 2) * 7 * k; wrong.push(`the new water was too ${temp < TANK ? 'cold' : 'hot'}`); }
  if (!safe) { shock += 30 * k; wrong.push('it still had chlorine in it'); }
  if (much === 'All of it') { shock += 45; wrong.push('all the water changed at once'); }
  if (much === 'Half') shock += 8;
  const keep = much === 'A quarter' ? Math.max(0, S.dirt - 45) / (S.dirt || 1) : much === 'Half' ? Math.max(0, S.dirt - 65) / (S.dirt || 1) : 0; S.dirt *= keep; S.waste *= keep; S.natural *= keep;
  S.changes++; S.flakes = S.flakes.filter(f => !f.rest);
  for (const f of alive()) { f.stress = clamp(f.stress + shock, 0, 100); f.wait = 0; }
  for (let i = 0; i < 22; i++) S.bubbles.push({ x: W * .8 + rnd(-40, 40), y: rnd(roof(), floor()), r: rnd(2, 8), a: rnd(0, 6) });
  if (shock > 25) S.shocks++;
  said = 0; wrong.length ? say(`Your fish are stressed: ${list(wrong)}.`, 5, 7) : say('Perfect! Fresh, warm and safe. They feel much better.', 5, 5);
};

const WHY = {
  waste: ['There was too much food. The leftovers rotted and made the water dirty.', 'Feed one small pinch, then wait until they are hungry again.'],
  water: ['The water got too dirty.', 'Change a quarter of the water before it goes cloudy.'],
  shock: ['The stress was too much. The new water was too different from the water they knew.', `Match the temperature, add conditioner, and change only a quarter.`],
  food: ['There was not enough food.', 'Give a small pinch about once a day.']
};
const lose = f => {
  const top = Object.entries(f.hurt).sort((a, b) => b[1] - a[1])[0][0], why = top === 'water' && S.waste > S.natural ? 'waste' : top;
  f.gone = .001; if (f.baby) { S.lost++; say(`A baby has passed away. ${WHY[why][0]}`, 5, 6); return; }
  const left = adults().length;
  open(el('h2', '', `Goodbye, ${f.name}`), el('p', '', `${f.name} has passed away. ${WHY[why][0]}`), el('p', '', `Next time: ${WHY[why][1]}`), row(...(left ? [button('Look after the others', () => { shut(); said = 0; }), button('Start again', start, true)] : [button('Try again', start), go('Read the care tips', 'posts.html', true)])));
};
const finish = () => {
  S.phase = 'over'; const a = adults().length, b = babies().length, n = a === 2 && b >= 4 && !S.shocks ? 3 : a === 2 ? 2 : 1, stars = el('p', 'stars', '★'.repeat(n) + '☆'.repeat(3 - n)); stars.setAttribute('role', 'img'); stars.setAttribute('aria-label', `${n} out of 3 stars`);
  const u = el('ul'); u.append(el('li', '', 'Feed a little. Leftover food makes the water dirty.'), el('li', '', 'Change some of the water every week, before it goes cloudy.'), el('li', '', 'New water should be the same temperature, with conditioner in it.'), el('li', '', 'Happy guppies have babies, and babies need plants to hide in.'));
  open(stars, el('h2', '', n === 3 ? "You're a guppy expert!" : n === 2 ? 'Great job!' : 'You made it!'),
    el('p', '', `${DAYS} days done, with ${a === 2 ? 'both guppies' : '1 guppy'} healthy${b ? ` and ${b} ${b === 1 ? 'baby' : 'babies'}` : ''}.${n < 3 ? (a < 2 ? ' Can you keep both healthy next time?' : S.shocks ? ' For 3 stars, make the new water match the old water every time.' : S.lost && !S.plants ? ' For 3 stars, add plants before the babies come.' : ' For 3 stars, keep them calm and the water clean so they have babies.') : ''}`),
    el('p', 'lab', 'Real guppies need this too'), u, row(button('Play again', start), go('Meet the real guppies', 'index.html#shop', true)));
};

const live = dt => {
  const d = dt / DAY, all = alive(), big = adults(), young = babies();
  S.day += d;
  const n = (big.length * 5 + young.length * 2) * d; S.dirt += n; S.natural += n;
  for (const k of S.flakes) { if (k.y < floor() + 6) { k.y += 30 * dt; k.a += dt * 2; k.x += Math.sin(k.a) * 8 * dt; } else k.rest += dt; if (k.rest > 5) { k.done = true; S.dirt += 2.5; S.waste += 2.5; S.puffs.push({ x: k.x, y: k.y, t: 0 }); } }
  S.flakes = S.flakes.filter(k => !k.done); S.dirt = Math.min(100, S.dirt);
  for (const f of all) {
    f.tum = clamp(f.tum - (f.baby ? 14 : 34) * d, 0, 100);
    f.stress = clamp(f.stress - 20 * d + Math.max(0, S.dirt - 55) * 1.3 * d + (f.tum <= 0 ? 40 * d : 0), 0, 100);
    const w = Math.max(0, S.dirt - 70) * 2.2 * d, s = Math.max(0, f.stress - 70) * 3.4 * d, h = f.tum < 4 ? 40 * d : 0;
    f.hurt.water += w; f.hurt.shock += S.dirt > 70 ? 0 : s; f.hurt.water += S.dirt > 70 ? s : 0; f.hurt.food += h;
    f.hp = Math.min(100, f.hp - w - s - h + (w + s + h ? 0 : 25 * d));
    if (f.baby) f.grow = Math.min(.62, f.grow + .075 * d);
    if (f.hp <= 0) { lose(f); if (!$('panel').hidden) return; }
  }
  if (S.plants) S.plants = Math.min(1, S.plants + dt * .8);

  // Babies come when a pair stays calm in clean water
  const mum = big.find(f => f.female), dad = big.find(f => !f.female);
  if (mum && dad && !S.born && S.due == null) { if (mum.stress < 40 && dad.stress < 40 && S.dirt < 55 && mum.tum > 15) S.happy += d; if (S.happy > 2.2) { S.due = 1.6; say(S.plants ? `${mum.name}'s tummy is getting round. Babies soon!` : `${mum.name}'s tummy is getting round. Babies soon! Add plants so they can hide.`, 5, 7); } }
  if (S.due != null && mum) { S.due -= d; if (S.due <= 0) { S.due = null; S.born = 6; for (let i = 0; i < 6; i++) { const b = make(S.kind, 'Baby', i % 2 === 0, .16); b.baby = true; b.tum = 60; b.stress = mum.stress; b.x = mum.x + rnd(-14, 14); b.y = mum.y + rnd(0, 20); S.fish.push(b); } S.hide = .7; say(`${mum.name} had 6 babies! More fish means more mess, so watch the water.`, 5, 7); } }
  if (S.hide != null && (S.hide -= d) <= 0) { S.hide = null; if (!S.plants) { const eaten = babies().slice(0, 3); eaten.forEach(b => { b.gone = .001; S.lost++; }); if (eaten.length) say(`${eaten.length} babies are gone. With no plants to hide in, big fish can eat them.`, 5, 7); } }

  // What to say when something needs doing
  const hungry = all.filter(f => f.tum < 22 && !f.baby), upset = all.some(f => f.stress > 60);
  if (S.dirt > 72) say(S.waste > S.natural ? 'The water is dirty from leftover food. Your fish feel sick. Change some water!' : 'The water is dirty and your fish feel sick. Change some water!', 3, 3);
  else if (hungry.length) say(`${list(hungry.map(f => f.name))} ${hungry.length > 1 ? 'are' : 'is'} hungry. Feed a small pinch.`, 2, 2.5);
  else if (S.dirt > 48) say('The water is getting cloudy. Time to change some of it.', 2, 3);
  else if (upset) say('They are still stressed. Give them quiet time and clean water.', 2, 3);
  else if (performance.now() / 1000 > said) say(S.day < 1 ? 'Tap the water to feed them. A small pinch is enough.' : S.due != null && !S.plants ? 'Babies are coming. Add plants so they can hide.' : 'Your guppies are happy.', 0, 1.5);
  if (S.day >= DAYS) finish();
};

/* ---------- Swimming ---------- */
const unit = () => clamp(W / 1000, .46, .92);
const swim = (f, dt) => {
  const k = unit() * f.grow, reach = 46 * k, low = f.stress > 60 || f.hp < 45; let food = null;
  if (f.tum < 88 && S.phase === 'play') { let best = 1e9; for (const c of S.flakes) { const q = Math.hypot(c.x - f.x, c.y - f.y); if (q < best) { best = q; food = c; } } }
  f.wait -= dt;
  if (food) { f.tx = food.x; f.ty = Math.min(food.y, floor()); }
  else if (f.wait <= 0) { f.wait = rnd(2.5, 6); if (f.baby && S.plants && Math.random() < .7) { f.tx = W * .13 + rnd(-40, 50); f.ty = floor() - rnd(10, 90); } else { f.tx = rnd(W * .1, W * .9); f.ty = low ? floor() - rnd(5, 40) : rnd(roof(), floor() - 25); } }
  const mx = f.x + Math.sign(f.face) * reach * .9, dx = f.tx - (food ? mx : f.x), dy = f.ty - f.y, q = Math.hypot(dx, dy) || 1, top = food ? 150 : low ? 22 : f.baby ? 48 : 40, want = Math.min(top, q * 1.8), e = 1 - Math.exp(-dt * (food ? 3.4 : 1.3));
  f.vx += (dx / q * want - f.vx) * e; f.vy += (dy / q * want - f.vy) * e; f.x = clamp(f.x + f.vx * dt, 14, W - 14); f.y = clamp(f.y + f.vy * dt, roof() - 30, floor() + 4);
  const side = Math.abs(dx) > reach * .4 ? Math.sign(dx) : Math.sign(f.face) || 1; f.face = clamp(f.face + (side - f.face) * Math.min(1, dt * 4), -1, 1); f.ph += dt * (low ? 1.8 : 3.2 + Math.hypot(f.vx, f.vy) * .04);
  if (food && Math.hypot(food.x - mx, food.y - f.y) < 13 + reach * .4) { food.done = true; S.flakes.splice(S.flakes.indexOf(food), 1); f.tum = Math.min(100, f.tum + (f.baby ? 14 : 11)); }
};

/* ---------- Drawing ---------- */
const paintFish = f => {
  const k = unit() * f.grow, s = Math.abs(f.face) < .16 ? .16 * (Math.sign(f.face) || 1) : f.face;
  X.save(); X.translate(f.x, f.y - (f.gone ? f.gone * 60 : 0)); X.globalAlpha = f.gone ? Math.max(0, 1 - f.gone) : 1;
  if (f.baby && f.grow < .3) {   // tiny babies are a simple shape
    const z = unit() * (f.grow / .16) * 1.15; X.scale(s * z, z); const w = Math.sin(f.ph * 3) * 3; X.fillStyle = Guppy.hex(f.f.tail, '#ff9a5c'); X.globalAlpha *= .85; X.beginPath(); X.moveTo(-6, 0); X.quadraticCurveTo(-13, w - 6, -19, w - 5); X.quadraticCurveTo(-16, w, -19, w + 5); X.quadraticCurveTo(-13, w + 5, -6, 0); X.fill(); X.globalAlpha = f.gone ? Math.max(0, 1 - f.gone) : 1; X.fillStyle = '#ffe9cf'; X.beginPath(); X.ellipse(0, 0, 10, 4.6, 0, 0, 7); X.fill(); X.fillStyle = '#0a1430'; X.beginPath(); X.arc(5.5, -.8, 1.9, 0, 7); X.fill();
  } else { X.scale(s * k, k * (f.female && S.due != null && !f.baby ? 1.16 : 1)); X.rotate(clamp(f.vy / 220, -.5, .5)); Guppy.draw(X, f.f, f.ph, f.female); }
  X.restore();
};
const pill = (f, t) => { X.font = '700 15px Figtree,system-ui,sans-serif'; const w = X.measureText(t).width + 18, y = f.y - 44 * unit() - 26, x = clamp(f.x - w / 2, 6, W - w - 6); X.fillStyle = '#d5e6f7'; X.beginPath(); X.roundRect ? X.roundRect(x, y, w, 26, 8) : X.rect(x, y, w, 26); X.fill(); X.fillStyle = '#0a1430'; X.textBaseline = 'middle'; X.fillText(t, x + 9, y + 14); };
const blades = (px, n, tall, t, c) => { for (let i = 0; i < n; i++) { const x = px + (i - n / 2) * 11, h = tall * (.6 + ((i * 37) % 40) / 100), w = Math.sin(t * .8 + i) * 9; X.fillStyle = c[i % c.length]; X.beginPath(); X.moveTo(x - 5, floor() + 14); X.quadraticCurveTo(x - 7 + w * .4, floor() - h * .5, x + w, floor() + 6 - h); X.quadraticCurveTo(x + 7 + w * .4, floor() - h * .5, x + 5, floor() + 14); X.fill(); } };
const draw = (t, dt) => {
  X.drawImage(back, 0, 0, W, H); if (!S) return;
  blades(W * .93, 5, 120, t, ['#1c6b5c', '#175647']);
  if (S.plants) blades(W * .13, 13, 135 * S.plants, t, ['#3f9a4e', '#2f8150', '#56ad54']);
  X.lineWidth = 1.4; X.strokeStyle = 'rgba(224,240,255,.6)'; X.fillStyle = 'rgba(224,240,255,.14)';
  if (Math.random() < dt * .8) S.bubbles.push({ x: W * rnd(.1, .95), y: floor(), r: rnd(2, 5), a: rnd(0, 6) });
  S.bubbles = S.bubbles.filter(b => b.y > roof() - 60); for (const b of S.bubbles) { b.y -= 60 * dt; b.a += dt * 3; X.beginPath(); X.arc(b.x + Math.sin(b.a) * 5, b.y, b.r, 0, 7); X.fill(); X.stroke(); }
  if (S.phase === 'bag') {
    const y = roof() + 24, bw = Math.min(230, W * .56), bh = Math.min(260, floor() - y - 20), x = W / 2 - bw / 2, bob = Math.sin(t * 1.4) * 5;
    X.fillStyle = `rgba(${Math.round(150 + (S.bag - 18) * 8)},205,240,.32)`; X.strokeStyle = 'rgba(240,248,255,.85)'; X.lineWidth = 3; X.beginPath(); X.moveTo(W / 2 - 16, y + bob); X.quadraticCurveTo(x - 6, y + 34 + bob, x, y + bh * .6 + bob); X.quadraticCurveTo(x + 4, y + bh + bob, W / 2, y + bh + bob); X.quadraticCurveTo(x + bw - 4, y + bh + bob, x + bw, y + bh * .6 + bob); X.quadraticCurveTo(x + bw + 6, y + 34 + bob, W / 2 + 16, y + bob); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = '#ff6a4d'; X.fillRect(W / 2 - 19, y - 4 + bob, 38, 10);
    S.fish.forEach((f, i) => { f.x = W / 2 + (i ? 14 : -4) + Math.sin(t * .7 + i * 2) * bw * .1; f.y = y + bh * (i ? .72 : .46) + bob; f.face = i ? -1 : 1; f.ph += dt * 3; f.vy = 0; const g = f.grow; f.grow = Math.min(1, bw / 270 / unit() * .62); paintFish(f); f.grow = g; });
    return;
  }
  for (const k of S.flakes) { X.save(); X.translate(k.x, k.y); X.rotate(k.a); X.fillStyle = k.rest ? '#7a5a2c' : k.c; X.fillRect(-4, -2.5, 8, 5); X.restore(); }
  [...S.fish].sort((a, b) => a.grow - b.grow).forEach(paintFish);
  if (S.dirt > 12) { X.fillStyle = `rgba(104,104,34,${(S.dirt - 12) / 88 * .62})`; X.fillRect(0, 0, W, H); }
  for (const p of S.puffs) { p.t += dt; X.fillStyle = `rgba(110,92,40,${.4 * (1 - p.t)})`; X.beginPath(); X.arc(p.x, p.y - p.t * 22, 5 + p.t * 16, 0, 7); X.fill(); } S.puffs = S.puffs.filter(p => p.t < 1);
  if (S.phase === 'play') for (const f of alive()) if (!f.baby) { const w = S.dirt > 72 ? 'Yuck!' : f.stress > 60 ? 'Scared' : f.tum < 22 ? 'Hungry' : S.due != null && f.female ? 'Babies soon' : ''; if (w) pill(f, w); }
};
const meter = (id, name, v, good, bad) => { const m = $(id), low = v < 40; m.classList.toggle('low', low); m.querySelector('b').style.transform = `scaleX(${clamp(v, 0, 100) / 100})`; const t = `${name}: ${low ? bad : good}`; if (m.firstChild.textContent !== t) m.firstChild.textContent = t; };
const tick = now => {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (!document.hidden) {
    size(); const wait = !$('panel').hidden;
    if (S && !wait) {
      if (S.phase === 'bag') { S.bag = Math.min(TANK, S.bag + dt * .85); say(S.bag >= TANK - .6 ? `Bag ${TANK} °C, tank ${TANK} °C. They match! Let them out.` : `Float the bag first. Bag ${Math.round(S.bag)} °C, tank ${TANK} °C.`, 9, .1); }
      if (S.phase === 'play') { live(dt); }
      if (S.phase === 'play') { const all = alive(); if (all.length) { const avg = k => all.reduce((s, f) => s + f[k], 0) / all.length; meter('mFood', 'Food', avg('tum'), avg('tum') > 82 ? 'full' : 'good', 'low'); meter('mWater', 'Water', 100 - S.dirt, 'clean', 'dirty'); meter('mCalm', 'Mood', 100 - avg('stress'), 'calm', 'stressed'); } const t = `Day ${Math.min(DAYS, Math.floor(S.day) + 1)} of ${DAYS}`; if ($('day').textContent !== t) $('day').textContent = t; }
    }
    if (S && S.phase !== 'bag' && !wait) for (const f of S.fish) { if (f.gone) f.gone += dt * .5; else swim(f, dt); }
    if (S) S.fish = S.fish.filter(f => f.gone < 1);
    draw(now / 1000, wait ? 0 : dt);
  }
  requestAnimationFrame(tick);
};
start(); requestAnimationFrame(tick);
}
