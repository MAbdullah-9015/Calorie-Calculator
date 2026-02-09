import { put, list, del } from '@vercel/blob'
import { promises as fs } from 'fs'
import path from 'path'
import type { Product } from '@/types/product'

const LOCAL_DATA_FILE = path.join(process.cwd(), 'src/data/products.json')
const BLOB_FILENAME = 'products.json'

// Detect if running on Vercel (production) or local dev
const isVercel = !!process.env.BLOB_READ_WRITE_TOKEN

// ─── Read products ───────────────────────────────────────────────
export async function readProducts(): Promise<Product[]> {
  if (isVercel) {
    return readFromBlob()
  }
  return readFromFile()
}

async function readFromFile(): Promise<Product[]> {
  try {
    const data = await fs.readFile(LOCAL_DATA_FILE, 'utf-8')
    return JSON.parse(data).products || []
  } catch {
    return []
  }
}

async function readFromBlob(): Promise<Product[]> {
  try {
    const { blobs } = await list({ prefix: BLOB_FILENAME })
    if (blobs.length === 0) {
      // First time: seed from local file if it exists
      const localProducts = await readFromFile()
      if (localProducts.length > 0) {
        await writeToBlob(localProducts)
        return localProducts
      }
      return []
    }
    const res = await fetch(blobs[0].url)
    const data = await res.json()
    return data.products || []
  } catch (err) {
    console.error('Blob read error:', err)
    // Fallback to local file
    return readFromFile()
  }
}

// ─── Write products ──────────────────────────────────────────────
export async function writeProducts(products: Product[]): Promise<void> {
  if (isVercel) {
    await writeToBlob(products)
  } else {
    await writeToFile(products)
  }
}

async function writeToFile(products: Product[]): Promise<void> {
  const dir = path.dirname(LOCAL_DATA_FILE)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify({ products }, null, 2), 'utf-8')
}

async function writeToBlob(products: Product[]): Promise<void> {
  try {
    // Delete existing blob first
    const { blobs } = await list({ prefix: BLOB_FILENAME })
    for (const blob of blobs) {
      await del(blob.url)
    }
    // Write new blob
    await put(BLOB_FILENAME, JSON.stringify({ products }, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    })
  } catch (err) {
    console.error('Blob write error:', err)
    throw new Error('Failed to save products')
  }
}

// ─── Auth helper ─────────────────────────────────────────────────
export function isAuthorized(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  const secret = process.env.ADMIN_SECRET || 'calorie-admin-2026'
  return authHeader === `Bearer ${secret}`
}
