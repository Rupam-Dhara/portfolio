/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080C14',
          900: '#0B1220',
          800: '#101A2E',
          700: '#141B2D',
          600: '#1B2540',
          500: '#22304A',
        },
        cyan: {
          accent: '#3ED9C4',
        },
        amber: {
          accent: '#F2B84B',
        },
        coral: {
          accent: '#F2705E',
        },
        mist: '#E7EAF0',
        dim: '#8C97AD',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(62,217,196,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(62,217,196,0.06) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        blink: 'blink 1.1s steps(1) infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
