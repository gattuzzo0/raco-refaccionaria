/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        border: 'oklch(0.90 0.01 255 / <alpha-value>)',
        input: 'oklch(0.90 0.01 255 / <alpha-value>)',
        ring: 'oklch(0.46 0.20 274 / <alpha-value>)',
        background: 'oklch(0.985 0 0 / <alpha-value>)',
        foreground: 'oklch(0.28 0.01 255 / <alpha-value>)',
        primary: {
          DEFAULT: 'oklch(0.46 0.20 274 / <alpha-value>)',
          dark: 'oklch(0.34 0.16 274 / <alpha-value>)',
          foreground: 'oklch(0.985 0 0 / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'oklch(0.71 0.18 48 / <alpha-value>)',
          dark: 'oklch(0.63 0.18 48 / <alpha-value>)',
          foreground: 'oklch(0.99 0 0 / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'oklch(0.58 0.22 27 / <alpha-value>)',
          foreground: 'oklch(0.985 0 0 / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'oklch(0.965 0.004 255 / <alpha-value>)',
          foreground: 'oklch(0.50 0.01 255 / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'oklch(0.965 0.004 255 / <alpha-value>)',
          foreground: 'oklch(0.46 0.20 274 / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'oklch(1 0 0 / <alpha-value>)',
          foreground: 'oklch(0.28 0.01 255 / <alpha-value>)',
        },
        card: {
          DEFAULT: 'oklch(1 0 0 / <alpha-value>)',
          foreground: 'oklch(0.28 0.01 255 / <alpha-value>)',
        },
        'secondary-bg': 'oklch(0.965 0.004 255 / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0 4px 24px -8px oklch(0.46 0.20 274 / 0.12)',
        card: '0 2px 12px -4px oklch(0.28 0.01 255 / 0.10)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'marquee': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'marquee': 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
