/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:        '#0A0A0F',
        surface:   '#111118',
        border:    '#1E1E2E',
        primary:   '#00FFB2',
        secondary: '#7B2FFF',
        accent:    '#FF6B35',
        warn:      '#FFB800',
        muted:     '#64748B',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}