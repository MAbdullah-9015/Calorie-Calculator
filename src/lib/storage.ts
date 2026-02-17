import { promises as fs } from 'fs'
import path from 'path'
import type { Product } from '@/types/product'
import type { BlogPost } from '@/types/blog'

// ─── Environment detection ──────────────────────────────────────
const isVercelRuntime = process.env.VERCEL === '1'
const hasBlobToken = !!process.env.BLOB_READ_WRITE_TOKEN

// File paths - Products
const LOCAL_PRODUCTS_FILE = path.join(process.cwd(), 'src/data/products.json')
const TMP_PRODUCTS_FILE = '/tmp/products.json'
const BLOB_PRODUCTS_FILENAME = 'products.json'

// File paths - Blogs
const LOCAL_BLOGS_FILE = path.join(process.cwd(), 'src/data/blogs.json')
const TMP_BLOGS_FILE = '/tmp/blogs.json'
const BLOB_BLOGS_FILENAME = 'blogs.json'

// ─── Storage mode ────────────────────────────────────────────────
type StorageMode = 'local' | 'tmp' | 'blob'

function getStorageMode(): StorageMode {
  if (hasBlobToken) return 'blob'
  if (isVercelRuntime) return 'tmp'
  return 'local'
}

export function getStorageStatus(): { mode: StorageMode; message: string } {
  const mode = getStorageMode()
  switch (mode) {
    case 'blob':
      return { mode, message: 'Vercel Blob (persistent storage)' }
    case 'tmp':
      return { mode, message: 'Temporary storage (data may reset on redeploy). Set up Vercel Blob for permanent storage.' }
    case 'local':
      return { mode, message: 'Local file (development)' }
  }
}

// ─── Generic file helpers ────────────────────────────────────────
async function readJsonFile<T>(filePath: string, key: string): Promise<T[]> {
  try {
    const data = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(data)[key] || []
  } catch {
    return []
  }
}

async function writeJsonFile<T>(filePath: string, key: string, data: T[]): Promise<void> {
  try {
    const dir = path.dirname(filePath)
    await fs.mkdir(dir, { recursive: true }).catch(() => {})
    await fs.writeFile(filePath, JSON.stringify({ [key]: data }, null, 2), 'utf-8')
  } catch (err) {
    console.error('File write error:', err)
    throw new Error(`Failed to write to ${filePath}: ${err instanceof Error ? err.message : 'Unknown error'}`)
  }
}

async function readFromBlob<T>(filename: string, key: string, localFile: string): Promise<T[]> {
  try {
    const { list } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: filename })
    if (blobs.length === 0) {
      const localData = await readJsonFile<T>(localFile, key)
      if (localData.length > 0) {
        await writeToBlob(filename, key, localData)
        return localData
      }
      return []
    }
    const res = await fetch(blobs[0].url)
    const data = await res.json()
    return data[key] || []
  } catch (err) {
    console.error('Blob read error:', err)
    return readJsonFile<T>(localFile, key)
  }
}

async function writeToBlob<T>(filename: string, key: string, data: T[]): Promise<void> {
  try {
    const { put, list, del } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: filename })
    for (const blob of blobs) {
      await del(blob.url)
    }
    await put(filename, JSON.stringify({ [key]: data }, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    })
  } catch (err) {
    console.error('Blob write error:', err)
    throw new Error('Failed to save to Vercel Blob. Check your BLOB_READ_WRITE_TOKEN.')
  }
}

async function readFromTmp<T>(tmpFile: string, localFile: string, key: string): Promise<T[]> {
  const tmpData = await readJsonFile<T>(tmpFile, key)
  if (tmpData.length > 0) return tmpData
  
  const localData = await readJsonFile<T>(localFile, key)
  if (localData.length > 0) {
    await writeJsonFile(tmpFile, key, localData)
    return localData
  }
  return []
}

// ─── Read products ───────────────────────────────────────────────
export async function readProducts(): Promise<Product[]> {
  const mode = getStorageMode()
  switch (mode) {
    case 'blob':
      return readFromBlob<Product>(BLOB_PRODUCTS_FILENAME, 'products', LOCAL_PRODUCTS_FILE)
    case 'tmp':
      return readFromTmp<Product>(TMP_PRODUCTS_FILE, LOCAL_PRODUCTS_FILE, 'products')
    case 'local':
      return readJsonFile<Product>(LOCAL_PRODUCTS_FILE, 'products')
  }
}

// ─── Write products ──────────────────────────────────────────────
export async function writeProducts(products: Product[]): Promise<void> {
  const mode = getStorageMode()
  switch (mode) {
    case 'blob':
      await writeToBlob(BLOB_PRODUCTS_FILENAME, 'products', products)
      break
    case 'tmp':
      await writeJsonFile(TMP_PRODUCTS_FILE, 'products', products)
      break
    case 'local':
      await writeJsonFile(LOCAL_PRODUCTS_FILE, 'products', products)
      break
  }
}

// ─── Read blogs ──────────────────────────────────────────────────
export async function readBlogs(): Promise<BlogPost[]> {
  const mode = getStorageMode()
  switch (mode) {
    case 'blob':
      return readFromBlob<BlogPost>(BLOB_BLOGS_FILENAME, 'posts', LOCAL_BLOGS_FILE)
    case 'tmp':
      return readFromTmp<BlogPost>(TMP_BLOGS_FILE, LOCAL_BLOGS_FILE, 'posts')
    case 'local':
      return readJsonFile<BlogPost>(LOCAL_BLOGS_FILE, 'posts')
  }
}

// ─── Write blogs ─────────────────────────────────────────────────
export async function writeBlogs(posts: BlogPost[]): Promise<void> {
  const mode = getStorageMode()
  switch (mode) {
    case 'blob':
      await writeToBlob(BLOB_BLOGS_FILENAME, 'posts', posts)
      break
    case 'tmp':
      await writeJsonFile(TMP_BLOGS_FILE, 'posts', posts)
      break
    case 'local':
      await writeJsonFile(LOCAL_BLOGS_FILE, 'posts', posts)
      break
  }
}

// ─── Auth helper ─────────────────────────────────────────────────
export function isAuthorized(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  // Support both env vars for flexibility
  const secret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'calorie-admin-2026'
  return authHeader === `Bearer ${secret}`
}
