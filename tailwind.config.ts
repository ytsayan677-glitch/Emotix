import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // EmotiX Color Palette
        background: '#0a0e27',
        foreground: '#ffffff',
        card: '#1a1f3a',
        'primary-purple': '#9d4edd',
        'primary-purple-glow': '#c77dff',
        'secondary-blue': '#00d9ff',
        'accent-orange': '#ff9500',
        'accent-mint': '#00f5a0',
        'dark-gray': '#13152b',
        'glass-white': 'rgba(255, 255, 255, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #9d4edd 0%, #c77dff 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #00d9ff 0%, #00f5a0 100%)',
        'gradient-accent': 'linear-gradient(135deg, #ff9500 0%, #ffc300 100%)',
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(157, 78, 221, 0.5)',
        'glow-blue': '0 0 20px rgba(0, 217, 255, 0.5)',
        'glow-orange': '0 0 20px rgba(255, 149, 0, 0.5)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      backgroundSize: {
        'shimmer': '1000px 100%',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
