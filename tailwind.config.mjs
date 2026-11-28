/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#0a101d',
        surface: {
          low: '#0e1626',
          container: '#111b2e',
          high: '#17243c',
        },
        primary: {
          DEFAULT: '#dfaa5b',
          container: '#2b261c',
          onContainer: '#f5dcb0',
        },
        tertiary: '#7cc4e8',
        positive: '#52d19c',
        coral: '#e07a5f',
        outline: {
          DEFAULT: '#384d73',
          variant: '#21304d',
        },
        onSurface: {
          DEFAULT: '#f2ece1',
          variant: '#9ba8bf',
        },
      },
      fontFamily: {
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};