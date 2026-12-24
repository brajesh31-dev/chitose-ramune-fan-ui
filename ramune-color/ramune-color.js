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
  function draw() {
    let s = q('#bottle');
    s.replaceChildren();
    s.append(
      sv('path', {
        d: 'M82 10H118V55Q118 71 142 94V225Q142 244 125 246H75Q58 244 58 225V94Q82 71 82 55Z',
        fill: q('#color').value,
        stroke: '#163e71',
        'stroke-width': 4
      }),
      sv('rect', { x: 66, y: 128, width: 68, height: 61, rx: 8, fill: '#fff9e8' })
    );
    let t = sv('text', {
      x: 100,
      y: 161,
      'text-anchor': 'middle',
      'font-size': 10,
      fill: '#163e71'
    });
    t.textContent = q('#label').value;
    s.append(t);
    txt('#summary', q('#color').value.toUpperCase());
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
