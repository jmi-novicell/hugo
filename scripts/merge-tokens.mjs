// scripts/merge-tokens.mjs
import fs from 'node:fs';
import path from 'node:path';

const srcDir   = path.join('assets', 'tokens');     // <- AQUÍ están tus tokens fuente
const outDir   = path.join('assets', 'css');
const outRaw   = path.join(outDir, 'tokens.raw.css');

if (!fs.existsSync(srcDir)) {
  console.error('❌ No existe', srcDir);
  process.exit(1);
}
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.css'));
if (!files.length) {
  console.error('❌ No hay *.css en', srcDir);
  process.exit(1);
}

const raw = files.map(f => fs.readFileSync(path.join(srcDir, f), 'utf8')).join('\n');
fs.writeFileSync(outRaw, raw, 'utf8');
console.log('✅ Merge →', outRaw);
