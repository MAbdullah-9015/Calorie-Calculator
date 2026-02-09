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

// PUT /api/products/[id] - Update a product
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'calorie-admin-2026'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const products = await readProducts()
    const index = products.findIndex(p => p.id === params.id)

    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    products[index] = {
      ...products[index],
      ...body,
      id: params.id,
      updatedAt: new Date().toISOString(),
    }

    await writeProducts(products)

    return NextResponse.json({ product: products[index] })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

// DELETE /api/products/[id] - Delete a product
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'calorie-admin-2026'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const products = await readProducts()
    const filtered = products.filter(p => p.id !== params.id)

    if (filtered.length === products.length) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    await writeProducts(filtered)

    return NextResponse.json({ message: 'Product deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
