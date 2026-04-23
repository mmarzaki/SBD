/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kaiOrange: "#DE6B28",
        kaiBlue: "#2D2A70",
        kaiGray: "#E5E5E5",
      },
      fontFamily: {
        circular: ["var(--font-circular)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;