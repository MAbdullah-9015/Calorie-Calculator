import { NextResponse } from 'next/server'
import { getStorageStatus, isAuthorized } from '@/lib/storage'

// GET /api/products/status - Check storage status
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const status = getStorageStatus()
  return NextResponse.json(status)
}
