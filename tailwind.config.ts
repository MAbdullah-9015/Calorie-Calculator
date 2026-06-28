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
        mono: [...themeConfig.font.monoStack],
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
          'dark-green': '#1f8a65',
          'wise-green': '#1f8a65',
          'light-mint': '#e8f5f0',
          'light-surface': themeConfig.colors.canvasSoft,
          canvas: themeConfig.colors.canvas,
        },
      },
      borderRadius: {
        none: themeConfig.radius.none,
        xs: themeConfig.radius.xs,
        sm: themeConfig.radius.sm,
        md: themeConfig.radius.md,
        lg: themeConfig.radius.lg,
        xl: themeConfig.radius.xl,
        pill: themeConfig.radius.pill,
      },
      letterSpacing: {
        'display-mega': '-2.16px',
        'display-lg': '-0.72px',
        'display-md': '-0.325px',
        'display-sm': '-0.11px',
      },
    },
  },
  plugins: [],
}

export default config
