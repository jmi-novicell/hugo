// scripts/sync-images.mjs
import { stat, mkdir, cp } from "node:fs/promises";

const SRC = "src/images";
const DEST = "static/images";

try {
  // Si no existe la carpeta de origen, salimos sin error
  await stat(SRC).catch(() => { 
    console.log(`ℹ️ No hay carpeta ${SRC}, nada que copiar.`); 
    process.exit(0);
  });

  await mkdir(DEST, { recursive: true });
  // Copia recursiva, sobreescribe si cambian archivos
  await cp(SRC, DEST, { recursive: true, force: true, dereference: true });

  console.log(`🖼️  Imágenes sincronizadas: ${SRC} → ${DEST}`);
} catch (err) {
  console.error("❌ Error sincronizando imágenes:", err?.message || err);
  process.exit(1);
}
