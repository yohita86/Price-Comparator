/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        light: "#ffffff",
        neon: "#c299ff",      // lila neon
        neonSoft: "#e0cfff",  // hover delicado
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        orbitron: ["Orbitron", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 15px #c299ff", // glow lila suave
      },
    },
  },
  plugins: [],
};
