/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Segoe UI", "Roboto", "Arial"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 12px 60px rgba(0,0,0,0.55)",
        neon: "0 0 0 1px rgba(80, 200, 255, 0.2), 0 0 50px rgba(80, 200, 255, 0.18)",
      },
      colors: {
        ink: "#0B0F19",
      },
    },
  },
  plugins: [],
};
