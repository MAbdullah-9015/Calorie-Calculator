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
        sans: ['var(--font-sans)', ...themeConfig.font.sansStack],
        display: ['var(--font-display)', ...themeConfig.font.displayStack],
        serif: ['var(--font-display)', ...themeConfig.font.displayStack],
        mono: ['var(--font-mono)', ...themeConfig.font.monoStack],
      },
      colors: {
        cursor: {
          primary: themeConfig.colors.primary,
          'primary-active': themeConfig.colors.primaryActive,
          ink: themeConfig.colors.ink,
          body: themeConfig.colors.body,
          'body-strong': themeConfig.colors.bodyStrong,
          muted: themeConfig.colors.muted,
          'muted-soft': themeConfig.colors.mutedSoft,
          hairline: themeConfig.colors.hairline,
          'hairline-soft': themeConfig.colors.hairlineSoft,
          'hairline-strong': themeConfig.colors.hairlineStrong,
          canvas: themeConfig.colors.canvas,
          'canvas-soft': themeConfig.colors.canvasSoft,
          'surface-card': themeConfig.colors.surfaceCard,
          'surface-strong': themeConfig.colors.surfaceStrong,
          'on-primary': themeConfig.colors.onPrimary,
          error: themeConfig.colors.semanticError,
          success: themeConfig.colors.semanticSuccess,
          'timeline-thinking': themeConfig.colors.timelineThinking,
          'timeline-grep': themeConfig.colors.timelineGrep,
          'timeline-read': themeConfig.colors.timelineRead,
          'timeline-edit': themeConfig.colors.timelineEdit,
          'timeline-done': themeConfig.colors.timelineDone,
        },
        brand: {
          'near-black': themeConfig.colors.ink,
          'warm-dark': themeConfig.colors.body,
          'dark-green': themeConfig.colors.ink,
          'wise-green': themeConfig.colors.primary,
          'light-mint': '#f4ede0',
          'light-surface': themeConfig.colors.canvasSoft,
          canvas: themeConfig.colors.canvas,
          gray: themeConfig.colors.muted,
          danger: themeConfig.colors.semanticError,
        },
      },
      borderRadius: {
        none: themeConfig.radius.none,
        xs: themeConfig.radius.xs,
        sm: themeConfig.radius.sm,
        md: themeConfig.radius.md,
        lg: themeConfig.radius.lg,
        xl: themeConfig.radius.xl,
        card: themeConfig.radius.lg,
        pill: themeConfig.radius.pill,
      },
      letterSpacing: {
        'display-mega': '-0.4px',
        'display-lg': '-0.2px',
        'display-md': '-0.1px',
        'display-sm': '0px',
      },
    },
  },
  plugins: [],
}

export default config
