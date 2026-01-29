/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // Azul oscuro elegante
        secondary: '#334155', // Gris azulado
        accent: '#2563eb',  // Azul eléctrico para acciones
      }
    },
  },
  plugins: [],
}