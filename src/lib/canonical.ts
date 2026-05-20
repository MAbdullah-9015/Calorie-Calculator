/**
 * Generate canonical URL without trailing slash
 * @param path - The path (e.g., '/blog', '/about')
 * @returns Full canonical URL without trailing slash
 */
export function getCanonicalUrl(path: string): string {
  const baseUrl = 'https://www.caloriecalculator.uk'
  
  // Remove trailing slash if present (except for root)
  const cleanPath = path === '/' ? '' : path.replace(/\/$/, '')
  
  return `${baseUrl}${cleanPath}`
}

/**
 * Get canonical URL from current pathname
 * Use in metadata generation
 */
export function generateCanonical(pathname: string): string {
  return getCanonicalUrl(pathname)
}
