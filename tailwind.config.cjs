/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        fg: "#E5FFF6",
        accent: "#00FFCC",
        muted: "rgba(255,255,255,0.15)",
      },
      fontFamily: {
        inter: ["Inter","sans-serif"]
      }
    },
  },
  plugins: [],
};
