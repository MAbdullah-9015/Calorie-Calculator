import { getProducts } from '@/lib/products'
import { ProductBanner } from '@/components/products/ProductCard'
import type { ProductPlacement } from '@/types/product'

export async function ProductBannerServer({ placement = 'homepage-banner' }: { placement?: ProductPlacement }) {
  const products = await getProducts(placement)
  if (products.length === 0) return null
  return <ProductBanner products={products} />
}
