/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          '"Noto Sans SC"',
          'sans-serif',
        ],
        mono: ['"Pretendard Variable"', '"JetBrains Mono"', 'monospace'],
      },
      colors: {
        toss: {
          blue: '#3182F6',
          blueHover: '#1B64DA',
          blueSoft: '#E8F3FF',
          bg: '#F2F4F6',
          surface: '#FFFFFF',
          border: '#E5E8EB',
          text: '#191F28',
          sub: '#4E5968',
          muted: '#8B95A1',
          green: '#00B87C',
          red: '#F04452',
        },
      },
      boxShadow: {
        toss: '0 2px 16px rgba(0, 0, 0, 0.04)',
        'toss-hover': '0 6px 24px rgba(0, 0, 0, 0.07)',
      },
    },
  },
  plugins: [],
};
