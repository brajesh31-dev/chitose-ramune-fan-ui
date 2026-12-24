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
  let a = [];
  function draw() {
    q('#board').replaceChildren(
      ...a.map((x, i) => {
        let c = el('div', '', 'card');
        c.append(
          el('strong', x.n),
          el('p', x.done ? 'Complete' : 'To do'),
          btn('Toggle ' + x.n, () => {
            x.done = !x.done;
            draw();
          }),
          btn('Remove ' + x.n, () => {
            a.splice(i, 1);
            draw();
          })
        );
        return c;
      })
    );
    txt('#summary', a.filter((x) => x.done).length + '/' + a.length + ' COMPLETE');
  }
  q('#add').onclick = () => {
    let n = q('#task').value.trim();
    if (n && !a.some((x) => x.n === n)) {
      a.push({ n, done: false });
      draw();
    }
  };
  draw();
})();
