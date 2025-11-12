/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'embraer-blue': '#003A70',
        'embraer-yellow': '#FFCB00',
      },
      // ADICIONE ESTA SEÇÃO
      backgroundImage: {
        'dot-grid': "radial-gradient(circle at 1px 1px, rgba(0, 58, 112, 0.3) 1px, transparent 0)",
      },
      backgroundSize: {
        'dot-size': "20px 20px",
      }
    },
  },
  plugins: [],
}