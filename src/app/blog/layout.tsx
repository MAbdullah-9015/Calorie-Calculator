import { getProducts } from '@/lib/products'

export default async function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bottomProducts = await getProducts('blog-bottom')
  const sidebarProducts = await getProducts('blog-sidebar')
  // Deduplicate products
  const productMap: Record<string, typeof bottomProducts[0]> = {}
  for (const p of [...bottomProducts, ...sidebarProducts]) {
    productMap[p.id] = p
  }
  const allProducts = Object.values(productMap)

  return (
    <>
      {children}
      
      {/* Floating Product Recommendations — shown on all blog pages */}
      {allProducts.length > 0 && (
        <section className="py-12 bg-gradient-to-b from-white to-emerald-50/50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Tools We Recommend</h3>
                  <p className="text-sm text-gray-500 mt-1">Products to help you on your health journey</p>
                </div>
                <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Sponsored</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {allProducts.slice(0, 4).map(product => (
                  <a
                    key={product.id}
                    href={product.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="group block bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200 overflow-hidden p-4"
                  >
                    {product.badge && (
                      <div className="mb-2">
                        <span className="inline-block text-xs font-semibold px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">
                          {product.badge}
                        </span>
                      </div>
                    )}
                    <div className="bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3 w-full h-28">
                      {product.imageUrl && !product.imageUrl.includes('example') ? (
                        <img src={product.imageUrl} alt={product.title} className="max-w-full max-h-full object-contain p-2" loading="lazy" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                          Image
                        </div>
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm group-hover:text-emerald-600 transition-colors line-clamp-2 mb-1">
                      {product.title}
                    </h4>
                    {product.rating && (
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-xs text-amber-500">{'★'.repeat(Math.floor(product.rating))}</span>
                        <span className="text-xs text-gray-400">{product.rating}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-emerald-600 text-sm">{product.price}</span>
                      <span className="text-xs text-emerald-600 font-medium">Amazon →</span>
                    </div>
                  </a>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-4 text-center">
                As an Amazon Associate, we earn from qualifying purchases.
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
