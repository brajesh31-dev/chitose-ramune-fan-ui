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
    let people = +q('#people').value;
    let servings = +q('#servings').value;
    let extra = +q('#extra').value;
    if (
      !Number.isInteger(people) ||
      people < 1 ||
      people > 40 ||
      !Number.isInteger(servings) ||
      servings < 1 ||
      servings > 10 ||
      !Number.isInteger(extra) ||
      extra < 0 ||
      extra > 20
    ) {
      status('Enter whole numbers within limits');
      txt('#summary', 'INVALID');
      txt('#result', '—');
      return;
    }
    let n = people * servings + extra;
    txt('#result', n + ' portions');
    txt('#summary', 'LIVE RESULT');
    status('Fictional quantity calculation, not dietary guidance.');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
