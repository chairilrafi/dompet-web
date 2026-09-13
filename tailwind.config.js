/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        ink: {
          950: 'rgb(var(--c-bg) / <alpha-value>)',
          900: 'rgb(var(--c-elevated) / <alpha-value>)',
        },
        elevated: 'rgb(var(--c-elevated) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--c-surface) / var(--c-surface-a))',
          card: 'rgb(var(--c-surface) / var(--c-surface-a))',
          solid: 'rgb(var(--c-elevated) / <alpha-value>)',
        },
        hover: {
          DEFAULT: 'rgb(var(--c-hover) / var(--c-hover-a))',
          strong: 'rgb(var(--c-hover) / var(--c-hover-strong-a))',
        },
        scrim: 'rgb(var(--c-scrim) / var(--c-scrim-a))',
        line: {
          DEFAULT: 'rgb(var(--c-line) / var(--c-line-a))',
          strong: 'rgb(var(--c-line) / var(--c-line-strong-a))',
          faint: 'rgb(var(--c-line) / var(--c-line-faint-a))',
        },
        fg: {
          DEFAULT: 'rgb(var(--c-fg) / <alpha-value>)',
          primary: 'rgb(var(--c-fg) / <alpha-value>)',
          secondary: 'rgb(var(--c-fg-secondary) / <alpha-value>)',
          muted: 'rgb(var(--c-fg-muted) / <alpha-value>)',
        },
        brand: {
          DEFAULT: 'rgb(var(--c-brand) / <alpha-value>)',
          bright: 'rgb(var(--c-brand-bright) / <alpha-value>)',
          dim: 'rgb(var(--c-brand) / var(--c-brand-dim-a))',
        },
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
        onbrand: 'rgb(var(--c-on-brand) / <alpha-value>)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        fadeup: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite',
        fadeup: 'fadeup 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
