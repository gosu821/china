/** @type {import('tailwindcss').Config} */
// Design system "Hán Ngữ Nói" (ui-ux-pro-max): learning indigo + progress green, soft clay surfaces.
// Colours come from CSS variables (src/index.css), which flip in dark mode.
const scale = (name, steps) => Object.fromEntries(steps.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { white: '#FFFFFF', card: 'rgb(var(--surface-0) / <alpha-value>)', brand: scale('brand', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]), speak: scale('speak', [50, 100, 200, 400, 700, 800]), go: scale('go', [50, 600, 700]), slate: scale('slate', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]), red: scale('red', [50, 100, 200, 400, 600, 700]), amber: scale('amber', [50, 100, 200, 300, 600, 700, 800, 900]), emerald: scale('emerald', [50, 100, 200, 400, 600, 700, 800]), sky: scale('sky', [50, 100, 200, 600, 700, 800]) },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        display: ['"Baloo 2"', '"Be Vietnam Pro"', 'sans-serif']
      },
      boxShadow: {
        sm: '0 3px 0 var(--edge-soft), 0 6px 16px -8px rgba(49,46,129,.25)',
        DEFAULT: '0 4px 0 var(--edge-soft), 0 10px 22px -10px rgba(49,46,129,.35)'
      }
    }
  },
  plugins: []
};
