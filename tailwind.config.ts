import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#000000',
          surface: '#0a0a0a',
          surface2: '#121212',
          surface3: '#1a1a1a',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.06)',
          accent: 'rgba(255,255,255,0.15)',
        },
        text: {
          primary: '#f4f4f5',
          muted: '#8e8e93',
          heading: '#ffffff',
        },
        brand: {
          DEFAULT: '#ffffff',
          light: '#f4f4f5',
          lighter: '#fafafa',
          dark: '#e4e4e7',
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#3b82f6',
        status: {
          moving: '#10b981',
          stopped: '#f59e0b',
          delayed: '#ef4444',
          idle: '#6b7280',
          sos: '#dc2626',
          maintenance: '#a1a1aa',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)',
        glow: '0 0 40px rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
}
export default config

