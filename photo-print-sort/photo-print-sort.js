(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  let a = [
      ['Gate', '09:00'],
      ['Banner', '10:15'],
      ['Picnic', '12:00'],
      ['Stage', '14:30']
    ],
    fav = new Set();
  function draw() {
    let l = a.map((x, i) => ({ x, i })).filter((o) => !q('#only').checked || fav.has(o.i));
    if (q('#sort').value === 'Title') l.sort((a, b) => a.x[0].localeCompare(b.x[0]));
    if (q('#sort').value === 'Favorites')
      l.sort((a, b) => Number(fav.has(b.i)) - Number(fav.has(a.i)));
    q('#prints').replaceChildren(
      ...l.map(({ x, i }) => {
        let c = el('div', '', 'card'),
          b = btn('Favorite ' + x[0], () => {
            fav.has(i) ? fav.delete(i) : fav.add(i);
            draw();
          });
        b.setAttribute('aria-pressed', fav.has(i));
        c.append(el('strong', x.join(' · ')), b);
        return c;
      })
    );
    txt('#summary', l.length + ' PRINTS');
  }
  qa('select,input').forEach((i) => (i.oninput = draw));
  draw();
})();
