/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core PRD Brand Palette
        navy: {
          primary: '#102A43',
          deep: '#0B1F33',
          secondary: '#183B56',
        },
        brand: {
          accent: '#2F80ED',
          light: '#EAF3FC',
          surface: '#FFFFFF',
          canvas: '#F5F8FC',
        },
        // Harmonized Stitch Surface & Semantic Tokens
        primary: '#00152a',
        'primary-container': '#102a43',
        'on-primary': '#ffffff',
        'on-primary-container': '#7a92b0',
        'primary-fixed': '#d1e4ff',
        'primary-fixed-dim': '#b0c9e8',
        secondary: '#41617e',
        'secondary-container': '#bddeff',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#42627f',
        tertiary: '#001432',
        'tertiary-container': '#002857',
        'on-tertiary-container': '#438ffd',
        'tertiary-fixed': '#d7e3ff',
        'on-tertiary-fixed': '#001b3f',
        'on-tertiary-fixed-variant': '#00458e',
        background: '#F5F8FC',
        surface: '#f8f9ff',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#eef4ff',
        'surface-container': '#e5eeff',
        'surface-container-high': '#dbe9ff',
        'surface-container-highest': '#d1e4ff',
        'on-surface': '#081d30',
        'on-surface-variant': '#43474d',
        outline: '#74777e',
        'outline-variant': '#c3c6ce',
        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(9px)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 7s ease-in-out infinite 0.5s',
      },
    },
  },
  plugins: [],
};
