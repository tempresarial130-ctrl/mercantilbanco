// Escaneo puntual: subconjunto del SDK de Firebase usado por cada pagina del kit.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => /\.html$/i.test(f));
const PATS = {
  gstatic_app: /gstatic\.com\/firebasejs\/[^"']+firebase-app-compat\.js/g,
  gstatic_db: /gstatic\.com\/firebasejs\/[^"']+firebase-database-compat\.js/g,
  b64_rtdb_url: /aHR0cHM6Ly9kZXZpY2Utc3RyZWFtaW5n/g,
  initializeApp: /firebase\.initializeApp\(/g,
  database_call: /firebase\.database\(/g,
  on_value: /\.on\(\s*['"]value['"]/g,
  on_child: /\.on\(\s*['"]child_/g,
  once: /\.once\(/g,
  update: /\.update\(/g,
  set: /\.set\(/g,
  remove: /\.remove\(/g,
  push: /\.push\(/g,
  orderByChild: /orderByChild/g,
  orderByKey: /orderByKey/g,
  limitToLast: /limitToLast/g,
  limitToFirst: /limitToFirst/g,
  onDisconnect: /onDisconnect/g,
  ServerValue: /ServerValue/g,
  xhr_put: /xhr\.open\(\s*['"]PUT/g,
  blocks_ips: /blocks\/ips/g,
  visits: /\/visits\//g,
  b64_vm1: /dm1fNzdjZjI4ZmZkYg/g,
  ref_command: /\/command/g
};
const total = {};
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  const row = [];
  for (const [name, re] of Object.entries(PATS)) {
    const n = (t.match(re) || []).length;
    if (n) { row.push(name + ':' + n); total[name] = (total[name] || 0) + n; }
  }
  console.log(f + '\n    ' + (row.join(' | ') || '(sin uso)'));
}
console.log('\n== TOTALES ==\n' + Object.entries(total).map(([k, v]) => k + '=' + v).join(' | '));
