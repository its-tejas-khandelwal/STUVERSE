/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode palette
        midnight: '#0B0914',
        'midnight-soft': '#15102A',
        neon: '#00F0FF',
        magenta: '#FF003C',
        // Light mode palette
        lilac: '#E6D6FF',
        mint: '#C8F5E0',
        indigo: '#1A1A6E',
        frost: 'rgba(255,255,255,0.65)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(0,240,255,0.55), 0 0 40px rgba(255,0,60,0.25)',
        'frost': '0 8px 32px rgba(31,38,135,0.18)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 12s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0,240,255,0.4)' },
          '50%': { boxShadow: '0 0 35px rgba(0,240,255,0.9), 0 0 60px rgba(255,0,60,0.35)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundImage: {
        'aurora-light': 'linear-gradient(120deg, #E6D6FF 0%, #C8F5E0 50%, #FFE4F1 100%)',
        'aurora-dark': 'linear-gradient(120deg, #0B0914 0%, #15102A 50%, #1A0A22 100%)',
      },
    },
  },
  plugins: [],
};
