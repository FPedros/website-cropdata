/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#2BA36B',
          teal: '#1B8B7E',
          navy: '#0F2133',
          blue: '#0B2C4A',
          sand: '#E9F2EC',
          lime: '#CBF563',
        },
      },
      backgroundImage: {
        'mesh-green':
          'radial-gradient(circle at 20% 20%, rgba(43,163,107,0.18), transparent 25%), radial-gradient(circle at 80% 0%, rgba(17,74,111,0.25), transparent 32%), radial-gradient(circle at 60% 70%, rgba(15,33,51,0.4), transparent 35%)',
        'grid-light':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 20px 50px rgba(17, 132, 109, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseLine: {
          '0%': { opacity: 0, transform: 'translateX(-10%)' },
          '50%': { opacity: 0.6, transform: 'translateX(5%)' },
          '100%': { opacity: 0, transform: 'translateX(15%)' },
        },
        sweep: {
          '0%': { transform: 'translateX(-30%)' },
          '100%': { transform: 'translateX(130%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out infinite 1s',
        sweep: 'sweep 9s ease-in-out infinite',
        pulseLine: 'pulseLine 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
