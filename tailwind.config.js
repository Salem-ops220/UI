/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a",
        secondary: "#9333ea",
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"],
        inknut: ['Inknut Antiqua', "serif"],
      },
      fontSize: {
        xxs: "0.65rem",
      },
    },
  },
  plugins: [],
}
