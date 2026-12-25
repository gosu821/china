/** @type {import('tailwindcss').Config} */
// Design system "Hán Ngữ Nói" (ui-ux-pro-max): learning indigo + progress green, soft clay surfaces.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF2FF', 100: '#E0E7FF', 200: '#C7D2FE', 300: '#A5B4FC', 400: '#818CF8',
          500: '#6366F1', 600: '#4F46E5', 700: '#4338CA', 800: '#3730A3', 900: '#312E81'
        },
        speak: { 50: '#FFF7ED', 100: '#FFEDD5', 200: '#FED7AA', 400: '#FB923C', 700: '#C2570C', 800: '#9A3412' },
        go: { 50: '#F0FDF4', 600: '#15803D', 700: '#166534' }
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        display: ['"Baloo 2"', '"Be Vietnam Pro"', 'sans-serif']
      },
      boxShadow: {
        sm: '0 3px 0 rgba(49,46,129,.06), 0 6px 16px -8px rgba(49,46,129,.25)',
        DEFAULT: '0 4px 0 rgba(49,46,129,.08), 0 10px 22px -10px rgba(49,46,129,.35)'
      }
    }
  },
  plugins: []
};
