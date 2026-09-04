import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Calorie Calculator UK',
    short_name: 'CalorieCalc UK',
    description: 'Free UK calorie calculator using NHS guidelines. Calculate your daily calorie needs, BMR, TDEE for weight loss.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f7f4',
    theme_color: '#f54e00',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon-maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    categories: ['health', 'fitness', 'lifestyle'],
    lang: 'en-GB',
  }
}
