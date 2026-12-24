/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Clases que Calendar.jsx construye a partir de CALENDAR_CATEGORIES
  safelist: [
    { pattern: /^(bg|text|border)-(accent|green-500|yellow-400|purple-500)$/ },
  ],
  theme: {
    extend: {
      // Paleta de la web. Para cambiar el estilo, basta con editar estos valores.
      colors: {
        page: '#0b0e14', // fondo general
        deep: '#07090d', // pie de página
        surface: '#151a24', // tarjetas, cabecera y menús
        raised: '#202736', // botones secundarios y zonas destacadas
        line: '#2c3445', // bordes y separadores
        ink: '#f3f5f9', // títulos
        soft: '#cfd6e2', // texto
        muted: '#a3adbf', // texto secundario
        accent: {
          DEFAULT: 'rgb(242 87 29 / <alpha-value>)', // rojo anaranjado principal
          strong: '#c9400d', // fondo de botones con texto blanco
          soft: '#ff7a45', // enlaces y texto destacado
          tint: 'rgb(242 87 29 / 0.14)', // fondos suaves
        },
      },
      borderColor: { DEFAULT: '#2c3445' },
    },
  },
  plugins: [],
};
