/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-charcoal': '#101214',
        'royal-violet': '#7C3AED',
        'royal-violet-light': '#8B5CF6',
        'royal-violet-dark': '#6D28D9',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(16, 18, 20, 0.8) 100%)',
        'pulse-glow': 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, rgba(124, 58, 237, 0) 70%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(124, 58, 237, 0.15)',
        'glow': '0 0 20px rgba(124, 58, 237, 0.5), 0 0 40px rgba(124, 58, 237, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
