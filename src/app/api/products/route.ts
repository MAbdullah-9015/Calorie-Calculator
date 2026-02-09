import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import type { Product } from '@/types/product'

const DATA_FILE = path.join(process.cwd(), 'src/data/products.json')

async function readProducts(): Promise<Product[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(data).products
  } catch {
    return []
  }
}

async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify({ products }, null, 2), 'utf-8')
}

// GET /api/products - Get all products (with optional filters)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const placement = searchParams.get('placement')
  const category = searchParams.get('category')
  const activeOnly = searchParams.get('active') !== 'false'

  let products = await readProducts()

  if (activeOnly) {
    products = products.filter(p => p.isActive)
  }

  if (placement) {
    products = products.filter(p => 
      p.placement.includes(placement as any) || p.placement.includes('all')
    )
  }

  if (category) {
    products = products.filter(p => p.category === category)
  }

  return NextResponse.json({ products })
}

// POST /api/products - Create a new product
export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'calorie-admin-2026'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const products = await readProducts()

    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl,
      amazonUrl: body.amazonUrl,
      price: body.price,
      category: body.category,
      badge: body.badge || '',
      rating: body.rating || 0,
      placement: body.placement || ['blog-sidebar'],
      isActive: body.isActive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    products.push(newProduct)
    await writeProducts(products)

    return NextResponse.json({ product: newProduct }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
