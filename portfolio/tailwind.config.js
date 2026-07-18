/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        base: '#0d0d0d',
        surface: '#141414',
        border: '#1f1f1f',
        muted: '#6b6b6b',
        subtle: '#8a8a8a',
        body: '#d4d4d4',
        heading: '#f5f5f5',
        accent: '#6366f1',
      },
    },
  },
  plugins: [],
}
