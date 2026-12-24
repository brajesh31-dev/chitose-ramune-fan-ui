'use strict';
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict'),
  root = path.resolve(__dirname, '..'),
  cat = require('../catalog.json');
const docs = [
  ...fs
    .readdirSync(root)
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join(root, f)),
  ...fs
    .readdirSync(path.join(root, 'docs'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join(root, 'docs', f))
];
for (const { slug } of cat.components) {
  const p = path.join(root, slug);
  docs.push(path.join(p, 'README.md'), path.join(p, 'examples/README.md'));
  docs.push(
    ...fs
      .readdirSync(path.join(p, 'docs'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => path.join(p, 'docs', f))
  );
}
function strip(t) {
  let fence = false;
  return t
    .split('\n')
    .map((l) => {
      if (/^\s*(?:```|~~~)/.test(l)) {
        fence = !fence;
        return '';
      }
      return fence ? '' : l;
    })
    .join('\n');
}
// Build a heading anchor identifier, not sanitized HTML. Skip inline tag
// syntax without reconstructing markup, then retain only allowed code points.
function slug(s){
 const chars=[...s.trim().toLowerCase()];
 let result='',tagDepth=0,quote='',inWhitespace=false;
 for(let i=0;i<chars.length;i++){
  const ch=chars[i];
  if(tagDepth){
   if(quote){if(ch===quote)quote='';continue}
   if(ch==='"'||ch==="'"){quote=ch;continue}
   if(ch==='<')tagDepth++;
   else if(ch==='>')tagDepth--;
   continue;
  }
  if(ch==='<'&&/[a-z!?\/]/.test(chars[i+1]||'')){
   if(chars.slice(i,i+4).join('')==='<!--'){
    // A comment may contain brackets. An unterminated one ends the heading.
    i+=4;
    while(i<chars.length&&chars.slice(i,i+3).join('')!=='-->')i++;
    i+=2;
   }else tagDepth=1;
   continue;
  }
  if(/\s/u.test(ch)){
   if(!inWhitespace)result+='-';
   inWhitespace=true;
  }else if(/[\p{L}\p{N}_-]/u.test(ch)){
   result+=ch;
   inWhitespace=false;
  }
 }
 return result;
}
// These regressions execute alongside every documentation verification gate.
for(const [heading,expected] of [
 ['  Getting started!  ','getting-started'],
 ['API: Café_2 / 東京','api-café_2-東京'],
 ['Spacing\t / \u00a0test','spacing-test'],
 ['A < B > C','a-b-c'],
 ['<em>Outer <strong>Inner</strong></em>','outer-inner'],
 ['A<span title="x > y < z">B</span>C','abc'],
 ['A<!-- > <script> -->B','ab'],
 ['A<scr<script>ipt>B','ab'],
 ['A<em','a'],
 ['A<span title="unterminated>B','a'],
 ['A<!-- unterminated > B','a']
]){
 const actual=slug(heading);
 assert.equal(actual,expected,'Heading anchor regression: '+heading);
 assert.match(actual,/^[\p{L}\p{N}_-]*$/u);
}
let n = 0,
  bad = [];
for (const file of docs) {
  const text = strip(fs.readFileSync(file, 'utf8'));
  const links = [...text.matchAll(/!?\[[^\]\n]*\]\(([^)\n]+)\)/g)]
    .map((x) => x[1])
    .concat(
      [...text.matchAll(/<(?:img|a)\b[^>]*\b(?:src|href)=["']([^"']+)["']/gi)].map((x) => x[1])
    );
  for (const raw of links) {
    const target = raw.trim().replace(/^<|>$/g, '');
    if (/^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('//')) continue;
    n++;
    const [loc, anchor] = target.split('#'),
      dest = loc ? path.resolve(path.dirname(file), decodeURIComponent(loc)) : file;
    if ((dest !== root && !dest.startsWith(root + path.sep)) || !fs.existsSync(dest)) {
      bad.push(path.relative(root, file) + ' -> ' + target);
      continue;
    }
    if (anchor && dest.endsWith('.md')) {
      const h = [...strip(fs.readFileSync(dest, 'utf8')).matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) =>
        slug(m[1])
      );
      if (!h.includes(decodeURIComponent(anchor)))
        bad.push(path.relative(root, file) + ' -> ' + target);
    }
  }
}
assert.deepEqual(bad, [], 'Broken documentation references');
console.log(docs.length + ' Markdown documents and ' + n + ' local links verified.');
