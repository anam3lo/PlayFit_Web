/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-primary': '#FF4B4B',
        'blue-secondary': '#4A90E2',
        'blue-links': '#2563EB',
        'background': '#F5F5F5',
        'text-default': '#333333',
        'gray-text': '#6B7280',
      },
      fontFamily: {
        'lilita': ['var(--font-lilita-one)', 'cursive'],
        'roboto': ['var(--font-roboto)', 'Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
