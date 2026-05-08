/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"]
      },
      colors: {
        ink: "#050505",
        coal: "#0b0b0d",
        ember: "#ff7a18",
        gold: "#f8c14a",
        champagne: "#ffe8aa"
      },
      boxShadow: {
        glow: "0 0 40px rgba(248, 193, 74, 0.24)",
        ember: "0 0 46px rgba(255, 122, 24, 0.2)"
      },
      backgroundImage: {
        "radial-gold": "radial-gradient(circle at 50% 0%, rgba(248,193,74,.26), transparent 36%)",
        "lion-gradient": "linear-gradient(135deg, #f8c14a 0%, #ff7a18 55%, #fff2c4 100%)"
      }
    }
  },
  plugins: []
};
