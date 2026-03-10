/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:   '#1a3a5c',
        blue:   '#3196dc',
        yellow: '#f9d867',
        banner: '#d4e8f2',
        footer: '#597485',
      },
      fontFamily: {
        sans: ['Ubuntu', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
