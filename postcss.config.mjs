/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // <--- Aquí está el cambio clave (antes era 'tailwindcss')
    autoprefixer: {},
  },
};

export default config;