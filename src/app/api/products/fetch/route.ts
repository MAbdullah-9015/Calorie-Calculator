import { NextResponse } from 'next/server'
import { isAuthorized } from '@/lib/storage'

// POST /api/products/fetch - Fetch product details from an Amazon URL
export async function POST(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { url } = await request.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // Validate it's an Amazon URL
    const amazonRegex = /amazon\.(co\.uk|com|de|fr|es|it|ca|com\.au|in|co\.jp)/i
    if (!amazonRegex.test(url)) {
      return NextResponse.json({ error: 'Please provide a valid Amazon URL' }, { status: 400 })
    }

    // Fetch the Amazon page HTML
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'no-cache',
      },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch the Amazon page' }, { status: 502 })
    }

    const html = await res.text()

    // Extract product details from HTML meta tags and content
    const title = extractMeta(html, 'og:title') || extractTitle(html) || ''
    const description = extractMeta(html, 'og:description') || extractMetaName(html, 'description') || ''
    const imageUrl = extractMeta(html, 'og:image') || extractMainImage(html) || ''
    const price = extractPrice(html) || ''
    const rating = extractRating(html)

    // Clean up the Amazon URL (remove tracking params, keep ASIN)
    const cleanUrl = cleanAmazonUrl(url)

    return NextResponse.json({
      title: cleanTitle(title),
      description: cleanDescription(description),
      imageUrl,
      amazonUrl: cleanUrl,
      price,
      rating,
    })
  } catch (error) {
    console.error('Fetch product error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product details. Try pasting the details manually.' },
      { status: 500 }
    )
  }
}

// ─── HTML Parsing Helpers ────────────────────────────────────────

function extractMeta(html: string, property: string): string {
  // Try og: property
  const ogRegex = new RegExp(
    `<meta[^>]*property=["']${property}["'][^>]*content=["']([^"']*)["']`,
    'i'
  )
  const ogMatch = html.match(ogRegex)
  if (ogMatch) return decodeHtmlEntities(ogMatch[1])

  // Try reversed attribute order
  const ogRegex2 = new RegExp(
    `<meta[^>]*content=["']([^"']*)["'][^>]*property=["']${property}["']`,
    'i'
  )
  const ogMatch2 = html.match(ogRegex2)
  if (ogMatch2) return decodeHtmlEntities(ogMatch2[1])

  return ''
}

function extractMetaName(html: string, name: string): string {
  const regex = new RegExp(
    `<meta[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["']`,
    'i'
  )
  const match = html.match(regex)
  if (match) return decodeHtmlEntities(match[1])

  const regex2 = new RegExp(
    `<meta[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["']`,
    'i'
  )
  const match2 = html.match(regex2)
  if (match2) return decodeHtmlEntities(match2[1])

  return ''
}

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([^<]*)<\/title>/i)
  if (match) return decodeHtmlEntities(match[1]).replace(/\s*:\s*Amazon\.co\.uk.*$/i, '').trim()
  
  // Try product title span
  const spanMatch = html.match(/id="productTitle"[^>]*>([^<]*)</i)
  if (spanMatch) return decodeHtmlEntities(spanMatch[1]).trim()

  return ''
}

function extractMainImage(html: string): string {
  // Try data-old-hires (high-res product image)
  const hiresMatch = html.match(/data-old-hires="([^"]+)"/i)
  if (hiresMatch) return hiresMatch[1]

  // Try landingImage
  const landingMatch = html.match(/id="landingImage"[^>]*src="([^"]+)"/i)
  if (landingMatch) return landingMatch[1]

  // Try data-a-dynamic-image (JSON with image URLs)
  const dynamicMatch = html.match(/data-a-dynamic-image="(\{[^"]+\})"/i)
  if (dynamicMatch) {
    try {
      const decoded = decodeHtmlEntities(dynamicMatch[1])
      const imageObj = JSON.parse(decoded)
      const urls = Object.keys(imageObj)
      // Get the highest resolution image
      if (urls.length > 0) return urls[urls.length - 1]
    } catch {}
  }

  return ''
}

function extractPrice(html: string): string {
  // Try various Amazon price selectors
  // Price whole + price fraction
  const wholeFractionMatch = html.match(
    /class="a-price-whole">([^<]*)<[^>]*>[^<]*<[^>]*class="a-price-fraction">([^<]*)</i
  )
  if (wholeFractionMatch) {
    return `£${wholeFractionMatch[1].replace(/[,.\s]/g, '')}.${wholeFractionMatch[2]}`
  }

  // Try priceblock
  const priceBlockMatch = html.match(/id="priceblock_ourprice"[^>]*>([^<]*)</i)
  if (priceBlockMatch) return priceBlockMatch[1].trim()

  const priceBlockDealMatch = html.match(/id="priceblock_dealprice"[^>]*>([^<]*)</i)
  if (priceBlockDealMatch) return priceBlockDealMatch[1].trim()

  // Try a-price class
  const aPriceMatch = html.match(/class="a-price[^"]*"[^>]*>[\s\S]*?class="a-offscreen">([^<]*)</i)
  if (aPriceMatch) return aPriceMatch[1].trim()

  // Try any £ price on the page
  const genericPriceMatch = html.match(/£\s*(\d+\.?\d*)/i)
  if (genericPriceMatch) return `£${genericPriceMatch[1]}`

  return ''
}

function extractRating(html: string): number {
  // Try "X.X out of 5 stars"
  const ratingMatch = html.match(/(\d+\.?\d*)\s*out of\s*5\s*star/i)
  if (ratingMatch) return parseFloat(ratingMatch[1])

  // Try data-hook="average-star-rating"
  const hookMatch = html.match(/data-hook="average-star-rating"[^>]*>[\s\S]*?(\d+\.?\d*)\s*out/i)
  if (hookMatch) return parseFloat(hookMatch[1])

  return 0
}

function cleanAmazonUrl(url: string): string {
  try {
    const parsed = new URL(url)
    // Extract ASIN from URL
    const asinMatch = url.match(/\/(?:dp|product|gp\/product)\/([A-Z0-9]{10})/i)
    if (asinMatch) {
      // Rebuild clean URL with just the ASIN
      const host = parsed.hostname
      const tag = parsed.searchParams.get('tag')
      let clean = `https://${host}/dp/${asinMatch[1]}`
      if (tag) clean += `?tag=${tag}`
      return clean
    }
    return url
  } catch {
    return url
  }
}

function cleanTitle(title: string): string {
  return title
    .replace(/\s*[\-|:]\s*Amazon\.co\.uk.*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function cleanDescription(desc: string): string {
  return desc
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300)
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n)))
}
