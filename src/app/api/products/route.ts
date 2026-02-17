import { NextResponse } from 'next/server'
import { readProducts, writeProducts, isAuthorized } from '@/lib/storage'
import type { Product } from '@/types/product'

// GET /api/products - Get all products (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const placement = searchParams.get('placement')
    const category = searchParams.get('category')
    const activeOnly = searchParams.get('active') !== 'false'

    // Admin view (active=false) requires authorization
    if (!activeOnly && !isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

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
  } catch (error) {
    console.error('GET /api/products error:', error)
    return NextResponse.json({ products: [] })
  }
}

// POST /api/products - Create a new product
export async function POST(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const products = await readProducts()

    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      title: body.title || '',
      description: body.description || '',
      imageUrl: body.imageUrl || '',
      amazonUrl: body.amazonUrl || '',
      price: body.price || '',
      category: body.category || 'other',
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
    console.error('POST /api/products error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create product' },
      { status: 500 }
    )
  }
}

// PUT /api/products?id=xxx - Update a product
// Consolidated here so all CRUD shares the same serverless function on Vercel
export async function PUT(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    const body = await request.json()
    const products = await readProducts()
    const index = products.findIndex(p => p.id === id)

    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    products[index] = {
      ...products[index],
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    }

    await writeProducts(products)

    return NextResponse.json({ product: products[index] })
  } catch (error) {
    console.error('PUT /api/products error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update product' },
      { status: 500 }
    )
  }
}

// DELETE /api/products?id=xxx - Delete a product
export async function DELETE(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    const products = await readProducts()
    const filtered = products.filter(p => p.id !== id)

    if (filtered.length === products.length) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    await writeProducts(filtered)

    return NextResponse.json({ message: 'Product deleted' })
  } catch (error) {
    console.error('DELETE /api/products error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete product' },
      { status: 500 }
    )
  }
}
