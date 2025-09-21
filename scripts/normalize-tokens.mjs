// scripts/normalize-tokens.mjs
import fs from 'node:fs';
import path from 'node:path';

const inFile  = path.join('assets', 'css', 'tokens.raw.css'); // <- salida del paso 1
const outFile = path.join('assets', 'css', 'tokens.css');     // <- final que usa Hugo

if (!fs.existsSync(inFile)) {
  console.error('❌ Falta', inFile, '(ejecuta merge-tokens primero)');
  process.exit(1);
}

const raw = fs.readFileSync(inFile, 'utf8');
const re = /'([^']+)'\s*:\s*([^;]+);/g;

function sanitizeName(name) {
  return name.replace(/[^a-zA-Z0-9_-]/g, '-');
}

const lines = [];
let m;
while ((m = re.exec(raw)) !== null) {
  const key = sanitizeName(m[1]);
  let val = m[2].trim();
  // si viene entrecomillado 'var(--x)', quita comillas
  if (/^'var\(.+\)'$/.test(val)) val = val.slice(1, -1);
  lines.push(`  --${key}: ${val};`);
}

if (!lines.length) {
  console.error('⚠️ No se encontraron pares \'clave\': valor; en', inFile);
  process.exit(1);
}

const css = `/* Generated — DO NOT EDIT DIRECTLY */\n:root{\n${lines.join('\n')}\n}\n`;
fs.writeFileSync(outFile, css, 'utf8');
console.log('✅ Normalizado →', outFile);
