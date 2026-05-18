/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        primary: '#0a0a0a',
        secondary: '#f5f5f0',
        accent: '#e8ff00',
        muted: '#888888',
        border: '#e0e0e0',
      },
    },
  },
  plugins: [],
}
