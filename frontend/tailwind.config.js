/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#018A8D',
          700: '#017477',
          600: '#018A8D',
          100: '#E0F5F5',
        },
        secondary: {
          DEFAULT: '#00B6B2',
          700: '#009A98',
          600: '#00B6B2',
          100: '#E0FBFA',
        },
        accent: {
          DEFAULT: '#FF9658',
          700: '#E17E43',
          600: '#FF9658',
          100: '#FFF1E9',
        },
        warning: {
          DEFAULT: '#FD5A19',
          700: '#E24C0F',
          600: '#FD5A19',
          100: '#FFE9E1',
        },
        danger: {
          DEFAULT: '#F52F04',
          700: '#D62800',
          600: '#F52F04',
          100: '#FFE6E0',
        },
      },
    },
  },
  plugins: [],
}
