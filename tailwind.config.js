/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        os: {
          fg: "#f5f5f7",
          muted: "rgba(255,255,255,0.55)",
          hover: "rgba(255,255,255,0.08)",
          line: "rgba(255,255,255,0.1)",
        },
      },
    },
  },
  plugins: [],
};
