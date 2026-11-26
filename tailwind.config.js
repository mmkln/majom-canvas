/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,html}', './index.html'],
  theme: {
    // Tailwind v4 semantic color aliases live in src/styles.css via
    // `@theme inline`, next to the light and dark CSS variable palettes.
    extend: {},
  },
  plugins: [],
};
