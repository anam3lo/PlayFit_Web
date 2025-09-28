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
        'gray-placeholder': '#9CA3AF',
        'white': '#FFFFFF',
        'black': '#000000',
      },
      fontFamily: {
        'lilita': ['var(--font-lilita-one)', 'cursive'],
        'roboto': ['var(--font-roboto)', 'Arial', 'Helvetica', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  },
  important: true,
};
