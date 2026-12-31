// Runs the Story, Products, Shipping and Care posts pages. You don't need to edit this file: the words are in fish.js.
{
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// Headings that come from fish.js
{ const h = document.querySelector('h1'); if ($('tale')) h.textContent = STORY.title; if ($('goodsList')) h.textContent = PRODUCTS_TITLE; if ($('policyParts') && SITE.policy) h.textContent = SITE.policy.title; }

/* ---------- Menu and footer ---------- */
{
  const here = location.pathname.split('/').pop().replace('.html', '');
  const link = (h, t) => { const a = el('a', '', t); a.href = h; if (here && h === here + '.html') a.setAttribute('aria-current', 'page'); return a; };
  const all = [['index.html#shop', 'Guppies'], ['story.html', 'Story'], ['posts.html', 'Care'], ['products.html', 'Products'], ['shipping.html', 'Shipping'], ['index.html#contact', 'Contact']];
  const bar = el('header', 'bar'), inn = el('div', 'in'), brand = link('index.html#shop', ''), logo = el('img'), nav = el('nav'), back = link('index.html#shop', 'Back to shop');
  brand.className = 'brand'; logo.src = 'photos/logo.webp'; logo.alt = ''; brand.append(logo, el('span', '', SITE.name)); nav.setAttribute('aria-label', 'Main'); nav.append(...all.map(a => link(...a))); back.className = 'btn';
  inn.append(brand, nav, back); bar.append(inn); document.body.prepend(bar);
  const foot = el('footer'), fin = el('nav', 'in'); fin.setAttribute('aria-label', 'More pages'); fin.append(...all.map(a => link(...a)), link('game.html', 'Kids\' game')); foot.append(fin); document.body.append(foot);
  document.title = `${document.querySelector('h1').textContent || document.title}: ${SITE.name}`;
}

/* ---------- Care posts ---------- */
if ($('all')) {
  if (SITE.facebook) $('fb').href = SITE.facebook; else $('fb').remove();
  for (const p of POSTS) {
    const a = el('article', 'post'), text = el('div'), photo = p.photo ? 'photos/' + encodeURIComponent(p.photo) : ''; let pic;
    if (p.video) { pic = el('video'); pic.src = 'videos/' + encodeURIComponent(p.video); pic.poster = photo; pic.controls = pic.muted = pic.playsInline = true; pic.preload = 'none'; }
    else { pic = el('img'); pic.src = photo; pic.alt = ''; pic.loading = 'lazy'; }
    pic.className = 'pic'; a.id = postId(p);
    text.append(el('h2', '', p.title)); if (p.date) text.append(el('time', '', p.date)); text.append(el('p', '', p.caption)); a.append(pic, text); $('all').append(a);
  }
}

/* ---------- Story ---------- */
if ($('tale')) {
  const i = $('talePhoto'); $('taleText').append(...STORY.text.map(t => el('p', '', t))); if (STORY.signoff) $('taleText').append(el('p', 'sign', STORY.signoff));
  if (STORY.photo) { i.src = 'photos/' + encodeURIComponent(STORY.photo); i.alt = STORY.photoText || ''; } else i.remove();
  if (STORY.why && STORY.why.length) { $('whyTitle').textContent = STORY.whyTitle; $('whyList').append(...STORY.why.map(([k, v]) => { const d = el('div'); d.append(el('h4', '', k), el('p', '', v)); return d; })); } else $('why').remove();
}

/* ---------- Shipping ---------- */
if ($('policyParts') && SITE.policy) {
  const p = SITE.policy;
  for (const t of p.intro || []) $('policyIntro').append(el('p', '', t));
  for (const [k, pts] of p.parts) { const d = el('div'); d.append(el('h3', '', k)); if (pts.length > 1) { const u = el('ul'); u.append(...pts.map(t => el('li', '', t))); d.append(u); } else d.append(el('p', '', pts[0])); $('policyParts').append(d); }
  if (p.thanks) $('policyEnd').append(el('p', '', p.thanks)); if (p.signoff) $('policyEnd').append(el('p', 'sign', p.signoff));
}

/* ---------- Products ---------- */
if ($('goodsList')) {
  const art = {
    bottle: '<path d="M18 6h12v7l5 6v21a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V19l5-6z"/><path d="M17 6h14M13 26h22M24 30c3 3.500 3 6 0 7-3-1-3-3.500 0-7z"/>',
    filter: '<rect x="13" y="20" width="22" height="20" rx="4"/><path d="M24 20V6h9M13 27h22M13 33h22"/><circle cx="38" cy="13" r="2"/><circle cx="41" cy="6" r="1.500"/>',
    food: '<path d="M13 16h22v24a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3zM11 9h26v7H11z"/><circle cx="20" cy="26" r="1.500"/><circle cx="28" cy="24" r="1.500"/><circle cx="25" cy="31" r="1.500"/><circle cx="19" cy="35" r="1.500"/><circle cx="29" cy="37" r="1.500"/>',
    plant: '<path d="M24 43V14M24 24c-9 0-12-5-12-11 7 0 12 4 12 11zM24 33c9 0 12-5 12-11-7 0-12 4-12 11zM14 43h20M24 14c-3-3-3-6 0-9 3 3 3 6 0 9z"/>'
  };
  $('goodsText').textContent = PRODUCTS_TEXT; $('goodsNote').textContent = PRODUCTS_NOTE;
  for (const g of PRODUCTS) {
    const box = el('div'), ul = el('ul');
    box.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${art[g.icon] || art.bottle}</svg>`;
    for (const it of g.items) {
      const li = el('li');
      if (it.photo) { const i = el('img'); i.src = 'photos/' + encodeURIComponent(it.photo); i.alt = ''; i.loading = 'lazy'; i.onerror = () => i.remove(); li.append(i); }
      li.append(el('b', '', it.name), el('p', '', it.why));
      if (it.pick) { const p = el('p', 'pick', 'Our pick: '), ok = /^https?:/.test(it.link || ''), a = el(ok ? 'a' : 'span', '', it.pick); if (ok) { a.href = it.link; a.target = '_blank'; a.rel = 'noopener'; } p.append(a); li.append(p); }
      ul.append(li);
    }
    box.append(el('h3', '', g.group), ul); $('goodsList').append(box);
  }
  if (SITE.messenger) $('goodsAsk').href = 'https://m.me/' + SITE.messenger; else $('goodsAsk').remove();
}

if (location.hash) { const t = $(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}
