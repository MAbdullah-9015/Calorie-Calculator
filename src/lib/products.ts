import { promises as fs } from 'fs'
import path from 'path'
import type { Product, ProductPlacement } from '@/types/product'

const DATA_FILE = path.join(process.cwd(), 'src/data/products.json')

export async function getProducts(placement?: ProductPlacement): Promise<Product[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8')
    let products: Product[] = JSON.parse(data).products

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
    const data = await fs.readFile(DATA_FILE, 'utf-8')
    let products: Product[] = JSON.parse(data).products
    products = products.filter(p => p.isActive && p.category === category)
    return products
  } catch {
    return []
  }
}
