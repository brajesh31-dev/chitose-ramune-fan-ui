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
  let a = [101, 102],
    n = 103,
    h = [];
  function draw() {
    q('#queue').replaceChildren(...a.map((x) => el('div', 'Order ' + x, 'card')));
    txt('#summary', a.length + ' WAITING');
    q('#serve').disabled = !a.length;
    q('#undo').disabled = !h.length;
  }
  q('#next').onclick = () => {
    a.push(n++);
    draw();
  };
  q('#serve').onclick = () => {
    h.push(a.shift());
    draw();
  };
  q('#undo').onclick = () => {
    a.unshift(h.pop());
    draw();
  };
  draw();
})();
