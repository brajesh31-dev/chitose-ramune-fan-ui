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
  let names = ['Photo wall', 'Story booth', 'Craft table'],
    a = [0, 0, 0],
    h = [];
  names.forEach((n, i) =>
    q('#choices').append(
      btn('Vote ' + n, () => {
        a[i]++;
        h.push(i);
        draw();
      })
    )
  );
  function draw() {
    q('#results').replaceChildren(
      ...names.map((n, i) => {
        let c = el('div', '', 'card'),
          p = el('progress');
        p.max = Math.max(1, ...a);
        p.value = a[i];
        p.className = 'meter';
        c.append(el('strong', n + ' · ' + a[i]), p);
        return c;
      })
    );
    txt('#summary', a.reduce((x, y) => x + y, 0) + ' VOTES');
    q('#undo').disabled = !h.length;
  }
  q('#undo').onclick = () => {
    a[h.pop()]--;
    draw();
  };
  draw();
})();
