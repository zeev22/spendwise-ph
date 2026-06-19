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
        sw: {
          page: 'var(--sw-page)',
          'page-gradient-start': 'var(--sw-page-gradient-start)',
          'page-gradient-end': 'var(--sw-page-gradient-end)',
          sidebar: 'var(--sw-sidebar)',
          card: 'var(--sw-card)',
          'card-solid': 'var(--sw-card-solid)',
          surface: 'var(--sw-surface)',
          border: 'var(--sw-border)',
          'border-strong': 'var(--sw-border-strong)',
          accent: 'var(--sw-accent)',
          'accent-light': 'var(--sw-accent-light)',
          'accent-deep': 'var(--sw-accent-deep)',
          'accent-gradient-start': 'var(--sw-accent-gradient-start)',
          'accent-gradient-end': 'var(--sw-accent-gradient-end)',
          plum: 'var(--sw-plum)',
          text: 'var(--sw-text)',
          muted: 'var(--sw-muted)',
          faint: 'var(--sw-faint)',
          success: 'var(--sw-success)',
          warning: 'var(--sw-warning)',
          danger: 'var(--sw-danger)',
          info: 'var(--sw-info)',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'sw-sm': 'var(--sw-shadow-sm)',
        'sw-md': 'var(--sw-shadow-md)',
        'sw-lg': 'var(--sw-shadow-lg)',
        'sw-glow': 'var(--sw-shadow-glow)',
      },
      backdropBlur: {
        'glass': '20px',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
