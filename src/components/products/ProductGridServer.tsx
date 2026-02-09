import { getProducts } from '@/lib/products'
import { ProductGrid } from '@/components/products/ProductCard'

export async function ProductGridServer({ 
  title, 
  subtitle 
}: { 
  title?: string
  subtitle?: string
}) {
  const products = await getProducts('blog-bottom')
  if (products.length === 0) return null
  return <ProductGrid products={products} title={title} subtitle={subtitle} />
}
