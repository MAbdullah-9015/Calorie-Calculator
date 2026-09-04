import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/_next/static/'],
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: 'https://www.caloriecalculator.uk/sitemap.xml',
    host: 'https://www.caloriecalculator.uk',
  }
}
