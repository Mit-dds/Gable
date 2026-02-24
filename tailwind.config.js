/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        figtree: ['"Figtree"', "sans-serif"],
        playfair: ['"Playfair Display"', "serif"],
      },
      colors: {
        "light-blue": "#eef3fa",
        dark: "#0f1114",
        primary: "#004ce5",
        gray: "#3d3f42",
        "deep-dark": "#00091a",
      },
    },
  },
  plugins: [],
};
