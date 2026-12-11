/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette taken from the JGM logo
        jgm: {
          red: '#D3141C', // "JGM" lettering
          'red-dark': '#A00C12',
          blue: '#1D6FB8', // globe ocean
          sky: '#2CB5E8', // tagline ribbon
          navy: '#0A2342', // deep globe shadow
          gold: '#F6B91A', // map highlights
          green: '#3E9B3A', // land
          cream: '#FFF8EC',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
      },
      keyframes: {
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 60s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
