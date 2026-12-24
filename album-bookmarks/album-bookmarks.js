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
  function draw() {
    q('#pages').replaceChildren(
      ...[...a]
        .sort((x, y) => x - y)
        .map((n) => {
          let c = el('div', '', 'row');
          c.append(
            el('strong', 'Page ' + n),
            btn('Remove page ' + n, () => {
              a.delete(n);
              draw();
            })
          );
          return c;
        })
    );
    txt('#summary', a.size + ' BOOKMARKS');
  }
  q('#add').onclick = () => {
    let n = +q('#page').value;
    if (Number.isInteger(n) && n >= 1 && n <= 40) {
      a.add(n);
      draw();
    }
  };
  q('#export').onclick = () =>
    download(
      'album-bookmarks.json',
      [...a].sort((x, y) => x - y)
    );
  draw();
})();
