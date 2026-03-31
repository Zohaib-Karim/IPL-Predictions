/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
      },
      boxShadow: {
        glass: '0 10px 30px rgba(2, 6, 23, 0.12)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(at 10% 20%, rgba(99,102,241,0.18) 0px, transparent 50%), radial-gradient(at 90% 20%, rgba(56,189,248,0.12) 0px, transparent 50%), radial-gradient(at 50% 80%, rgba(59,130,246,0.15) 0px, transparent 50%)',
      },
      animation: {
        shimmer: 'shimmer 1.8s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
