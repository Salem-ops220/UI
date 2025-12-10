/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/*", "./src/*"],
  theme: {
    extend: {
      colors: {
        primary: "#314584",
        secondary: "#ff3946",
        tertiary: "#8e7578",
      },
      fontFamily: {
        body: ["Work Sans"],
      },
      fontSize: {
        navSize: "24px",
        heroSize: "74px",
        pSize: "18px",
      },
    },
  },
  plugins: [],
}

