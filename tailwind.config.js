/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        sans: ['Roboto', 'sans-serif'], // Make Roboto the default sans-serif
        serif: ['Merriweather', 'serif'], // Create a custom 'serif' font family
        mono: ['Menlo', 'monospace'], // Create a custom 'mono' font family
        display: ['Inter', 'sans-serif'], // Create a custom 'display' font family
        heading: ['Inter', 'sans-serif'], // Create a custom 'heading' font family

      },
      fontSize: {
        'lg': '1.125rem',
      },
      fontWeight: {
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  plugins: [],
  darkMode: 'class'
}
