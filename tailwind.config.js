/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0B0D0C',
        charcoal: '#111412',
        ink: '#F8FAFC',
        muted: '#9CA3AF',
        emerald: {
          500: '#22C55E',
          600: '#16A34A',
        },
      },
      animation: {
        'spin-slow': 'spin 22s linear infinite',
      },
    },
  },
  plugins: [],
};
