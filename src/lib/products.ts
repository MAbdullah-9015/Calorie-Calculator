import { readProducts as readAllProducts } from '@/lib/storage'
import type { Product, ProductPlacement } from '@/types/product'

export async function getProducts(placement?: ProductPlacement): Promise<Product[]> {
  try {
    let products = await readAllProducts()

    // Only active products
    products = products.filter(p => p.isActive)

    // Filter by placement
    if (placement) {
      products = products.filter(p => 
        p.placement.includes(placement) || p.placement.includes('all')
      )
    }

    return products
  } catch {
    return []
  }
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  try {
    const products = await readAllProducts()
    return products.filter(p => p.isActive && p.category === category)
  } catch {
    return []
  }
}
