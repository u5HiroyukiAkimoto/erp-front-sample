/** @type {import('tailwindcss').Config} */
module.exports = {
  safelist: [
    { pattern: /^border-/ },
    { pattern: /^bg-/ },
    { pattern: /^text-/ },
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#E0EEFD',
          DEFAULT: '#CFE4FC',
          dark: '#0360C3',
        },
        gray: {
          light: '#F2F2F2',
          DEFAULT: '#707070',
        },
        danger: {
          light: '#fde5e5',
          DEFAULT: '#FF0000',
        },
      },
    },
  },
}
