/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette taken from the JGM logo, muted slightly for print-like pages
        jgm: {
          red: '#B3121A', // "JGM" lettering
          'red-dark': '#8A0D13',
          blue: '#1C5C99', // globe ocean
          sky: '#7FB8D9', // tagline ribbon (softened)
          navy: '#14213D', // ink
          gold: '#C9952B', // map highlights (antique)
          green: '#3F6B35', // land
          cream: '#F6F1E7', // paper
          paper: '#FBF8F2',
          rule: '#E3DACB', // hairline borders on paper
        },
      },
      fontFamily: {
        serif: ['"Libre Caslon Text"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
      },
      // Keep corners modest: big pill/blob radii read as template-made
      borderRadius: {
        xl: '0.375rem',
        '2xl': '0.375rem',
        '3xl': '0.5rem',
      },
      // Flat, close shadows instead of large soft glows
      boxShadow: {
        sm: '0 1px 0 rgba(20,33,61,0.06)',
        DEFAULT: '0 1px 2px rgba(20,33,61,0.08)',
        md: '0 1px 2px rgba(20,33,61,0.08)',
        lg: '0 2px 4px rgba(20,33,61,0.08)',
        xl: '0 2px 6px rgba(20,33,61,0.10)',
        '2xl': '0 3px 8px rgba(20,33,61,0.12)',
      },
      fontWeight: {
        extrabold: '700',
        black: '700',
      },
    },
  },
  plugins: [],
};
