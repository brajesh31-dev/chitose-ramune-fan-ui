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
    let count = +q('#count').value;
    let minutes = +q('#minutes').value;
    let breaks = +q('#breaks').value;
    if (
      !Number.isInteger(count) ||
      count < 1 ||
      count > 20 ||
      !Number.isInteger(minutes) ||
      minutes < 1 ||
      minutes > 120 ||
      !Number.isInteger(breaks) ||
      breaks < 0 ||
      breaks > 30
    ) {
      status('Enter whole numbers within limits');
      txt('#summary', 'INVALID');
      txt('#result', '—');
      return;
    }
    let n = count * minutes + (count - 1) * breaks;
    txt('#result', n + ' minutes');
    txt('#summary', 'LIVE RESULT');
    status('Fictional schedule arithmetic only.');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
