export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { navy: '#0F2747', royal: '#2563EB', cyan: '#06B6D4', soft: '#F1F7FC', ink: '#172B4D' },
      fontFamily: { sans: ['"Hind Siliguri"', 'Noto Sans Bengali', 'system-ui', 'sans-serif'], display: ['"Anek Bangla"', '"Hind Siliguri"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 10px 40px -12px rgba(15,39,71,0.18)' },
    },
  },
  plugins: [],
}
