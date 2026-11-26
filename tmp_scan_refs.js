// Escaneo puntual: objetivos .ref() y contexto de .set/.push/.update/.remove por pagina.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => /\.html$/i.test(f));
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  console.log('\n===== ' + f + ' =====');
  // objetivos de .ref(...)
  const refs = new Set();
  let m; const reRef = /\.ref\(\s*([^)]{0,120}?)\)/g;
  while ((m = reRef.exec(t)) !== null) refs.add(m[1].replace(/\s+/g, ' ').trim());
  for (const r of refs) console.log('  ref(' + r + ')');
  // contexto de escrituras
  const reW = /\.(set|update|push|remove)\(\s*[^)]{0,160}/g;
  const seen = new Set();
  while ((m = reW.exec(t)) !== null) {
    const ctx = m[0].replace(/\s+/g, ' ').slice(0, 150);
    const k = m[1] + '|' + ctx.slice(0, 90);
    if (seen.has(k)) continue;
    seen.add(k);
    console.log('  .' + m[1] + '<< ' + ctx);
  }
}
