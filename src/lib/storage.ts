import { promises as fs } from 'fs'
import path from 'path'
import type { Product } from '@/types/product'

// ─── Environment detection ──────────────────────────────────────
const isVercelRuntime = process.env.VERCEL === '1'

// File paths - Products
const LOCAL_PRODUCTS_FILE = path.join(process.cwd(), 'src/data/products.json')
const TMP_PRODUCTS_FILE = '/tmp/products.json'

// ─── Storage mode ────────────────────────────────────────────────
type StorageMode = 'local' | 'tmp'

function getStorageMode(): StorageMode {
  if (isVercelRuntime) return 'tmp'
  return 'local'
}

export function getStorageStatus(): { mode: StorageMode; message: string } {
  const mode = getStorageMode()
  switch (mode) {
    case 'tmp':
      return { mode, message: 'Temporary storage (data may reset on redeploy). Products stored in /tmp.' }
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
    case 'tmp':
      await writeJsonFile(TMP_PRODUCTS_FILE, 'products', products)
      break
    case 'local':
      await writeJsonFile(LOCAL_PRODUCTS_FILE, 'products', products)
      break
  }
}

// ─── Auth helper ─────────────────────────────────────────────────
export function isAuthorized(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  const secret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'calorie-admin-2026'
  return authHeader === `Bearer ${secret}`
}
