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
  let a = [{ n: 'Welcome', s: '09:00', e: '10:30' }];
  function draw() {
    let sorted = a.slice().sort((x, y) => x.s.localeCompare(y.s));
    q('#agenda').replaceChildren(
      ...sorted.map((x) => {
        let c = el('div', '', 'card');
        c.append(
          el('strong', x.n),
          el('p', x.s + '–' + x.e),
          btn('Remove ' + x.n, () => {
            a.splice(a.indexOf(x), 1);
            draw();
          })
        );
        return c;
      })
    );
    let conflicts = 0;
    for (let i = 0; i < a.length; i++)
      for (let j = i + 1; j < a.length; j++) if (a[i].s < a[j].e && a[j].s < a[i].e) conflicts++;
    txt('#summary', conflicts + ' OVERLAPS');
  }
  q('#add').onclick = () => {
    let n = q('#name').value.trim(),
      s = q('#start').value,
      e = q('#end').value;
    if (!n || !s || !e || e <= s) {
      status('Enter a valid activity window');
      return;
    }
    a.push({ n, s, e });
    draw();
  };
  draw();
})();
