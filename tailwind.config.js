/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts}",
    "./dist/**/*.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          hover: '#B89320',
          light: '#F5E6A3',
          dark: '#9A7B1C',
          glow: 'rgba(212, 175, 55, 0.35)',
        },
        emerald: {
          deep: '#0F382C',
          sage: '#E2EFEA',
        },
        velvet: {
          midnight: '#141824',
          obsidian: '#0B0D12',
        },
        linen: {
          DEFAULT: '#FBF9F5',
          soft: '#F3EFE6',
          border: '#E7E0D3',
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'glass-dark': '0 12px 40px 0 rgba(0, 0, 0, 0.4)',
      },
      backdropBlur: {
        glass: '16px',
      }
    },
  },
  plugins: [],
}


