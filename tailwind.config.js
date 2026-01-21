/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',  // Purple
        accent: '#a5b4fc',   // Light purple
        secondary: '#f8fafc', // Light gray
        muted: '#e2e8f0',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],  // Clean modern font
      },
      fontWeight: {
        'body': '500',  // Default body weight
      },
    },
  },
  plugins: [],
}