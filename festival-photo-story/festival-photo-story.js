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
  const names = ['School gate', 'Festival banner', 'Program card', 'Picnic blanket'];
  let order = [0, 1, 2, 3],
    caps = [
      'Morning at the gate',
      'A colorful welcome',
      'The festival program',
      'A picnic together'
    ],
    selected = 0,
    layout = 'grid',
    h = [];
  function photo(i) {
    let p = el('span', '', 'portrait');
    p.style.backgroundPosition = (i * 100) / 3 + '% center';
    return p;
  }
  function snap() {
    h.push({ order: order.slice(), caps: caps.slice(), layout });
  }
  function draw(f = false) {
    q('#prints').replaceChildren(
      ...names.map((n, i) => {
        let b = btn('', () => {
          selected = i;
          draw(true);
        });
        b.setAttribute('aria-label', 'Select ' + n);
        b.setAttribute('aria-pressed', selected === i);
        b.append(photo(i), el('small', n));
        return b;
      })
    );
    q('#collage').dataset.layout = layout;
    q('#collage').replaceChildren(
      ...order.map((i, j) => {
        let c = el('div', '', 'print');
        c.append(photo(i), el('small', 'FRAME ' + (j + 1)), el('strong', caps[i]));
        return c;
      })
    );
    q('#caption').value = caps[selected];
    q('#layout').value = layout;
    txt('#summary', new Set(order).size + ' UNIQUE PRINTS · ' + layout.toUpperCase());
    q('#undo').disabled = !h.length;
    if (f) q('#prints').children[selected].focus();
  }
  q('#move').onclick = () => {
    let j = order.indexOf(selected),
      p = +q('#position').value;
    if (j === p) {
      status('Already in frame');
      return;
    }
    snap();
    [order[j], order[p]] = [order[p], order[j]];
    draw();
    status('Collage reordered');
  };
  q('#save').onclick = () => {
    let n = q('#caption').value.trim();
    if (!n) {
      status('Enter a caption');
      return;
    }
    snap();
    caps[selected] = n;
    draw();
    status('Caption saved');
  };
  q('#layout').onchange = () => {
    snap();
    layout = q('#layout').value;
    draw();
  };
  q('#undo').onclick = () => {
    ({ order, caps, layout } = h.pop());
    draw();
    status('Edit undone');
  };
  q('#export').onclick = () =>
    download('festival-photo-story.json', {
      layout,
      prints: order.map((i) => ({ photo: names[i], caption: caps[i] }))
    });
  draw();
})();
