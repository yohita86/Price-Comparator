/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0a0a0a',
        light: '#f5f5f5',
        neon: '#00ffff',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
      },
      backgroundImage: {
        'dark-gradient': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 255, 255, 0.3)',
      },
      dropShadow: {
        glow: '0 0 10px rgba(0, 255, 255, 0.5)',
      },
    },
  },
  plugins: [],
}