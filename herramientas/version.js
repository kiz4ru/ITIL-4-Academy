'use strict';
// Pone en index.html la versión de los archivos para que el navegador no mezcle antiguos y nuevos.
// Uso, después de cada cambio: node herramientas/version.js
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const page = path.join(root, 'index.html');
const LINKS = /((?:src|href)="(?:css|js|datos)\/[^"?]+)(?:\?v=\w*)?"/g;

// La versión sale del contenido: solo cambia si cambia algún archivo.
function currentVersion() {
  const hash = crypto.createHash('sha256');
  for (const folder of ['css', 'datos', 'js']) {
    const names = fs.readdirSync(path.join(root, folder), { recursive: true }).map(name => String(name).replaceAll('\\', '/'));
    for (const name of names.filter(name => /\.(css|js)$/.test(name)).sort()) {
      const text = fs.readFileSync(path.join(root, folder, name), 'utf8').replaceAll('\r\n', '\n');
      hash.update(`${folder}/${name}\n${text}`);
    }
  }
  return hash.digest('hex').slice(0, 8);
}

const withVersion = (html, version) => html.replace(LINKS, `$1?v=${version}"`);

module.exports = { currentVersion, withVersion };

if (require.main === module) {
  const version = currentVersion();
  const html = fs.readFileSync(page, 'utf8');
  const updated = withVersion(html, version);
  if (updated === html) {
    console.log(`La versión ya estaba al día: ${version}`);
  } else {
    fs.writeFileSync(page, updated);
    console.log(`Versión actualizada: ${version}`);
  }
}
