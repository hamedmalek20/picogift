/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#F5D121',
          dark: '#DDBA0A',
          soft: '#FBF3C8',
        },
        cream: '#F4F3EF',
        ink: {
          DEFAULT: '#34363A',
          light: '#4A4D52',
        },
        fog: '#E7E5DF',
        steel: '#74777D',
      },
      fontFamily: {
        sans: ['IRANSansX', 'Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -8px rgba(52, 54, 58, 0.14)',
        lift: '0 18px 40px -12px rgba(52, 54, 58, 0.22)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--r, 0deg))' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
