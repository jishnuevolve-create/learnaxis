/** @type {import('tailwindcss').Config} */
// Palette taken from the Learn Axis logo: deep teal field + orange "x".
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF5F4',
          100: '#DCEBEA',
          200: '#B5D3D1',
          300: '#7FB0AE',
          400: '#3F8589',
          500: '#1C6A71',
          600: '#0B5961',
          700: '#01474F', // logo background
          800: '#013A40',
          900: '#012A2F',
          950: '#011E22',
        },
        accent: {
          50: '#FDF3EC',
          100: '#FBE5D6',
          200: '#F6C8A8',
          400: '#EE8E59',
          500: '#E8763A', // logo "x"
          600: '#B9531D', // text on light bg / white text on it (AA contrast)
          700: '#97421A',
        },
        paper: '#F8F6F1',
        ink: { DEFAULT: '#10282B', soft: '#56686A' },
        line: '#E5E1D7',
        whatsapp: { DEFAULT: '#25D366', dark: '#1DA851' },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Outfit', '"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,40,43,0.04), 0 6px 20px -10px rgba(16,40,43,0.12)',
        card: '0 1px 2px rgba(16,40,43,0.05), 0 20px 44px -24px rgba(1,71,79,0.30)',
        lift: '0 30px 60px -28px rgba(1,42,47,0.45)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: 0, transform: 'translateY(14px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(.2,.7,.2,1) both',
      },
    },
  },
  plugins: [],
};
