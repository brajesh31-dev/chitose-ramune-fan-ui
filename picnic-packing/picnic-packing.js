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
  ['Blanket', 'Program cards', 'Paper cups', 'Photo album'].forEach((n) => {
    let l = el('label', n, 'check'),
      i = el('input');
    i.type = 'checkbox';
    i.onchange = draw;
    l.prepend(i);
    q('#items').append(l);
  });
  function draw() {
    let n = qa('#items input').filter((i) => i.checked).length;
    q('#meter').value = n;
    txt('#summary', n + '/4 PACKED');
  }
  q('#reset').onclick = () => {
    qa('#items input').forEach((i) => (i.checked = false));
    draw();
  };
  draw();
})();
