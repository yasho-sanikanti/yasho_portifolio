/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        tbg: 'var(--color-bg)',
        tsurface: 'var(--color-surface)',
        tglass: 'var(--color-glass)',
        tborder: 'var(--color-border)',
        tprimary: 'var(--color-primary)',
        tsecondary: 'var(--color-secondary)',
        tsuccess: 'var(--color-success)',
        tnegative: 'var(--color-negative)',
        ttext: 'var(--color-text)',
        ttextMuted: 'var(--color-text-muted)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
