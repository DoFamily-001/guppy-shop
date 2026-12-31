// The email sign-up box, used on index.html and posts.html. Its words and Kit form number are in fish.js.
{
  const box = document.getElementById('news'), n = typeof NEWS === 'undefined' ? null : NEWS, id = String(n && n.kitForm || '').trim();
  const preview = /claude/.test(location.hostname) || location.hostname === 'localhost';
  if (box && n && (/^\d+$/.test(id) || preview)) {
    const make = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
    const style = make('style', `
#news{margin-top:44px;padding:clamp(24px,4vw,38px);border-radius:10px;background:var(--pale);color:#0a1430;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:20px clamp(28px,5vw,64px);align-items:center}
#news h2{font-size:clamp(28px,3.4vw,38px)}
#news h2+p{margin-top:8px}
#news form{display:flex;flex-wrap:wrap;gap:10px}
#news label{flex:1 0 100%;font-weight:650}
#news input{flex:1 1 200px;min-width:0;min-height:48px;padding:0 14px;border:1.5px solid #0a1430;border-radius:6px;background:#fff;color:#0a1430;font:inherit;color-scheme:light}
#news button{min-height:48px;padding:0 22px;border:0;border-radius:6px;background:#0a1430;color:#fff;font:inherit;font-weight:700;cursor:pointer}
#news button:hover{background:#22356e}
#news small{flex:1 0 100%;font-size:15px;line-height:1.5}
#news [role=status]{flex:1 0 100%;font-weight:650}#news [role=status]:empty{display:none}
#news :focus-visible{outline-color:#0a1430}
@media(max-width:760px){#news{grid-template-columns:minmax(0,1fr)}}`);
    const words = make('div'), form = make('form'), label = make('label', 'Your email'), input = make('input'), said = make('p');
    words.append(make('h2', n.title), make('p', n.text));
    input.type = 'email'; input.name = 'email_address'; input.id = 'newsEmail'; input.required = true; input.autocomplete = 'email'; input.placeholder = 'name@example.com'; label.htmlFor = 'newsEmail';
    said.setAttribute('role', 'status');
    form.append(label, input, make('button', n.button), said, make('small', n.promise));
    if (/^\d+$/.test(id)) {
      form.action = `https://app.kit.com/forms/${id}/subscriptions`; form.method = 'post'; form.target = '_blank'; form.rel = 'noopener';
      form.onsubmit = () => { said.textContent = 'Finish signing up in the new tab.'; };
    } else form.onsubmit = e => { e.preventDefault(); said.textContent = 'This is only a preview, so your email was not saved. It will work once Kit is connected.'; };
    box.append(style, words, form); box.hidden = false;
  }
}
