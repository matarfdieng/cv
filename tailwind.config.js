/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F0F13', // Charbon
        accent: '#D4A843', // Or
        cream: '#F5F3EE', // Crème
        slate: '#1E1E26', // Ardoise
        background: '#0F0F13',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(to bottom, rgba(15, 15, 19, 0.7), rgba(15, 15, 19, 1)), url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2070&auto=format&fit=crop')",
      }
    },
  },
  plugins: [],
}
