import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        // Fitcalo-inspired palette
        coral: {
          50: '#FEF5F3',
          100: '#FDE9E5',
          200: '#FBD6CF',
          300: '#F7B8AC',
          400: '#F08D7A',
          500: '#E8705A',
          600: '#D4533C',
          700: '#B2422F',
          800: '#93392A',
          900: '#7A3428',
        },
        lime: {
          50: '#F7F8EC',
          100: '#EEF0D8',
          200: '#E4E8B8',
          300: '#D4D98D',
          400: '#C5CB6A',
          500: '#A9B346',
          600: '#859034',
          700: '#666E2B',
          800: '#525827',
          900: '#454A24',
        },
        charcoal: {
          50: '#F6F6F6',
          100: '#E7E7E7',
          200: '#D1D1D1',
          300: '#B0B0B0',
          400: '#888888',
          500: '#6D6D6D',
          600: '#5D5D5D',
          700: '#4F4F4F',
          800: '#454545',
          900: '#2D2D2D',
          950: '#1A1A1A',
        },
        lavender: {
          50: '#F8F6FC',
          100: '#F0EDF8',
          200: '#E3DCF2',
          300: '#D0C3E8',
          400: '#C5B4E3',
          500: '#A48CC9',
          600: '#8F6FB4',
          700: '#79599A',
          800: '#654A7F',
          900: '#543F68',
        },
        sunshine: {
          50: '#FEFCE8',
          100: '#FDF9C4',
          200: '#FCF18C',
          300: '#F9E44A',
          400: '#F5D547',
          500: '#E5BC16',
          600: '#C6930F',
          700: '#9E6B10',
          800: '#835415',
          900: '#704518',
        },
      },
    },
  },
  plugins: [],
}

export default config
