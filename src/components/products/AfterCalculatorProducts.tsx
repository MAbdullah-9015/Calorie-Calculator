'use client'

import { useState, useEffect } from 'react'
import { ProductCard, ProductGrid } from '@/components/products/ProductCard'
import type { Product } from '@/types/product'

// Client-side component that loads products after calculator results are shown
export function AfterCalculatorProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    fetch('/api/products?placement=after-calculator')
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(() => {})
  }, [])

  if (products.length === 0) return null

  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Tools to Help You Succeed</h3>
          <p className="text-sm text-gray-500">Products our community recommends for calorie tracking</p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">Ad</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {products.slice(0, 3).map(product => (
          <ProductCard key={product.id} product={product} compact />
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-3 text-center">
        As an Amazon Associate, we earn from qualifying purchases.
      </p>
    </div>
  )
}
