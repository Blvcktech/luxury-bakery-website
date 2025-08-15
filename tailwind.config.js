/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffef7',
          100: '#fefceb',
          200: '#fcf6d1',
          300: '#f8edaa',
          400: '#f3df7b',
          500: '#ecc654',
          600: '#d9a441',
          700: '#b57d36',
          800: '#926234',
          900: '#78512f',
        },
        brown: {
          50: '#faf7f5',
          100: '#f4ebe6',
          200: '#e8d5cc',
          300: '#d8b9a8',
          400: '#c49782',
          500: '#b37e65',
          600: '#a56b59',
          700: '#89574c',
          800: '#704943',
          900: '#5c3d39',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e9ede3',
          200: '#d4dcc8',
          300: '#b6c4a4',
          400: '#94a67d',
          500: '#7a8d5f',
          600: '#5f714a',
          700: '#4c593c',
          800: '#3f4933',
          900: '#373f2d',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'script': ['Pacifico', 'cursive'],
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 0.8s ease-out',
        'slideInLeft': 'slideInLeft 0.8s ease-out',
        'slideInRight': 'slideInRight 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}