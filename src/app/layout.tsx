import type { Metadata, Viewport } from 'next'
import { Fraunces, Source_Sans_3, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { themeConfig } from '@/lib/theme'

const display = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
})

const sans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.caloriecalculator.uk'),
  title: {
    default: 'Calorie Calculator UK — Free NHS Aligned BMR & TDEE Tool',
    template: '%s | CalorieCalculator.uk'
  },
  description: 'Free UK calorie calculator using NHS guidelines. Calculate your daily calorie needs, BMR, TDEE for weight loss. Supports Stones/Pounds, Metric. Trusted by thousands of UK users.',
  keywords: [
    'calorie calculator UK',
    'calorie calculator',
    'BMR calculator',
    'TDEE calculator',
    'weight loss calculator UK',
    'NHS calorie deficit',
    'how many calories should I eat',
    'calorie calculator stones',
    'calorie counter UK',
    'daily calorie intake',
    'calorie deficit calculator',
    'maintenance calories',
    'calories to lose weight UK'
  ],
  authors: [{ name: 'CalorieCalculator.uk' }],
  creator: 'CalorieCalculator.uk',
  publisher: 'CalorieCalculator.uk',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.caloriecalculator.uk/',
    siteName: 'CalorieCalculator.uk',
    title: 'Calorie Calculator UK — NHS Aligned BMR & TDEE Tool',
    description: 'Calculate your calorie deficit using UK standards (Stones/Lbs) and NHS guidelines. Free, accurate, and trusted.',
    images: [
      {
        url: 'https://www.caloriecalculator.uk/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Calorie Calculator UK - Free BMR & TDEE Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calorie Calculator UK — NHS Aligned Tool',
    description: 'TDEE, BMR, and NHS weight loss targets in one UK‑friendly calculator.',
    images: ['https://www.caloriecalculator.uk/og-image.png'],
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.caloriecalculator.uk',
    languages: {
      'en-GB': 'https://www.caloriecalculator.uk',
    },
  },
  verification: {
    google: '3g8k7j0v1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2',
  },
  category: 'health',
}

export const viewport: Viewport = {
  themeColor: themeConfig.viewport.themeColor,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-5200419136298358" />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5200419136298358"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8NBQJCN7GS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8NBQJCN7GS');
          `}
        </Script>
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
