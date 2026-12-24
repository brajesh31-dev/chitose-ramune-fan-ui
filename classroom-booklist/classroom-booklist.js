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
  let a = ['Summer Sky', 'Blue Notebook', 'Citrus Stories', 'Picnic Album'],
    done = new Set();
  function draw() {
    q('#list').replaceChildren();
    a.forEach((n, i) => {
      if (q('#hide').checked && done.has(i)) return;
      let l = el('label', n, 'check'),
        c = el('input');
      c.type = 'checkbox';
      c.checked = done.has(i);
      c.setAttribute('aria-label', n);
      c.onchange = () => {
        c.checked ? done.add(i) : done.delete(i);
        draw();
      };
      l.prepend(c);
      q('#list').append(l);
    });
    txt('#summary', done.size + '/4 READ');
  }
  q('#hide').onchange = draw;
  q('#clear').onclick = () => {
    done.clear();
    draw();
  };
  draw();
})();
