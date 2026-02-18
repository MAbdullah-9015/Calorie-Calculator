import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { BlogPost, BlogCategory } from '@/types/blog'

const BLOGS_COLLECTION = 'blogs'

// Convert Firestore document to BlogPost
function docToPost(doc: any): BlogPost {
  const data = doc.data()
  return {
    id: doc.id,
    slug: data.slug || '',
    title: data.title || '',
    excerpt: data.excerpt || '',
    content: data.content || '',
    category: data.category || 'Education',
    readTime: data.readTime || '5 min read',
    date: data.date || new Date().toISOString().split('T')[0],
    featuredImage: data.featuredImage || '',
    author: data.author || 'CalorieCalculator.uk',
    tags: data.tags || [],
    isPublished: data.isPublished ?? false,
    isFeatured: data.isFeatured ?? false,
    metaTitle: data.metaTitle || '',
    metaDescription: data.metaDescription || '',
    createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }
}

// Get all blog posts
export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const blogsRef = collection(db, BLOGS_COLLECTION)
    const snapshot = await getDocs(blogsRef)
    const allPosts = snapshot.docs.map(docToPost)
    return allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.error('Error getting all posts:', error)
    return []
  }
}

// Get published posts only
export async function getPublishedPosts(): Promise<BlogPost[]> {
  try {
    const blogsRef = collection(db, BLOGS_COLLECTION)
    // Simple query without compound index requirement
    const snapshot = await getDocs(blogsRef)
    const allPosts = snapshot.docs.map(docToPost)
    // Filter and sort client-side
    return allPosts
      .filter(post => post.isPublished)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.error('Error getting published posts:', error)
    return []
  }
}

// Get featured posts
export async function getFeaturedPosts(limitCount: number = 3): Promise<BlogPost[]> {
  try {
    const blogsRef = collection(db, BLOGS_COLLECTION)
    const snapshot = await getDocs(blogsRef)
    const allPosts = snapshot.docs.map(docToPost)
    return allPosts
      .filter(post => post.isPublished && post.isFeatured)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limitCount)
  } catch (error) {
    console.error('Error getting featured posts:', error)
    return []
  }
}

// Get post by slug
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const blogsRef = collection(db, BLOGS_COLLECTION)
    const snapshot = await getDocs(blogsRef)
    const allPosts = snapshot.docs.map(docToPost)
    return allPosts.find(post => post.slug === slug) || null
  } catch (error) {
    console.error('Error getting post by slug:', error)
    return null
  }
}

// Get post by ID
export async function getPostById(id: string): Promise<BlogPost | null> {
  try {
    const docRef = doc(db, BLOGS_COLLECTION, id)
    const docSnap = await getDoc(docRef)
    if (!docSnap.exists()) return null
    return docToPost(docSnap)
  } catch (error) {
    console.error('Error getting post by ID:', error)
    return null
  }
}

// Get posts by category
export async function getPostsByCategory(category: BlogCategory): Promise<BlogPost[]> {
  try {
    const posts = await getPublishedPosts()
    return posts.filter(post => post.category === category)
  } catch (error) {
    console.error('Error getting posts by category:', error)
    return []
  }
}

// Search posts
export async function searchPosts(searchQuery: string): Promise<BlogPost[]> {
  try {
    // Firestore doesn't support full-text search natively
    // Get all published posts and filter client-side
    const posts = await getPublishedPosts()
    const lowercaseQuery = searchQuery.toLowerCase()
    
    return posts.filter(post =>
      post.title.toLowerCase().includes(lowercaseQuery) ||
      post.excerpt.toLowerCase().includes(lowercaseQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
      post.category.toLowerCase().includes(lowercaseQuery)
    )
  } catch (error) {
    console.error('Error searching posts:', error)
    return []
  }
}

// Get related posts
export async function getRelatedPosts(currentSlug: string, limitCount: number = 3): Promise<BlogPost[]> {
  try {
    const currentPost = await getPostBySlug(currentSlug)
    if (!currentPost) return []

    const posts = await getPublishedPosts()
    return posts
      .filter(post => post.slug !== currentSlug)
      .filter(post =>
        post.category === currentPost.category ||
        post.tags.some(tag => currentPost.tags.includes(tag))
      )
      .slice(0, limitCount)
  } catch (error) {
    console.error('Error getting related posts:', error)
    return []
  }
}

// Create a new post
export async function createPost(postData: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): Promise<BlogPost | null> {
  try {
    const blogsRef = collection(db, BLOGS_COLLECTION)
    
    // Check for duplicate slug
    const existingPost = await getPostBySlug(postData.slug)
    if (existingPost) {
      throw new Error('A post with this slug already exists')
    }

    const now = Timestamp.now()
    const docRef = await addDoc(blogsRef, {
      ...postData,
      createdAt: now,
      updatedAt: now,
    })

    return {
      ...postData,
      id: docRef.id,
      createdAt: now.toDate().toISOString(),
      updatedAt: now.toDate().toISOString(),
    }
  } catch (error) {
    console.error('Error creating post:', error)
    throw error
  }
}

// Update a post
export async function updatePost(id: string, postData: Partial<BlogPost>): Promise<BlogPost | null> {
  try {
    const docRef = doc(db, BLOGS_COLLECTION, id)
    
    // Check if slug is being changed and if new slug already exists
    if (postData.slug) {
      const existingPost = await getPostBySlug(postData.slug)
      if (existingPost && existingPost.id !== id) {
        throw new Error('A post with this slug already exists')
      }
    }

    const updateData = {
      ...postData,
      updatedAt: Timestamp.now(),
    }
    
    // Remove id from update data
    delete (updateData as any).id
    delete (updateData as any).createdAt

    await updateDoc(docRef, updateData)

    const updatedDoc = await getDoc(docRef)
    if (!updatedDoc.exists()) return null
    return docToPost(updatedDoc)
  } catch (error) {
    console.error('Error updating post:', error)
    throw error
  }
}

// Delete a post
export async function deletePost(id: string): Promise<boolean> {
  try {
    const docRef = doc(db, BLOGS_COLLECTION, id)
    await deleteDoc(docRef)
    return true
  } catch (error) {
    console.error('Error deleting post:', error)
    return false
  }
}

// Get post count
export async function getPostCount(): Promise<number> {
  try {
    const posts = await getPublishedPosts()
    return posts.length
  } catch (error) {
    console.error('Error getting post count:', error)
    return 0
  }
}

// Get all unique categories
export async function getAllCategories(): Promise<BlogCategory[]> {
  try {
    const posts = await getAllPosts()
    const categories = new Set<BlogCategory>()
    posts.forEach(post => categories.add(post.category))
    return Array.from(categories)
  } catch (error) {
    console.error('Error getting categories:', error)
    return []
  }
}
