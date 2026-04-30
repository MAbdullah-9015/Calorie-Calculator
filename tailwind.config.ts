import type { Config } from 'tailwindcss'
import { themeConfig } from './src/lib/theme'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [...themeConfig.font.sansStack],
        display: [...themeConfig.font.displayStack],
      },
      colors: {
        emerald: { ...themeConfig.colors.emerald },
        teal: { ...themeConfig.colors.teal },
        brand: {
          'near-black': themeConfig.colors.nearBlack,
          'wise-green': themeConfig.colors.wiseGreen,
          'dark-green': themeConfig.colors.darkGreen,
          'light-mint': themeConfig.colors.lightMint,
          'pastel-green': themeConfig.colors.pastelGreen,
          'warm-dark': themeConfig.colors.warmDark,
          'warm-light': themeConfig.colors.warmLight,
          gray: themeConfig.colors.gray,
          'light-surface': themeConfig.colors.lightSurface,
          positive: themeConfig.colors.positive,
          danger: themeConfig.colors.danger,
          warning: themeConfig.colors.warning,
          'background-accent': themeConfig.colors.backgroundAccent,
          'bright-orange': themeConfig.colors.brightOrange,
          canvas: themeConfig.colors.canvas,
        },
      },
      borderRadius: {
        input: themeConfig.radius.input,
        card: themeConfig.radius.card,
        'card-lg': themeConfig.radius.cardLarge,
        pill: themeConfig.radius.pill,
      },
      boxShadow: {
        ring: themeConfig.shadow.ring,
      },
    },
  },
  plugins: [],
}

export default config
