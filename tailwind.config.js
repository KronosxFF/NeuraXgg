/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
    "./types/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
      },
      colors: {
        'neura-cyan': '#06b6d4',
        'neura-purple': '#a855f7',
        'neura-green': '#22c55e',
        'neura-yellow': '#eab308',
        'neura-red': '#ef4444',
      },
      boxShadow: {
        'glow-cyan': '0 0 5px rgba(6, 182, 212, 0.8), 0 0 10px rgba(6, 182, 212, 0.6), 0 0 15px rgba(6, 182, 212, 0.4)',
        'glow-purple': '0 0 5px rgba(168, 85, 247, 0.8), 0 0 10px rgba(168, 85, 247, 0.6), 0 0 15px rgba(168, 85, 247, 0.4)',
        'glow-green': '0 0 5px rgba(34, 197, 94, 0.8), 0 0 10px rgba(34, 197, 94, 0.6)',
        'glow-yellow': '0 0 5px rgba(234, 179, 8, 0.8), 0 0 10px rgba(234, 179, 8, 0.6)',
        'glow-red': '0 0 5px rgba(239, 68, 68, 0.8), 0 0 10px rgba(239, 68, 68, 0.6)',
      },
      textShadow: {
        'glow-cyan': '0 0 5px rgba(6, 182, 212, 0.8), 0 0 8px rgba(6, 182, 212, 0.6)',
        'glow-purple': '0 0 5px rgba(168, 85, 247, 0.8), 0 0 8px rgba(168, 85, 247, 0.6)',
      }
    },
  },
  plugins: [],
}
