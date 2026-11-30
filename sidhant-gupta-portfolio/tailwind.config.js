/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        matte: '#080808',
        charcoal: '#111111',
        obsidian: '#16161A',
        purple: {
          luxury: '#7952A0',
          deep: '#533573',
          glow: '#9B72C7',
        },
        silver: {
          muted: '#C0C0C0',
          metallic: '#8A8D93',
          bright: '#E2E2E6',
        },
        offwhite: '#F5F5F5',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'radial-purple': 'radial-gradient(circle at center, rgba(121, 82, 160, 0.16) 0%, transparent 70%)',
        'radial-silver': 'radial-gradient(circle at center, rgba(192, 192, 192, 0.1) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
