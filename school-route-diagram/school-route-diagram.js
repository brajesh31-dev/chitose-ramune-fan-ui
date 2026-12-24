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
  let routes = { Gallery: [0, 1, 2], Picnic: [0, 3, 2] },
    pts = [
      [35, 105],
      [150, 30],
      [265, 105],
      [150, 180]
    ],
    names = ['Gate', 'Gallery', 'Stage', 'Picnic'];
  function draw() {
    let s = q('#map'),
      r = routes[q('#route').value];
    s.replaceChildren();
    for (let i = 0; i < 4; i++) {
      let j = (i + 1) % 4,
        a = pts[i],
        b = pts[j],
        active = r.some(
          (v, k) => k > 0 && ((r[k - 1] === i && v === j) || (r[k - 1] === j && v === i))
        );
      s.append(
        sv('line', {
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          stroke: active ? '#147c8b' : '#badee2',
          'stroke-width': active ? 8 : 4
        })
      );
    }
    pts.forEach((p, i) => {
      s.append(sv('circle', { cx: p[0], cy: p[1], r: 13, fill: '#d9b43b', stroke: '#163e71' }));
      let t = sv('text', {
        x: p[0],
        y: p[1] - 19,
        'text-anchor': 'middle',
        'font-size': 10,
        fill: '#163e71'
      });
      t.textContent = names[i];
      s.append(t);
    });
    txt('#summary', r.map((i) => names[i]).join(' → '));
  }
  q('#route').onchange = draw;
  draw();
})();
