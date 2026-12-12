const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'www');
if (fs.existsSync(out)) fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const entry of ['index.html', 'css', 'js', 'vendor', 'nihongozero_chibi.png']) {
  const src = path.join(root, entry);
  if (!fs.existsSync(src)) throw new Error(`Missing required web asset: ${entry}`);
  fs.cpSync(src, path.join(out, entry), { recursive: true });
}
console.log('Web assets copied to www/ for local Android bundling.');
