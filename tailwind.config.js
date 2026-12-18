/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0B1220',
        surface: '#111C2E',
        'surface-elevated': '#152338',
        teal: '#35D0BA',
        amber: '#E9B45B',
        ink: '#E8EDF3',
        muted: '#8A9BB0',
        line: '#1E2D45',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
