import { NextResponse } from 'next/server'
import { readProducts, writeProducts, isAuthorized } from '@/lib/storage'

// PUT /api/products/[id] - Update a product
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!isAuthorized(request)) {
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
    console.error('PUT /api/products error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update product' },
      { status: 500 }
    )
  }
}

// DELETE /api/products/[id] - Delete a product
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!isAuthorized(request)) {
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
    console.error('DELETE /api/products error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete product' },
      { status: 500 }
    )
  }
}
