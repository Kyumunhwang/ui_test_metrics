/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#3182F6',
          blueDark: '#1B64DA',
          red: '#E53E3E',
          rose: '#F04452',
          charcoal: '#333D4B',
          ink: '#191F28',
          muted: '#6B7684',
          bg: '#F2F4F6',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Segoe UI',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
