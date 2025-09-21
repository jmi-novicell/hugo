/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layouts/**/*.html',
    './content/**/*.html',
    './src/**/*.{js,css}',
    './node_modules/flowbite/**/*.js',
  ],
  plugins: [
    require('flowbite/plugin'),
    require('flowbite-typography'),
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
      }
    }
  },
};
  