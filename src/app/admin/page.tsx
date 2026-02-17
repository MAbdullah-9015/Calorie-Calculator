'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  Plus, Pencil, Trash2, Eye, EyeOff, LogIn, LogOut, 
  Package, Save, X, ExternalLink, Search, Filter, Link2, Loader2,
  FileText, Calendar, Clock, Tag
} from 'lucide-react'
import type { Product, ProductCategory, ProductPlacement } from '@/types/product'
import type { BlogPost, BlogCategory } from '@/types/blog'
import { PRODUCT_CATEGORIES, PRODUCT_PLACEMENTS } from '@/types/product'
import { BLOG_CATEGORIES } from '@/types/blog'

type AdminTab = 'products' | 'blogs'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('products')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [storageStatus, setStorageStatus] = useState<{ mode: string; message: string } | null>(null)

  // Products state
  const [products, setProducts] = useState<Product[]>([])
  const [productsLoading, setProductsLoading] = useState(false)
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productSearchTerm, setProductSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('')
  const [fetchUrl, setFetchUrl] = useState('')
  const [isFetching, setIsFetching] = useState(false)

  // Blogs state
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [blogsLoading, setBlogsLoading] = useState(false)
  const [showBlogForm, setShowBlogForm] = useState(false)
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null)
  const [blogSearchTerm, setBlogSearchTerm] = useState('')
  const [filterBlogCategory, setFilterBlogCategory] = useState<string>('')

  // Product form state
  const [productForm, setProductForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    amazonUrl: '',
    price: '',
    category: 'kitchen-scales' as ProductCategory,
    badge: '',
    rating: 4.5,
    placement: ['blog-sidebar'] as ProductPlacement[],
    isActive: true,
  })

  // Blog form state
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Education' as BlogCategory,
    readTime: '5 min read',
    date: new Date().toISOString().split('T')[0],
    featuredImage: '',
    author: 'CalorieCalculator.uk',
    tags: [] as string[],
    isPublished: false,
    isFeatured: false,
    metaTitle: '',
    metaDescription: '',
  })
  const [tagInput, setTagInput] = useState('')

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 3000)
  }

  const fetchProducts = useCallback(async () => {
    setProductsLoading(true)
    try {
      const secret = sessionStorage.getItem('adminSecret') || ''
      const [productsRes, statusRes] = await Promise.all([
        fetch('/api/products?active=false', {
          headers: { Authorization: `Bearer ${secret}` },
        }),
        fetch('/api/products/status', {
          headers: { Authorization: `Bearer ${secret}` },
        }),
      ])
      const data = await productsRes.json()
      setProducts(data.products || [])
      if (statusRes.ok) {
        const status = await statusRes.json()
        setStorageStatus(status)
      }
    } catch {
      showNotification('error', 'Failed to fetch products')
    } finally {
      setProductsLoading(false)
    }
  }, [])

  const fetchBlogs = useCallback(async () => {
    setBlogsLoading(true)
    try {
      const secret = sessionStorage.getItem('adminSecret') || ''
      const res = await fetch('/api/blogs?published=false', {
        headers: { Authorization: `Bearer ${secret}` },
      })
      const data = await res.json()
      setBlogs(data.posts || [])
    } catch {
      showNotification('error', 'Failed to fetch blogs')
    } finally {
      setBlogsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts()
      fetchBlogs()
    }
  }, [isAuthenticated, fetchProducts, fetchBlogs])

  useEffect(() => {
    const saved = sessionStorage.getItem('adminSecret')
    if (saved) {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    
    // Verify password by attempting to fetch products from API
    try {
      const res = await fetch('/api/products?active=false', {
        headers: { Authorization: `Bearer ${password}` },
      })
      
      if (res.status === 401) {
        setAuthError('Invalid password. Please try again.')
        return
      }
      
      if (res.ok) {
        sessionStorage.setItem('adminSecret', password)
        setIsAuthenticated(true)
      } else {
        setAuthError('Server error. Please try again.')
      }
    } catch {
      setAuthError('Connection error. Please try again.')
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminSecret')
    setIsAuthenticated(false)
    setPassword('')
    setProducts([])
    setBlogs([])
  }

  // Product handlers
  const resetProductForm = () => {
    setProductForm({
      title: '',
      description: '',
      imageUrl: '',
      amazonUrl: '',
      price: '',
      category: 'kitchen-scales',
      badge: '',
      rating: 4.5,
      placement: ['blog-sidebar'],
      isActive: true,
    })
    setEditingProduct(null)
    setShowProductForm(false)
    setFetchUrl('')
  }

  const handleEditProduct = (product: Product) => {
    setProductForm({
      title: product.title,
      description: product.description,
      imageUrl: product.imageUrl,
      amazonUrl: product.amazonUrl,
      price: product.price,
      category: product.category,
      badge: product.badge || '',
      rating: product.rating || 4.5,
      placement: product.placement,
      isActive: product.isActive,
    })
    setEditingProduct(product)
    setShowProductForm(true)
  }

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    const secret = sessionStorage.getItem('adminSecret') || ''

    try {
      let res: Response
      if (editingProduct) {
        res = await fetch(`/api/products?id=${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(productForm),
        })
      } else {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(productForm),
        })
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Server error ${res.status}`)
      }

      showNotification('success', editingProduct ? 'Product updated!' : 'Product created!')
      resetProductForm()
      fetchProducts()
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to save product.')
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${secret}` },
      })
      if (!res.ok) throw new Error('Delete failed')
      showNotification('success', 'Product deleted!')
      fetchProducts()
    } catch {
      showNotification('error', 'Failed to delete product.')
    }
  }

  const handleToggleProductActive = async (product: Product) => {
    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch(`/api/products?id=${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ isActive: !product.isActive }),
      })
      if (!res.ok) throw new Error('Update failed')
      fetchProducts()
      showNotification('success', `Product ${product.isActive ? 'hidden' : 'activated'}!`)
    } catch {
      showNotification('error', 'Failed to update product status.')
    }
  }

  const togglePlacement = (placement: ProductPlacement) => {
    setProductForm(prev => ({
      ...prev,
      placement: prev.placement.includes(placement)
        ? prev.placement.filter(p => p !== placement)
        : [...prev.placement, placement],
    }))
  }

  const handleFetchFromUrl = async () => {
    if (!fetchUrl.trim()) {
      showNotification('error', 'Please paste an Amazon URL first.')
      return
    }
    setIsFetching(true)
    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch('/api/products/fetch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ url: fetchUrl.trim() }),
      })
      const data = await res.json()
      if (!res.ok) {
        showNotification('error', data.error || 'Failed to fetch product details.')
        return
      }
      setProductForm(prev => ({
        ...prev,
        title: data.title || prev.title,
        description: data.description || prev.description,
        imageUrl: data.imageUrl || prev.imageUrl,
        amazonUrl: data.amazonUrl || prev.amazonUrl,
        price: data.price || prev.price,
        rating: data.rating || prev.rating,
      }))
      showNotification('success', 'Product details fetched!')
    } catch {
      showNotification('error', 'Failed to fetch. Check the URL.')
    } finally {
      setIsFetching(false)
    }
  }

  // Blog handlers
  const resetBlogForm = () => {
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'Education',
      readTime: '5 min read',
      date: new Date().toISOString().split('T')[0],
      featuredImage: '',
      author: 'CalorieCalculator.uk',
      tags: [],
      isPublished: false,
      isFeatured: false,
      metaTitle: '',
      metaDescription: '',
    })
    setTagInput('')
    setEditingBlog(null)
    setShowBlogForm(false)
  }

  const handleEditBlog = (blog: BlogPost) => {
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content || '',
      category: blog.category,
      readTime: blog.readTime,
      date: blog.date,
      featuredImage: blog.featuredImage,
      author: blog.author,
      tags: blog.tags,
      isPublished: blog.isPublished,
      isFeatured: blog.isFeatured,
      metaTitle: blog.metaTitle || '',
      metaDescription: blog.metaDescription || '',
    })
    setEditingBlog(blog)
    setShowBlogForm(true)
  }

  const handleSubmitBlog = async (e: React.FormEvent) => {
    e.preventDefault()
    const secret = sessionStorage.getItem('adminSecret') || ''

    try {
      let res: Response
      if (editingBlog) {
        res = await fetch(`/api/blogs?id=${editingBlog.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(blogForm),
        })
      } else {
        res = await fetch('/api/blogs', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(blogForm),
        })
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Server error ${res.status}`)
      }

      showNotification('success', editingBlog ? 'Blog updated!' : 'Blog created!')
      resetBlogForm()
      fetchBlogs()
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to save blog.')
    }
  }

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return
    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch(`/api/blogs?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${secret}` },
      })
      if (!res.ok) throw new Error('Delete failed')
      showNotification('success', 'Blog deleted!')
      fetchBlogs()
    } catch {
      showNotification('error', 'Failed to delete blog.')
    }
  }

  const handleToggleBlogPublished = async (blog: BlogPost) => {
    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch(`/api/blogs?id=${blog.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ isPublished: !blog.isPublished }),
      })
      if (!res.ok) throw new Error('Update failed')
      fetchBlogs()
      showNotification('success', `Blog ${blog.isPublished ? 'unpublished' : 'published'}!`)
    } catch {
      showNotification('error', 'Failed to update blog status.')
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !blogForm.tags.includes(tagInput.trim())) {
      setBlogForm(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }))
      setTagInput('')
    }
  }

  const removeTag = (tag: string) => {
    setBlogForm(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }))
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const filteredProducts = products
    .filter(p => !productSearchTerm || p.title.toLowerCase().includes(productSearchTerm.toLowerCase()))
    .filter(p => !filterCategory || p.category === filterCategory)

  const filteredBlogs = blogs
    .filter(b => !blogSearchTerm || b.title.toLowerCase().includes(blogSearchTerm.toLowerCase()))
    .filter(b => !filterBlogCategory || b.category === filterBlogCategory)

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-8 h-8 text-slate-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Restricted Area</h1>
              <p className="text-gray-500 mt-2">Please enter your credentials</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  autoFocus
                />
              </div>
              {authError && <p className="text-red-500 text-sm">{authError}</p>}
              <button type="submit" className="btn-primary w-full">
                <LogIn className="w-4 h-4" />
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg text-white text-sm font-medium animate-fadeIn ${
          notification.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-xs text-gray-500">Manage products & blogs</p>
              </div>
              {storageStatus && (
                <div className={`hidden md:flex items-center gap-1.5 text-xs px-3 py-1 rounded-full ${
                  storageStatus.mode === 'blob'
                    ? 'bg-emerald-100 text-emerald-700'
                    : storageStatus.mode === 'tmp'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    storageStatus.mode === 'blob' ? 'bg-emerald-500' : storageStatus.mode === 'tmp' ? 'bg-amber-500' : 'bg-blue-500'
                  }`} />
                  {storageStatus.message}
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              {activeTab === 'products' && (
                <button onClick={() => { resetProductForm(); setShowProductForm(true) }} className="btn-primary text-sm">
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              )}
              {activeTab === 'blogs' && (
                <button onClick={() => { resetBlogForm(); setShowBlogForm(true) }} className="btn-primary text-sm">
                  <Plus className="w-4 h-4" />
                  Add Blog
                </button>
              )}
              <button onClick={handleLogout} className="btn-secondary text-sm">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'products'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Package className="w-4 h-4" />
              Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'blogs'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              Blogs ({blogs.length})
            </button>
          </div>
        </div>
      </div>

      {/* Storage warning */}
      {storageStatus?.mode === 'tmp' && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-start gap-3">
              <span className="text-amber-500 text-lg">⚠️</span>
              <div className="text-sm">
                <p className="font-medium text-amber-800">Temporary storage — data may reset after redeployment</p>
                <p className="text-amber-700 mt-1">Set up Vercel Blob for permanent storage.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <>
            {/* Product Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={productSearchTerm}
                  onChange={e => setProductSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filterCategory}
                  onChange={e => setFilterCategory(e.target.value)}
                  className="select pl-10 min-w-[200px]"
                >
                  <option value="">All Categories</option>
                  {PRODUCT_CATEGORIES.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product Form Modal */}
            {showProductForm && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">
                      {editingProduct ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button onClick={resetProductForm} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmitProduct} className="p-6 space-y-5">
                    {/* Auto-fetch URL */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <label className="block text-sm font-semibold text-blue-800 mb-2">
                        <Link2 className="w-4 h-4 inline mr-1" />
                        Quick Add — Paste Amazon URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={fetchUrl}
                          onChange={e => setFetchUrl(e.target.value)}
                          className="input flex-1 text-sm"
                          placeholder="https://www.amazon.co.uk/dp/..."
                        />
                        <button
                          type="button"
                          onClick={handleFetchFromUrl}
                          disabled={isFetching}
                          className="btn-primary text-sm whitespace-nowrap"
                        >
                          {isFetching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Link2 className="w-4 h-4" />}
                          {isFetching ? 'Fetching...' : 'Fetch'}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="label">Product Title *</label>
                      <input
                        type="text"
                        value={productForm.title}
                        onChange={e => setProductForm(prev => ({ ...prev, title: e.target.value }))}
                        className="input"
                        required
                      />
                    </div>

                    <div>
                      <label className="label">Description *</label>
                      <textarea
                        value={productForm.description}
                        onChange={e => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                        className="input min-h-[100px]"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="label">Image URL *</label>
                        <input
                          type="url"
                          value={productForm.imageUrl}
                          onChange={e => setProductForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                          className="input"
                          required
                        />
                      </div>
                      <div>
                        <label className="label">Amazon Link *</label>
                        <input
                          type="url"
                          value={productForm.amazonUrl}
                          onChange={e => setProductForm(prev => ({ ...prev, amazonUrl: e.target.value }))}
                          className="input"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <label className="label">Price *</label>
                        <input
                          type="text"
                          value={productForm.price}
                          onChange={e => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                          className="input"
                          required
                        />
                      </div>
                      <div>
                        <label className="label">Category</label>
                        <select
                          value={productForm.category}
                          onChange={e => setProductForm(prev => ({ ...prev, category: e.target.value as ProductCategory }))}
                          className="select"
                        >
                          {PRODUCT_CATEGORIES.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="label">Badge</label>
                        <input
                          type="text"
                          value={productForm.badge}
                          onChange={e => setProductForm(prev => ({ ...prev, badge: e.target.value }))}
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="label">Rating</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          step="0.1"
                          value={productForm.rating}
                          onChange={e => setProductForm(prev => ({ ...prev, rating: parseFloat(e.target.value) }))}
                          className="input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label">Placement</label>
                      <div className="flex flex-wrap gap-2">
                        {PRODUCT_PLACEMENTS.map(p => (
                          <button
                            key={p.value}
                            type="button"
                            onClick={() => togglePlacement(p.value)}
                            className={`px-3 py-1.5 rounded-lg text-sm border-2 ${
                              productForm.placement.includes(p.value)
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                : 'border-gray-200 text-gray-500'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setProductForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                        className={`relative w-12 h-7 rounded-full ${productForm.isActive ? 'bg-emerald-500' : 'bg-gray-300'}`}
                      >
                        <span className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          productForm.isActive ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                      <span className="text-sm">{productForm.isActive ? 'Active' : 'Hidden'}</span>
                    </div>

                    <div className="flex gap-3 pt-4 border-t">
                      <button type="submit" className="btn-primary flex-1">
                        <Save className="w-4 h-4" />
                        {editingProduct ? 'Update' : 'Save'}
                      </button>
                      <button type="button" onClick={resetProductForm} className="btn-secondary">Cancel</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Products List */}
            {productsLoading ? (
              <div className="text-center py-20 text-gray-500">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No products found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map(product => (
                  <div key={product.id} className={`card p-5 flex gap-5 ${!product.isActive ? 'opacity-60' : ''}`}>
                    <div className="w-20 h-20 bg-gray-100 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.title} className="w-full h-full object-contain p-2" />
                      ) : (
                        <Package className="w-8 h-8 text-gray-300" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{product.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-bold text-emerald-600">{product.price}</span>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">{product.category}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditProduct(product)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleToggleProductActive(product)} className="p-2 hover:bg-gray-100 rounded-lg">
                        {product.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* BLOGS TAB */}
        {activeTab === 'blogs' && (
          <>
            {/* Blog Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={blogSearchTerm}
                  onChange={e => setBlogSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filterBlogCategory}
                  onChange={e => setFilterBlogCategory(e.target.value)}
                  className="select pl-10 min-w-[200px]"
                >
                  <option value="">All Categories</option>
                  {BLOG_CATEGORIES.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Blog Form Modal */}
            {showBlogForm && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">
                      {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
                    </h2>
                    <button onClick={resetBlogForm} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmitBlog} className="p-6 space-y-5">
                    <div>
                      <label className="label">Title *</label>
                      <input
                        type="text"
                        value={blogForm.title}
                        onChange={e => {
                          setBlogForm(prev => ({ 
                            ...prev, 
                            title: e.target.value,
                            slug: prev.slug || generateSlug(e.target.value)
                          }))
                        }}
                        className="input"
                        placeholder="e.g. How to Count Calories Effectively"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="label">URL Slug *</label>
                        <input
                          type="text"
                          value={blogForm.slug}
                          onChange={e => setBlogForm(prev => ({ ...prev, slug: e.target.value }))}
                          className="input"
                          placeholder="how-to-count-calories"
                          required
                        />
                        <p className="text-xs text-gray-400 mt-1">/blog/{blogForm.slug || 'your-slug-here'}</p>
                      </div>
                      <div>
                        <label className="label">Category *</label>
                        <select
                          value={blogForm.category}
                          onChange={e => setBlogForm(prev => ({ ...prev, category: e.target.value as BlogCategory }))}
                          className="select"
                          required
                        >
                          {BLOG_CATEGORIES.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="label">Short Excerpt *</label>
                      <textarea
                        value={blogForm.excerpt}
                        onChange={e => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                        className="input min-h-[80px]"
                        placeholder="A brief summary that appears on the blog listing page..."
                        required
                      />
                    </div>

                    <div>
                      <label className="label">Featured Image URL</label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={blogForm.featuredImage}
                          onChange={e => setBlogForm(prev => ({ ...prev, featuredImage: e.target.value }))}
                          className="input flex-1"
                          placeholder="https://example.com/image.jpg"
                        />
                        {blogForm.featuredImage && (
                          <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={blogForm.featuredImage} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Use Unsplash, Pexels, or your own hosted images</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="label">Date</label>
                        <input
                          type="date"
                          value={blogForm.date}
                          onChange={e => setBlogForm(prev => ({ ...prev, date: e.target.value }))}
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="label">Read Time</label>
                        <input
                          type="text"
                          value={blogForm.readTime}
                          onChange={e => setBlogForm(prev => ({ ...prev, readTime: e.target.value }))}
                          className="input"
                          placeholder="5 min read"
                        />
                      </div>
                      <div>
                        <label className="label">Author</label>
                        <input
                          type="text"
                          value={blogForm.author}
                          onChange={e => setBlogForm(prev => ({ ...prev, author: e.target.value }))}
                          className="input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label">Tags</label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={tagInput}
                          onChange={e => setTagInput(e.target.value)}
                          onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                          className="input flex-1"
                          placeholder="Add a tag..."
                        />
                        <button type="button" onClick={addTag} className="btn-secondary">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      {blogForm.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {blogForm.tags.map(tag => (
                            <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                              {tag}
                              <button type="button" onClick={() => removeTag(tag)} className="hover:text-emerald-900">
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4">
                      <label className="label">SEO Settings (Optional)</label>
                      <div className="space-y-3 mt-2">
                        <input
                          type="text"
                          value={blogForm.metaTitle}
                          onChange={e => setBlogForm(prev => ({ ...prev, metaTitle: e.target.value }))}
                          className="input"
                          placeholder="Meta Title (defaults to post title)"
                        />
                        <textarea
                          value={blogForm.metaDescription}
                          onChange={e => setBlogForm(prev => ({ ...prev, metaDescription: e.target.value }))}
                          className="input min-h-[60px]"
                          placeholder="Meta Description (defaults to excerpt)"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setBlogForm(prev => ({ ...prev, isPublished: !prev.isPublished }))}
                          className={`relative w-12 h-7 rounded-full ${blogForm.isPublished ? 'bg-emerald-500' : 'bg-gray-300'}`}
                        >
                          <span className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                            blogForm.isPublished ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                        <span className="text-sm font-medium">{blogForm.isPublished ? 'Published' : 'Draft'}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setBlogForm(prev => ({ ...prev, isFeatured: !prev.isFeatured }))}
                          className={`relative w-12 h-7 rounded-full ${blogForm.isFeatured ? 'bg-amber-500' : 'bg-gray-300'}`}
                        >
                          <span className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                            blogForm.isFeatured ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                        <span className="text-sm font-medium">{blogForm.isFeatured ? 'Featured' : 'Not Featured'}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t">
                      <button type="submit" className="btn-primary flex-1">
                        <Save className="w-4 h-4" />
                        {editingBlog ? 'Update Blog' : 'Create Blog'}
                      </button>
                      <button type="button" onClick={resetBlogForm} className="btn-secondary">Cancel</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Blogs List */}
            {blogsLoading ? (
              <div className="text-center py-20 text-gray-500">Loading blogs...</div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-20">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No blog posts found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBlogs.map(blog => (
                  <div key={blog.id} className={`card p-5 flex gap-5 ${!blog.isPublished ? 'opacity-60 border-dashed' : ''}`}>
                    <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center">
                      {blog.featuredImage && !blog.featuredImage.includes('/images/blog/') ? (
                        <img src={blog.featuredImage} alt={blog.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-4xl">📝</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">{blog.title}</h3>
                        {blog.isFeatured && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">Featured</span>
                        )}
                        {!blog.isPublished && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">Draft</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">{blog.excerpt}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className={`px-2 py-0.5 rounded-full ${
                          BLOG_CATEGORIES.find(c => c.value === blog.category)?.color || 'bg-gray-100 text-gray-700'
                        }`}>
                          {blog.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(blog.date).toLocaleDateString('en-GB')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {blog.readTime}
                        </span>
                        {blog.tags.length > 0 && (
                          <span className="flex items-center gap-1">
                            <Tag className="w-3 h-3" />
                            {blog.tags.slice(0, 3).join(', ')}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditBlog(blog)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleToggleBlogPublished(blog)} className={`p-2 rounded-lg ${
                        blog.isPublished ? 'hover:bg-amber-50 text-amber-600' : 'hover:bg-emerald-50 text-emerald-600'
                      }`}>
                        {blog.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <a
                        href={`/blog/${blog.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-gray-100 text-gray-400 rounded-lg"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button onClick={() => handleDeleteBlog(blog.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Blog Help Section */}
            <div className="mt-12 card p-6">
              <h3 className="font-bold text-gray-900 mb-4">📝 Blog Management Tips</h3>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Adding Images:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Use free stock photos from Unsplash or Pexels</li>
                    <li>Recommended size: 1200x630px for featured images</li>
                    <li>Optimize images before uploading</li>
                    <li>Use descriptive filenames for better SEO</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">SEO Best Practices:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Keep titles under 60 characters</li>
                    <li>Write compelling meta descriptions (150-160 chars)</li>
                    <li>Use relevant tags for discoverability</li>
                    <li>Feature your best content to increase engagement</li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
