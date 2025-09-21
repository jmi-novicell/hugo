import { readFile, writeFile, mkdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import fg from "fast-glob";
import svgstore from "svgstore";
import { optimize } from "svgo";
import { createHash } from "node:crypto";

const ICONS_DIR = "src/icons";
const OUT_DIR = "static/sprites";

const svgoConfigFor = (prefix) => ({
  multipass: true,
  plugins: [
    // 1) preset por defecto con precisión
    { name: "preset-default", params: { floatPrecision: 2 } },

    // 2) Mantener siempre el viewBox (declarado fuera del preset)
    { name: "removeViewBox", active: false },

    // 3) Prefijar ids internos por icono (gradientes, masks…)
    { name: "prefixIds", params: { prefix } },

    // 4) Quitar width/height para que escale por viewBox
    { name: "removeDimensions", active: true },
  ],
});

const files = (await fg("**/*.svg", { cwd: ICONS_DIR, absolute: true }))
  .sort((a, b) => a.localeCompare(b));

if (!files.length) {
  console.error("No se encontraron SVGs en", ICONS_DIR);
  process.exit(1);
}

const sprites = svgstore({ cleanSymbols: true, inline: false, svgAttrs: {
  "aria-hidden": "true",
  "focusable": "false"
}});

const names = [];
const strokeDominant = new Set();

for (const file of files) {
  const base = basename(file, extname(file))
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9-_]/g, "")
    .toLowerCase();

  try {
    const raw = await readFile(file, "utf8");
    const { data } = optimize(raw, svgoConfigFor(`i-${base}-`));

    // 1) ¿icono de trazo?
    const hasColoredFill = /fill=(['"])(?!none|url\()[^'"]+\1/i.test(data);
    const hasStrokeAttr  = /stroke=|stroke-width=/i.test(data);
    const isStrokeDominant = hasStrokeAttr && !hasColoredFill;
    if (isStrokeDominant) strokeDominant.add(base);

    // 2) Normaliza atributos de color
    let data2 = data
      // quita fills con color directo (mantén 'none' y 'url(...)')
      .replace(/fill=(['"])([^'"]+)\1/gi, (m, q, val) => {
        if (/^(none|url\()/i.test(val)) return m;
        return "";
      })
      // stroke directo => currentColor (mantén 'none' y 'url(...)')
      .replace(/stroke=(['"])([^'"]+)\1/gi, (m, q, val) => {
        if (/^(none|url\()/i.test(val)) return m;
        return 'stroke="currentColor"';
      });

    sprites.add(base, data2);
    names.push(base);
  } catch (err) {
    console.error("❌ Error optimizando:", file, "\n", err?.message || err);
  }
}

// 3) Ensambla sprite con estrategia por símbolo
await mkdir(OUT_DIR, { recursive: true });
let sprite = sprites.toString();

sprite = sprite.replace(
  /<symbol\b([^>]*)>([\s\S]*?)<\/symbol>/g,
  (m, attrs, inner) => {
    const idMatch = attrs.match(/\bid="([^"]+)"/);
    const id = idMatch ? idMatch[1] : null;

    if (id && strokeDominant.has(id)) {
      // Trazo: garantiza fill="none" a nivel de symbol
      const newAttrs = /\bfill=/.test(attrs) ? attrs : `${attrs} fill="none"`;
      return `<symbol${newAttrs}>${inner}</symbol>`;
    } else {
      // Sólido: heredar color de texto
      const newAttrs = /\bfill=/.test(attrs) ? attrs : `${attrs} fill="currentColor"`;
      return `<symbol${newAttrs}>${inner}</symbol>`;
    }
  }
);

// 4) Hash para cache busting
const hash = createHash("sha1").update(sprite).digest("hex").slice(0, 8);
const outFile = `icons.${hash}.svg`;

// 5) Escribe outputs
await writeFile(join(OUT_DIR, outFile), sprite, "utf8");

// Manifest (Hugo / WP / lo que uses para inyectar ruta)
await mkdir("data", { recursive: true });
await writeFile(
  "data/icons.json",
  JSON.stringify({ file: `/${OUT_DIR}/${outFile}`, icons: names, count: names.length }, null, 2),
  "utf8"
);

console.log(`✅ Sprite  → ${join(OUT_DIR, outFile)} | ${names.length} iconos`);
console.log(`✅ Manifest → data/icons.json`);
