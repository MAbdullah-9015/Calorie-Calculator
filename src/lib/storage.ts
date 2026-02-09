import { promises as fs } from 'fs'
import path from 'path'
import type { Product } from '@/types/product'

// ─── Environment detection ──────────────────────────────────────
const isVercelRuntime = process.env.VERCEL === '1'
const hasBlobToken = !!process.env.BLOB_READ_WRITE_TOKEN

// File paths
const LOCAL_DATA_FILE = path.join(process.cwd(), 'src/data/products.json')
const TMP_DATA_FILE = '/tmp/products.json'
const BLOB_FILENAME = 'products.json'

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

// ─── Read products ───────────────────────────────────────────────
export async function readProducts(): Promise<Product[]> {
  const mode = getStorageMode()

  switch (mode) {
    case 'blob':
      return readFromBlob()
    case 'tmp':
      return readFromTmp()
    case 'local':
      return readFromFile(LOCAL_DATA_FILE)
  }
}

async function readFromFile(filePath: string): Promise<Product[]> {
  try {
    const data = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(data).products || []
  } catch {
    return []
  }
}

async function readFromTmp(): Promise<Product[]> {
  // Try /tmp first (has latest data from admin edits)
  const tmpProducts = await readFromFile(TMP_DATA_FILE)
  if (tmpProducts.length > 0) return tmpProducts

  // Seed from bundled JSON on first access
  const localProducts = await readFromFile(LOCAL_DATA_FILE)
  if (localProducts.length > 0) {
    await writeToFile(TMP_DATA_FILE, localProducts)
    return localProducts
  }
  return []
}

async function readFromBlob(): Promise<Product[]> {
  try {
    const { list } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: BLOB_FILENAME })
    if (blobs.length === 0) {
      // First time: seed from local/tmp file
      const localProducts = await readFromFile(LOCAL_DATA_FILE)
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
    return readFromFile(LOCAL_DATA_FILE)
  }
}

// ─── Write products ──────────────────────────────────────────────
export async function writeProducts(products: Product[]): Promise<void> {
  const mode = getStorageMode()

  switch (mode) {
    case 'blob':
      await writeToBlob(products)
      break
    case 'tmp':
      await writeToFile(TMP_DATA_FILE, products)
      break
    case 'local':
      await writeToFile(LOCAL_DATA_FILE, products)
      break
  }
}

async function writeToFile(filePath: string, products: Product[]): Promise<void> {
  try {
    const dir = path.dirname(filePath)
    await fs.mkdir(dir, { recursive: true }).catch(() => {})
    await fs.writeFile(filePath, JSON.stringify({ products }, null, 2), 'utf-8')
  } catch (err) {
    console.error('File write error:', err)
    throw new Error(`Failed to write products to ${filePath}: ${err instanceof Error ? err.message : 'Unknown error'}`)
  }
}

async function writeToBlob(products: Product[]): Promise<void> {
  try {
    const { put, list, del } = await import('@vercel/blob')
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
    throw new Error('Failed to save to Vercel Blob. Check your BLOB_READ_WRITE_TOKEN.')
  }
}

// ─── Auth helper ─────────────────────────────────────────────────
export function isAuthorized(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  const secret = process.env.ADMIN_SECRET || 'calorie-admin-2026'
  return authHeader === `Bearer ${secret}`
}
