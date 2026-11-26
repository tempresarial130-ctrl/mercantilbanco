// Muestreo temporal v2: auditar casos dudosos del informe v2.1 (se borra al terminar)
const https = require('https');
const BASE = 'https://device-streaming-2f9e68b6-default-rtdb.firebaseio.com';

function get(p) {
  return new Promise((resolve) => {
    https.get(BASE + p, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve(d));
    }).on('error', e => resolve('ERR:' + e.message));
  });
}

(async () => {
  // rutas pequenas: todo el contenido
  const completas = ['mercantilprom_promocionm7_workers_dev_s2x0', 'simbvbeoster_iceiy_com', 'mercantil_gestioness_finanzas_hstn_me', 'old_band_617d_alquimidesroa_workers_dev_s2x0', 'soliregismercantpp_hstn_me_s2x0', 'gestion_credito_mercantil_infinityfree_io_s2x0', 'mercantil_replit'];
  for (const r of completas) {
    console.log('===== ' + r + ' (completa) =====');
    const d = await get('/' + r + '.json');
    try {
      const j = JSON.parse(d);
      for (const [k, v] of Object.entries(j || {})) console.log('KEY=' + k + ' => ' + JSON.stringify(v));
    } catch (e) { console.log('RAW: ' + String(d).slice(0, 300)); }
    console.log('');
  }
  // rutas grandes: extremos
  const q = encodeURIComponent('"$key"');
  const parciales = ['fionaseuhport_hstn_me_s2x0', 'regismercantpp_hstn_me_s2x0'];
  for (const r of parciales) {
    console.log('===== ' + r + ' (extremos) =====');
    const first = await get('/' + r + '.json?orderBy=' + q + '&limitToFirst=4');
    const last = await get('/' + r + '.json?orderBy=' + q + '&limitToLast=3');
    try {
      for (const [k, v] of Object.entries(JSON.parse(first) || {})) console.log('FIRST KEY=' + k + ' => ' + JSON.stringify(v).slice(0, 450));
      for (const [k, v] of Object.entries(JSON.parse(last) || {})) console.log('LAST  KEY=' + k + ' => ' + JSON.stringify(v).slice(0, 450));
    } catch (e) { console.log('RAW: ' + String(first).slice(0, 200)); }
    console.log('');
  }
})();
