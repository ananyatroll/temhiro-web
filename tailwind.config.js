/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0D14',
        slateCard: '#131926',
        slateElevated: '#1A2337',
        borderCrisp: 'rgba(255, 255, 255, 0.08)',
        emeraldPrimary: '#10B981',
        emeraldDark: '#059669',
        imperialIndigo: '#1E1B4B',
        cyanGlow: '#38BDF8',
        ethioGold: '#F59E0B',
        redAccent: '#EF4444',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Noto Sans Ethiopic', 'sans-serif'],
        geezer: ['Noto Sans Ethiopic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
