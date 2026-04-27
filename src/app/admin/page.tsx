'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Plus, Pencil, Trash2, Eye, EyeOff, LogIn, LogOut,
  Save, X, Search, Loader2, FileText, Calendar, Star
} from 'lucide-react'
import type { BlogPost, BlogCategory } from '@/types/blog'
import { BLOG_CATEGORIES } from '@/types/blog'
import {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} from '@/lib/blogService'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  // Blogs state
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [blogsLoading, setBlogsLoading] = useState(false)
  const [showBlogForm, setShowBlogForm] = useState(false)
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null)
  const [blogSearchTerm, setBlogSearchTerm] = useState('')
  const [filterBlogCategory, setFilterBlogCategory] = useState<string>('')
  const [isSaving, setIsSaving] = useState(false)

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

  const fetchBlogs = useCallback(async () => {
    setBlogsLoading(true)
    try {
      const posts = await getAllPosts()
      setBlogs(posts)
    } catch (error) {
      showNotification('error', 'Failed to fetch blog posts')
    } finally {
      setBlogsLoading(false)
    }
  }, [])

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuthenticated')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchBlogs()
    }
  }, [isAuthenticated, fetchBlogs])

  const handleLogin = () => {
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'
    if (password === adminPassword) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuthenticated', 'true')
      setAuthError('')
    } else {
      setAuthError('Invalid password')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuthenticated')
    setBlogs([])
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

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
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !blogForm.tags.includes(tagInput.trim())) {
      setBlogForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setBlogForm(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }))
  }

  const handleSaveBlog = async () => {
    if (!blogForm.title.trim()) {
      showNotification('error', 'Title is required')
      return
    }

    setIsSaving(true)
    try {
      const slug = blogForm.slug || generateSlug(blogForm.title)
      const postData = {
        ...blogForm,
        slug,
      }

      // Add timeout to prevent infinite loading
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timed out. Check Firebase configuration.')), 15000)
      )

      if (editingBlog) {
        await Promise.race([updatePost(editingBlog.id, postData), timeoutPromise])
        showNotification('success', 'Blog post updated successfully')
      } else {
        await Promise.race([createPost(postData), timeoutPromise])
        showNotification('success', 'Blog post created successfully')
      }

      await fetchBlogs()
      setShowBlogForm(false)
      resetBlogForm()
    } catch (error) {
      console.error('Save blog error:', error)
      showNotification('error', error instanceof Error ? error.message : 'Failed to save blog post')
    } finally {
      setIsSaving(false)
    }
  }

  const handleEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog)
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
    setShowBlogForm(true)
  }

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      await deletePost(id)
      showNotification('success', 'Blog post deleted')
      await fetchBlogs()
    } catch (error) {
      showNotification('error', 'Failed to delete blog post')
    }
  }

  const handleTogglePublished = async (blog: BlogPost) => {
    try {
      await updatePost(blog.id, { isPublished: !blog.isPublished })
      showNotification('success', blog.isPublished ? 'Blog unpublished' : 'Blog published')
      await fetchBlogs()
    } catch (error) {
      showNotification('error', 'Failed to update blog status')
    }
  }

  const handleToggleFeatured = async (blog: BlogPost) => {
    try {
      await updatePost(blog.id, { isFeatured: !blog.isFeatured })
      showNotification('success', blog.isFeatured ? 'Removed from featured' : 'Added to featured')
      await fetchBlogs()
    } catch (error) {
      showNotification('error', 'Failed to update featured status')
    }
  }

  // Filter blogs
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(blogSearchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(blogSearchTerm.toLowerCase())
    const matchesCategory = !filterBlogCategory || blog.category === filterBlogCategory
    return matchesSearch && matchesCategory
  })

  // Login form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-light-surface to-brand-canvas p-4">
        <div className="card p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-wise-green rounded-pill flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-brand-dark-green" />
            </div>
            <h1 className="font-display text-4xl font-black leading-[0.9] text-brand-near-black">Admin Login</h1>
            <p className="text-brand-warm-dark mt-2">Enter your password to continue</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="input"
                placeholder="Enter admin password"
              />
              {authError && <p className="text-brand-danger text-sm mt-2">{authError}</p>}
            </div>
            <button
              onClick={handleLogin}
              className="btn-primary w-full justify-center"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-light-surface">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-brand-positive' : 'bg-brand-danger'
        } text-brand-canvas font-medium`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className="bg-brand-canvas border-b border-brand-warm-dark/20 sticky top-0 z-40 shadow-ring">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="font-display text-3xl font-black leading-[0.9] text-brand-near-black">Blog Admin</h1>
              <span className="px-3 py-1 bg-brand-light-mint text-brand-dark-green text-sm rounded-pill">
                Firebase
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="btn-secondary"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Blog Form Modal */}
        {showBlogForm && (
          <div className="fixed inset-0 bg-brand-near-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-canvas rounded-card shadow-ring w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-brand-canvas border-b border-brand-warm-dark/20 px-6 py-4 flex items-center justify-between">
                <h2 className="font-display text-3xl font-black leading-[0.9] text-brand-near-black">
                  {editingBlog ? 'Edit Blog Post' : 'New Blog Post'}
                </h2>
                <button
                  onClick={() => {
                    setShowBlogForm(false)
                    resetBlogForm()
                  }}
                  className="p-2 hover:bg-brand-light-mint rounded-pill transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Title */}
                <div>
                  <label className="label">Title *</label>
                  <input
                    type="text"
                    value={blogForm.title}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                    placeholder="Enter blog title"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="label">
                    Slug (auto-generated if empty)
                  </label>
                  <input
                    type="text"
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, slug: e.target.value }))}
                    className="input"
                    placeholder="url-friendly-slug"
                  />
                </div>

                {/* Category & Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Category</label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, category: e.target.value as BlogCategory }))}
                      className="select"
                    >
                      {BLOG_CATEGORIES.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Date</label>
                    <input
                      type="date"
                      value={blogForm.date}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, date: e.target.value }))}
                      className="input"
                    />
                  </div>
                </div>

                {/* Read Time & Author */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Read Time</label>
                    <input
                      type="text"
                      value={blogForm.readTime}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, readTime: e.target.value }))}
                      className="input"
                      placeholder="5 min read"
                    />
                  </div>
                  <div>
                    <label className="label">Author</label>
                    <input
                      type="text"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, author: e.target.value }))}
                      className="input"
                    />
                  </div>
                </div>

                {/* Featured Image */}
                <div>
                  <label className="label">Featured Image URL</label>
                  <input
                    type="url"
                    value={blogForm.featuredImage}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, featuredImage: e.target.value }))}
                    className="input"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="label">Excerpt</label>
                  <textarea
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                    rows={3}
                    className="input min-h-[120px] resize-y"
                    placeholder="Brief summary of the post..."
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="label">Content (Markdown)</label>
                  <textarea
                    value={blogForm.content}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, content: e.target.value }))}
                    rows={12}
                    className="input min-h-[300px] resize-y font-mono text-sm"
                    placeholder="Write your blog content in markdown..."
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="label">Tags</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="input"
                      placeholder="Add a tag"
                    />
                    <button
                      onClick={handleAddTag}
                      className="btn-primary"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {blogForm.tags.map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-brand-light-mint text-brand-dark-green rounded-pill text-sm"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="hover:text-brand-near-black"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* SEO Fields */}
                <div className="border-t border-brand-warm-dark/20 pt-6">
                  <h3 className="text-lg font-semibold text-brand-near-black mb-4">SEO Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="label">Meta Title</label>
                      <input
                        type="text"
                        value={blogForm.metaTitle}
                        onChange={(e) => setBlogForm(prev => ({ ...prev, metaTitle: e.target.value }))}
                        className="input"
                        placeholder="SEO title (defaults to post title)"
                      />
                    </div>
                    <div>
                      <label className="label">Meta Description</label>
                      <textarea
                        value={blogForm.metaDescription}
                        onChange={(e) => setBlogForm(prev => ({ ...prev, metaDescription: e.target.value }))}
                        rows={2}
                        className="input min-h-[90px] resize-y"
                        placeholder="SEO description (defaults to excerpt)"
                      />
                    </div>
                  </div>
                </div>

                {/* Status toggles */}
                <div className="flex flex-wrap gap-6 pt-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={blogForm.isPublished}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                      className="w-5 h-5 rounded border-brand-warm-dark/30 text-brand-dark-green focus:ring-brand-wise-green"
                    />
                    <span className="text-sm font-medium text-brand-warm-dark">Published</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={blogForm.isFeatured}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, isFeatured: e.target.checked }))}
                      className="w-5 h-5 rounded border-brand-warm-dark/30 text-brand-dark-green focus:ring-brand-wise-green"
                    />
                    <span className="text-sm font-medium text-brand-warm-dark">Featured</span>
                  </label>
                </div>
              </div>

              {/* Form Actions */}
              <div className="sticky bottom-0 bg-brand-light-surface border-t border-brand-warm-dark/20 px-6 py-4 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowBlogForm(false)
                    resetBlogForm()
                  }}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveBlog}
                  disabled={isSaving}
                  className="btn-primary disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Post
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Blog List Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-4xl font-black leading-[0.9] text-brand-near-black">Blog Posts</h2>
            <p className="text-brand-warm-dark mt-1">{blogs.length} total posts</p>
          </div>
          <button
            onClick={() => {
              resetBlogForm()
              setShowBlogForm(true)
            }}
            className="btn-primary"
          >
            <Plus className="w-5 h-5" />
            New Post
          </button>
        </div>

        {/* Search and Filter */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray" />
              <input
                type="text"
                value={blogSearchTerm}
                onChange={(e) => setBlogSearchTerm(e.target.value)}
                placeholder="Search posts..."
                className="input pl-10 py-2"
              />
            </div>
            <select
              value={filterBlogCategory}
              onChange={(e) => setFilterBlogCategory(e.target.value)}
              className="select py-2"
            >
              <option value="">All Categories</option>
              {BLOG_CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Blog List */}
        {blogsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-dark-green" />
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="card p-12 text-center">
            <FileText className="w-12 h-12 text-brand-gray mx-auto mb-4" />
            <h3 className="text-lg font-medium text-brand-near-black mb-2">No blog posts yet</h3>
            <p className="text-brand-warm-dark mb-4">Create your first blog post to get started</p>
            <button
              onClick={() => {
                resetBlogForm()
                setShowBlogForm(true)
              }}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              Create Post
            </button>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-brand-light-surface border-b border-brand-warm-dark/20">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-brand-near-black">Title</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-brand-near-black">Category</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-brand-near-black">Date</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-brand-near-black">Status</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-brand-near-black">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-warm-dark/20">
                  {filteredBlogs.map(blog => (
                    <tr key={blog.id} className="hover:bg-brand-light-mint/40">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {blog.isFeatured && (
                            <Star className="w-4 h-4 text-brand-warning fill-brand-warning flex-shrink-0" />
                          )}
                          <div>
                            <p className="font-medium text-brand-near-black line-clamp-1">{blog.title}</p>
                            <p className="text-sm text-brand-gray">/{blog.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          BLOG_CATEGORIES.find(c => c.value === blog.category)?.color || 'bg-brand-light-mint text-brand-dark-green'
                        }`}>
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-brand-warm-dark">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {blog.date}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                          blog.isPublished ? 'bg-brand-light-mint text-brand-dark-green' : 'bg-brand-light-surface text-brand-warm-dark'
                        }`}>
                          {blog.isPublished ? (
                            <>
                              <Eye className="w-3 h-3" />
                              Published
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" />
                              Draft
                            </>
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleFeatured(blog)}
                            className={`p-2 rounded-lg transition-colors ${
                              blog.isFeatured
                                ? 'bg-brand-warning/25 text-brand-near-black hover:bg-brand-warning/35'
                                : 'hover:bg-brand-light-mint text-brand-gray hover:text-brand-dark-green'
                            }`}
                            title={blog.isFeatured ? 'Remove from featured' : 'Add to featured'}
                          >
                            <Star className={`w-4 h-4 ${blog.isFeatured ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleTogglePublished(blog)}
                            className={`p-2 rounded-lg transition-colors ${
                              blog.isPublished
                                ? 'bg-brand-light-mint text-brand-dark-green hover:bg-brand-pastel-green'
                                : 'hover:bg-brand-light-mint text-brand-gray hover:text-brand-dark-green'
                            }`}
                            title={blog.isPublished ? 'Unpublish' : 'Publish'}
                          >
                            {blog.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => handleEditBlog(blog)}
                            className="p-2 hover:bg-brand-light-mint text-brand-dark-green rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog.id)}
                            className="p-2 hover:bg-brand-danger/20 text-brand-danger rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
