import { NextResponse } from 'next/server'
import { readBlogs, writeBlogs, isAuthorized } from '@/lib/storage'
import type { BlogPost, BlogCategory } from '@/types/blog'

// GET /api/blogs - Get all blogs (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category') as BlogCategory | null
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')
    const publishedOnly = searchParams.get('published') !== 'false'

    // Admin view (published=false) requires authorization
    if (!publishedOnly && !isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let posts = await readBlogs()

    if (publishedOnly) {
      posts = posts.filter(p => p.isPublished)
    }

    if (category) {
      posts = posts.filter(p => p.category === category)
    }

    if (featured === 'true') {
      posts = posts.filter(p => p.isFeatured)
    }

    if (search) {
      const lowercaseSearch = search.toLowerCase()
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(lowercaseSearch) ||
        p.excerpt.toLowerCase().includes(lowercaseSearch) ||
        p.tags.some(tag => tag.toLowerCase().includes(lowercaseSearch)) ||
        p.category.toLowerCase().includes(lowercaseSearch)
      )
    }

    // Sort by date descending
    posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({ posts })
  } catch (error) {
    console.error('GET /api/blogs error:', error)
    return NextResponse.json({ posts: [] })
  }
}

// POST /api/blogs - Create a new blog post
export async function POST(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const posts = await readBlogs()

    // Generate slug from title if not provided
    const slug = body.slug || body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    // Check for duplicate slug
    if (posts.some(p => p.slug === slug)) {
      return NextResponse.json({ error: 'A post with this slug already exists' }, { status: 400 })
    }

    const newPost: BlogPost = {
      id: `blog_${Date.now()}`,
      slug,
      title: body.title || '',
      excerpt: body.excerpt || '',
      content: body.content || '',
      category: body.category || 'Education',
      readTime: body.readTime || '5 min read',
      date: body.date || new Date().toISOString().split('T')[0],
      featuredImage: body.featuredImage || '',
      author: body.author || 'CalorieCalculator.uk',
      tags: body.tags || [],
      isPublished: body.isPublished ?? false,
      isFeatured: body.isFeatured ?? false,
      metaTitle: body.metaTitle || '',
      metaDescription: body.metaDescription || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    posts.push(newPost)
    await writeBlogs(posts)

    return NextResponse.json({ post: newPost }, { status: 201 })
  } catch (error) {
    console.error('POST /api/blogs error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create blog post' },
      { status: 500 }
    )
  }
}

// PUT /api/blogs?id=xxx - Update a blog post
export async function PUT(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'Blog ID required' }, { status: 400 })
    }

    const body = await request.json()
    const posts = await readBlogs()
    const index = posts.findIndex(p => p.id === id)

    if (index === -1) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 })
    }

    // Check for slug conflicts (excluding current post)
    if (body.slug && body.slug !== posts[index].slug) {
      if (posts.some(p => p.slug === body.slug && p.id !== id)) {
        return NextResponse.json({ error: 'A post with this slug already exists' }, { status: 400 })
      }
    }

    posts[index] = {
      ...posts[index],
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    }

    await writeBlogs(posts)

    return NextResponse.json({ post: posts[index] })
  } catch (error) {
    console.error('PUT /api/blogs error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update blog post' },
      { status: 500 }
    )
  }
}

// DELETE /api/blogs?id=xxx - Delete a blog post
export async function DELETE(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'Blog ID required' }, { status: 400 })
    }

    const posts = await readBlogs()
    const index = posts.findIndex(p => p.id === id)

    if (index === -1) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 })
    }

    posts.splice(index, 1)
    await writeBlogs(posts)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/blogs error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete blog post' },
      { status: 500 }
    )
  }
}
