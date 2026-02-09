'use client'

import { ExternalLink, Star } from 'lucide-react'
import type { Product } from '@/types/product'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating)
              ? 'fill-amber-400 text-amber-400'
              : star <= rating
              ? 'fill-amber-200 text-amber-400'
              : 'fill-gray-200 text-gray-200'
          }`}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}</span>
    </div>
  )
}

// Single product card — used in grids and sidebars
export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <a
      href={product.amazonUrl}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className={`group block bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200 overflow-hidden ${
        compact ? 'p-3' : 'p-4'
      }`}
      onClick={() => {
        // Track click for analytics
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'affiliate_click', {
            event_category: 'Amazon Affiliate',
            event_label: product.title,
            value: product.id,
          })
        }
      }}
    >
      {/* Badge */}
      {product.badge && (
        <div className="mb-2">
          <span className="inline-block text-xs font-semibold px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">
            {product.badge}
          </span>
        </div>
      )}

      {/* Image */}
      <div className={`bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3 ${
        compact ? 'w-full h-24' : 'w-full h-36'
      }`}>
        {product.imageUrl && !product.imageUrl.includes('example') ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="max-w-full max-h-full object-contain p-2"
            loading="lazy"
          />
        ) : (
          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
            <ExternalLink className="w-5 h-5 text-gray-400" />
          </div>
        )}
      </div>

      {/* Content */}
      <h4 className={`font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2 ${
        compact ? 'text-sm mb-1' : 'text-sm mb-2'
      }`}>
        {product.title}
      </h4>

      {!compact && (
        <p className="text-xs text-gray-500 line-clamp-2 mb-2">
          {product.description}
        </p>
      )}

      {product.rating && <StarRating rating={product.rating} />}

      <div className="flex items-center justify-between mt-2">
        <span className="font-bold text-emerald-600">{product.price}</span>
        <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
          View on Amazon
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </a>
  )
}

// Horizontal product banner — used between sections on homepage
export function ProductBanner({ products }: { products: Product[] }) {
  if (products.length === 0) return null

  return (
    <section className="py-10 bg-gradient-to-r from-emerald-50 to-teal-50 border-y border-emerald-100">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Recommended for You</h3>
            <p className="text-sm text-gray-500">Hand-picked products to support your health goals</p>
          </div>
          <span className="text-xs text-gray-400 bg-white/80 px-3 py-1 rounded-full">Ad</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.slice(0, 5).map(product => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">
          As an Amazon Associate, we earn from qualifying purchases.
        </p>
      </div>
    </section>
  )
}

// Sidebar for blog posts — vertical stack of products
export function ProductSidebar({ products }: { products: Product[] }) {
  if (products.length === 0) return null

  return (
    <div className="sticky top-24">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-gray-900 text-sm">Recommended Products</h4>
          <span className="text-xs text-gray-400">Ad</span>
        </div>
        <div className="space-y-4">
          {products.slice(0, 3).map(product => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">
          We earn from qualifying purchases.
        </p>
      </div>
    </div>
  )
}

// Product grid — used at bottom of blog posts or dedicated sections
export function ProductGrid({ products, title, subtitle }: { 
  products: Product[]
  title?: string
  subtitle?: string
}) {
  if (products.length === 0) return null

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{title || 'Products You Might Like'}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Sponsored</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {products.slice(0, 6).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center">
        As an Amazon Associate, we earn from qualifying purchases.
      </p>
    </div>
  )
}

// Inline product recommendation — single product in-content
export function ProductInline({ product }: { product: Product }) {
  return (
    <a
      href={product.amazonUrl}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className="group block my-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 transition-colors"
      onClick={() => {
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'affiliate_click', {
            event_category: 'Amazon Affiliate',
            event_label: product.title,
            value: product.id,
          })
        }
      }}
    >
      <div className="flex items-center gap-1 mb-2">
        <span className="text-xs font-medium text-emerald-600">Recommended</span>
        {product.badge && (
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{product.badge}</span>
        )}
      </div>
      <div className="flex gap-4 items-center">
        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
          {product.imageUrl && !product.imageUrl.includes('example') ? (
            <img src={product.imageUrl} alt={product.title} className="max-w-full max-h-full object-contain p-1" loading="lazy" />
          ) : (
            <ExternalLink className="w-5 h-5 text-gray-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 text-sm group-hover:text-emerald-700 transition-colors">{product.title}</h4>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{product.description}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-bold text-emerald-600 text-sm">{product.price}</span>
            <span className="text-xs text-emerald-600 flex items-center gap-1">
              View on Amazon <ExternalLink className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </a>
  )
}
