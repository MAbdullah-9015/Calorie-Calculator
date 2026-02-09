import { getProducts } from '@/lib/products'
import { ProductSidebar } from '@/components/products/ProductCard'

export async function ProductSidebarServer() {
  const products = await getProducts('blog-sidebar')
  if (products.length === 0) return null
  return <ProductSidebar products={products} />
}
