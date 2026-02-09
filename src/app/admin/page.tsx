'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  Plus, Pencil, Trash2, Eye, EyeOff, LogIn, LogOut, 
  Package, Save, X, ExternalLink, Search, Filter, Link2, Loader2
} from 'lucide-react'
import type { Product, ProductCategory, ProductPlacement } from '@/types/product'
import { PRODUCT_CATEGORIES, PRODUCT_PLACEMENTS } from '@/types/product'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('')
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [fetchUrl, setFetchUrl] = useState('')
  const [isFetching, setIsFetching] = useState(false)
  const [storageStatus, setStorageStatus] = useState<{ mode: string; message: string } | null>(null)

  // Form state
  const [form, setForm] = useState({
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

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 3000)
  }

  const fetchProducts = useCallback(async () => {
    setLoading(true)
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
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts()
    }
  }, [isAuthenticated, fetchProducts])

  // Check for existing session
  useEffect(() => {
    const saved = sessionStorage.getItem('adminSecret')
    if (saved) {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check - change this password!
    const validPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'calorie-admin-2026'
    if (password === validPassword) {
      sessionStorage.setItem('adminSecret', password)
      setIsAuthenticated(true)
      setAuthError('')
    } else {
      setAuthError('Invalid password. Please try again.')
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminSecret')
    setIsAuthenticated(false)
    setPassword('')
    setProducts([])
  }

  const resetForm = () => {
    setForm({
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
    setShowForm(false)
  }

  const handleEdit = (product: Product) => {
    setForm({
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
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const secret = sessionStorage.getItem('adminSecret') || ''

    try {
      let res: Response
      if (editingProduct) {
        // Update
        res = await fetch(`/api/products?id=${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(form),
        })
      } else {
        // Create
        res = await fetch('/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${secret}`,
          },
          body: JSON.stringify(form),
        })
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Server error ${res.status}`)
      }

      showNotification('success', editingProduct ? 'Product updated!' : 'Product created!')
      resetForm()
      fetchProducts()
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to save product. Please try again.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    const secret = sessionStorage.getItem('adminSecret') || ''
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${secret}` },
      })
      if (!res.ok) throw new Error('Delete failed')
      showNotification('success', 'Product deleted successfully!')
      fetchProducts()
    } catch {
      showNotification('error', 'Failed to delete product.')
    }
  }

  const handleToggleActive = async (product: Product) => {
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
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Server error ${res.status}`)
      }
      fetchProducts()
      showNotification('success', `Product ${product.isActive ? 'hidden' : 'activated'}!`)
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to update product status.')
    }
  }

  const togglePlacement = (placement: ProductPlacement) => {
    setForm(prev => ({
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

      // Auto-fill the form with fetched data
      setForm(prev => ({
        ...prev,
        title: data.title || prev.title,
        description: data.description || prev.description,
        imageUrl: data.imageUrl || prev.imageUrl,
        amazonUrl: data.amazonUrl || prev.amazonUrl,
        price: data.price || prev.price,
        rating: data.rating || prev.rating,
      }))

      showNotification('success', 'Product details fetched! Review and save.')
    } catch {
      showNotification('error', 'Failed to fetch. Check the URL and try again.')
    } finally {
      setIsFetching(false)
    }
  }

  const filteredProducts = products
    .filter(p => !searchTerm || p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(p => !filterCategory || p.category === filterCategory)

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-emerald-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Product Admin</h1>
              <p className="text-gray-500 mt-2">Manage your Amazon affiliate products</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input"
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              {authError && (
                <p className="text-red-500 text-sm">{authError}</p>
              )}
              <button type="submit" className="btn-primary w-full">
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            </form>
          </div>
          <p className="text-center text-xs text-gray-400 mt-4">
            Default password: calorie-admin-2026
          </p>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Product Manager</h1>
              <p className="text-xs text-gray-500">{products.length} products</p>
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
            <button onClick={() => { resetForm(); setShowForm(true) }} className="btn-primary text-sm">
              <Plus className="w-4 h-4" />
              Add Product
            </button>
            <button onClick={handleLogout} className="btn-secondary text-sm">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Storage warning banner */}
      {storageStatus?.mode === 'tmp' && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-start gap-3">
              <span className="text-amber-500 text-lg mt-0.5">⚠️</span>
              <div className="text-sm">
                <p className="font-medium text-amber-800">Temporary storage — products may reset after redeployment</p>
                <p className="text-amber-700 mt-1">
                  For permanent storage: Go to{' '}
                  <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="underline font-medium">
                    vercel.com
                  </a>{' '}
                  → Your project → Storage tab → Create Blob Store → Connect to project.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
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
        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Auto-fetch from Amazon URL */}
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
                      {isFetching ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Fetching...
                        </>
                      ) : (
                        <>
                          <Link2 className="w-4 h-4" />
                          Fetch Details
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">
                    Paste any Amazon product URL and we&apos;ll auto-fill title, image, price, and description. You can then edit before saving.
                  </p>
                </div>

                {/* Title */}
                <div>
                  <label className="label">Product Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                    placeholder="e.g. Salter Digital Kitchen Scale"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="label">Description *</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                    className="input min-h-[100px] resize-y"
                    placeholder="Short description of why this product is useful for your audience..."
                    required
                  />
                </div>

                {/* Image URL & Amazon URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Amazon Product Image URL *</label>
                    <input
                      type="url"
                      value={form.imageUrl}
                      onChange={e => setForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                      className="input"
                      placeholder="https://m.media-amazon.com/images/..."
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">Right-click product image on Amazon → Copy image address</p>
                  </div>
                  <div>
                    <label className="label">Amazon Affiliate Link *</label>
                    <input
                      type="url"
                      value={form.amazonUrl}
                      onChange={e => setForm(prev => ({ ...prev, amazonUrl: e.target.value }))}
                      className="input"
                      placeholder="https://www.amazon.co.uk/dp/...?tag=YOUR-TAG"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">Include your affiliate tag in the URL</p>
                  </div>
                </div>

                {/* Price, Category, Badge, Rating */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="label">Price *</label>
                    <input
                      type="text"
                      value={form.price}
                      onChange={e => setForm(prev => ({ ...prev, price: e.target.value }))}
                      className="input"
                      placeholder="£12.99"
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Category *</label>
                    <select
                      value={form.category}
                      onChange={e => setForm(prev => ({ ...prev, category: e.target.value as ProductCategory }))}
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
                      value={form.badge}
                      onChange={e => setForm(prev => ({ ...prev, badge: e.target.value }))}
                      className="input"
                      placeholder="Best Seller"
                    />
                  </div>
                  <div>
                    <label className="label">Rating</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={form.rating}
                      onChange={e => setForm(prev => ({ ...prev, rating: parseFloat(e.target.value) }))}
                      className="input"
                    />
                  </div>
                </div>

                {/* Placement */}
                <div>
                  <label className="label">Where to show this product *</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {PRODUCT_PLACEMENTS.map(p => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() => togglePlacement(p.value)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
                          form.placement.includes(p.value)
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active toggle */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                    className={`relative w-12 h-7 rounded-full transition-colors ${
                      form.isActive ? 'bg-emerald-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      form.isActive ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                  <span className="text-sm font-medium text-gray-700">
                    {form.isActive ? 'Active — visible on site' : 'Hidden — not shown on site'}
                  </span>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="submit" className="btn-primary flex-1">
                    <Save className="w-4 h-4" />
                    {editingProduct ? 'Update Product' : 'Save Product'}
                  </button>
                  <button type="button" onClick={resetForm} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Products Table */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading products...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products yet</h3>
            <p className="text-gray-500 mb-6">Add your first Amazon affiliate product to get started.</p>
            <button onClick={() => { resetForm(); setShowForm(true) }} className="btn-primary">
              <Plus className="w-4 h-4" />
              Add First Product
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map(product => (
              <div key={product.id} className={`card p-5 flex flex-col md:flex-row gap-5 ${!product.isActive ? 'opacity-60' : ''}`}>
                {/* Image */}
                <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-100 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center">
                  {product.imageUrl && !product.imageUrl.includes('example') ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.title}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <Package className="w-8 h-8 text-gray-300" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">{product.title}</h3>
                        {product.badge && (
                          <span className="badge-primary text-xs">{product.badge}</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">{product.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-emerald-600">{product.price}</span>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-500">
                          {PRODUCT_CATEGORIES.find(c => c.value === product.category)?.label}
                        </span>
                        {product.placement.map(p => (
                          <span key={p} className="text-xs px-2 py-0.5 bg-blue-50 rounded-full text-blue-600">
                            {PRODUCT_PLACEMENTS.find(pl => pl.value === p)?.label}
                          </span>
                        ))}
                        {product.rating && (
                          <span className="text-xs text-amber-500">★ {product.rating}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(product)}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleToggleActive(product)}
                    className={`p-2 rounded-lg transition-colors ${
                      product.isActive 
                        ? 'hover:bg-amber-50 text-amber-600' 
                        : 'hover:bg-emerald-50 text-emerald-600'
                    }`}
                    title={product.isActive ? 'Hide' : 'Show'}
                  >
                    {product.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <a
                    href={product.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-gray-100 text-gray-400 rounded-lg transition-colors"
                    title="View on Amazon"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 card p-6">
          <h3 className="font-bold text-gray-900 mb-4">📋 Quick Guide</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">How to add a product:</h4>
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to Amazon UK and find the product</li>
                <li>Create an affiliate link via Amazon Associates</li>
                <li>Right-click the product image → &quot;Copy image address&quot;</li>
                <li>Click &quot;Add Product&quot; and fill in the details</li>
                <li>Choose where to display it on your site</li>
                <li>Save and it&apos;s live!</li>
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Placement Guide:</h4>
              <ul className="space-y-1">
                <li><strong>After Calculator</strong> — Shows after calorie results (highest engagement)</li>
                <li><strong>Homepage Banner</strong> — Featured product strip on homepage</li>
                <li><strong>Blog Sidebar</strong> — Right sidebar in blog posts</li>
                <li><strong>Blog Bottom</strong> — Below blog post content</li>
                <li><strong>Blog Listing</strong> — Between blog post cards</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
