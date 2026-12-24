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
  let a = new Set();
  for (let i = 0; i < 12; i++) {
    let b = btn('' + (i + 1), () => {
      a.has(i) ? a.delete(i) : a.add(i);
      draw();
    });
    b.setAttribute('aria-label', 'Spot ' + (i + 1));
    q('#blanket').append(b);
  }
  function draw() {
    qa('#blanket button').forEach((b, i) => b.setAttribute('aria-pressed', a.has(i)));
    txt('#summary', a.size + ' PLACES');
  }
  q('#clear').onclick = () => {
    a.clear();
    draw();
  };
  draw();
})();
