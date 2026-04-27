import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const runtime = 'nodejs'

export async function GET() {
  const logoPath = join(process.cwd(), 'caloriecalculator.uk.png')
  const logoBuffer = await readFile(logoPath)

  return new Response(logoBuffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
