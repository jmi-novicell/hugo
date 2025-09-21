// postcss.config.js
const tailwindcss    = require('@tailwindcss/postcss');
const replace        = require('postcss-replace');
const postcssImport  = require('postcss-import');
const presetEnv      = require('postcss-preset-env');
const autoprefixer   = require('autoprefixer');

module.exports = {
  plugins: [
    // 1️⃣ Primero importa cualquier @import
    postcssImport(),

    // 2️⃣ Luego Tailwind (¡ojo al paréntesis!)
    tailwindcss(),

    // 3️⃣ Tu replace sobre el CSS generado
    replace({
      pattern: /align-items:\s*start/g,
      data: { replaceAll: 'align-items: flex-start' },
    }),

    // 4️⃣ Polyfills modernos
    presetEnv({ stage: 1 }),

    // 5️⃣ Y por último Autoprefixer
    autoprefixer({ ignoreUnknownVersions: true }),
  ]
}
