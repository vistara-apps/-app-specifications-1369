/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(142, 76%, 50%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(120, 60%, 40%)',
        surface: 'hsl(240, 10%, 8%)',
        warning: 'hsl(40, 90%, 60%)',
        'text-dark': 'hsl(240, 10%, 20%)',
        'text-light': 'hsl(240, 10%, 90%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 2px 8px hsla(142, 76%, 36%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}