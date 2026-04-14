export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#070B14',
        lunar: '#5e94ff',
        neon: '#8abcff',
        glow: '#b2e0ff',
      },
      boxShadow: {
        neon: '0 24px 80px rgba(92, 148, 255, 0.18)',
      },
      backgroundImage: {
        'midnight-glow': 'radial-gradient(circle at top, rgba(79,126,255,0.16), transparent 24%), radial-gradient(circle at 20% 12%, rgba(179,92,255,0.14), transparent 18%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
