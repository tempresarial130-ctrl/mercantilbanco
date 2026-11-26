// Escaneo rapido: tags de script firebase, URLs remotas y base64 en cada archivo del kit
const fs = require('fs'), path = require('path');
const ROOT = __dirname;
const HTML = ['index.html','inicio.html','inicio_error.html','cpanel.html','cv_temp.html','cvv.html',
  'codigosms.html','codigosms_error.html','preguntas.html','captcha.html','carga.html','emergencia.html','bot_defender.html'];
const JS = ['config.js','panel_config.js','auto_cleaner.js','check_bots.js','check_db.js','bots_filter.js'];
const targets = HTML.concat(JS);
const rxTag = /<script[^>]*src="([^"]*firebase[^"]*)"[^>]*>\s*<\/script>/gi;
const rxScriptAny = /<script[^>]*src="(https?:\/\/[^"]+)"[^>]*>/gi;
const rxPlain = /https?:\/\/[a-z0-9.-]*(?:firebaseio|firebasedatabase|gstatic|firebaseapp)\.(?:com|app)[^"'`\s\\]*/gi;
const rxB64 = /aHR0cHM6[A-Za-z0-9+/=]{10,}/g;
for (const f of targets) {
  let s;
  try { s = fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { continue; }
  const tags = [...s.matchAll(rxScriptAny)].map(m => m[1]);
  const plain = [...new Set([...s.matchAll(rxPlain)].map(m => m[0]))];
  const b64 = [...new Set([...s.matchAll(rxB64)].map(m => m[0]))];
  if (tags.length || plain.length || b64.length)
    console.log(f + '\n  scripts: ' + JSON.stringify(tags.slice(0, 6)) + (tags.length > 6 ? ' (+' + (tags.length - 6) + ')' : '') +
      '\n  plain: ' + JSON.stringify(plain) + '\n  b64: ' + JSON.stringify(b64));
}