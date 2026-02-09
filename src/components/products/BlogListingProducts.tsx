import { getProducts } from '@/lib/products'
import { ProductCard } from '@/components/products/ProductCard'

export async function BlogListingProducts() {
  const products = await getProducts('blog-listing')
  if (products.length === 0) return null

  return (
    <div className="card p-6 md:p-8 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">Recommended Products</h3>
        <span className="text-xs text-gray-400">Sponsored</span>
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
