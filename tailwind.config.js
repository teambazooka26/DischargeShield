export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      colors: {
        blue: {
          DEFAULT: '#1d5fd4',
          light: '#eef4ff',
          mid: '#2d74f5',
          soft: '#dbeafe',
        },
        ink: {
          DEFAULT: '#0d1117',
          2: '#3d4451',
          3: '#6b7280',
          4: '#9ca3af',
        },
        surface: {
          DEFAULT: '#ffffff',
          2: '#f7f8fc',
          3: '#f0f2f8',
        },
        border: {
          DEFAULT: '#e5e8f0',
          2: '#d1d5e0',
        },
        red: {
          DEFAULT: '#c0392b',
          bg: '#fff1f0',
          border: '#fecaca',
        },
        green: {
          DEFAULT: '#15803d',
          bg: '#f0fdf4',
          border: '#bbf7d0',
        },
        amber: {
          DEFAULT: '#92400e',
          bg: '#fffbeb',
          border: '#fde68a',
        },
      },
      keyframes: {
        'reveal-text': {
          '0%': { maxWidth: '0', opacity: '0', transform: 'translateX(-10px)' },
          '100%': { maxWidth: '200px', opacity: '1', transform: 'translateX(0)' }
        }
      },
      animation: {
        'reveal-text': 'reveal-text 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards'
      }
    },
  },
  plugins: [],
}
