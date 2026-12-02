const ABSOLUTE_URL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i

/**
 * Builds a URL for a file in /public that respects Vite's configured base path.
 * Keeps external URLs, data: URLs and blob: URLs untouched.
 *
 * assetUrl('/products/Milk.png') -> '/SarvaDhenu/products/Milk.png'
 */
export function assetUrl(path) {
  if (!path || typeof path !== 'string') return path

  if (ABSOLUTE_URL.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }

  // Vite's base may or may not include a trailing slash depending on config,
  // so normalise it before joining. (`/SarvaDhenu` -> `/SarvaDhenu/`)
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')
  const relativePath = path.replace(/^\/+/, '')

  // Already prefixed with the base (e.g. data generated after this helper ran).
  if (base !== '/' && path.startsWith(base)) return path
  if (base === '/' && path.startsWith('/')) return path

  return `${base}${relativePath}`
}
