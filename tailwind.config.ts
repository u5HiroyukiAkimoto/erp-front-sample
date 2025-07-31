/** @type {import('tailwindcss').Config} */
module.exports = {
  safelist: [
    { pattern: /^border-/ },
    { pattern: /^bg-/ },
    { pattern: /^text-/ },
    {
      pattern: /^grid-cols-([1-9]|1[0-2])$/,
    },
    {
      pattern: /^col-span-([1-9]|1[0-2])$/,
    },
    '!bg-primary-ldark',
    '!bg-primary-light',
    '!bg-primary-lighten5',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#E0EEFD',
          DEFAULT: '#CFE4FC',
          ldark: '#C9E0F7', // little dark
          lighten5: '#87CEFA',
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
