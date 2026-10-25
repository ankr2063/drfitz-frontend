import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Brand palette taken from the DrFitz logo
      colors: {
        navy: {
          50: '#f2f6f8',
          100: '#e1eaef',
          200: '#c3d4de',
          600: '#2b5269',
          700: '#234459',
          800: '#1d3b4f',
          900: '#152c3b',
          950: '#0c1c26',
        },
        leaf: {
          50: '#f1f8ee',
          100: '#dff0d8',
          200: '#bfe0b2',
          400: '#7bbd68',
          500: '#5aa548',
          600: '#4a8c3a',
          700: '#3c722f',
        },
        aqua: {
          50: '#ecf9fd',
          100: '#d2f0f9',
          400: '#3cbde0',
          500: '#17a2c8',
          600: '#1287a8',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgb(16 40 56 / 0.04), 0 8px 24px -8px rgb(16 40 56 / 0.12)',
        lift: '0 2px 4px rgb(16 40 56 / 0.06), 0 20px 40px -12px rgb(16 40 56 / 0.25)',
      },
    },
  },
  plugins: [],
}
export default config
