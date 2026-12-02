/**
 * GitHub Pages serves `404.html` for unknown paths. Copying the built
 * index.html there lets React Router handle direct links and refreshes
 * instead of showing GitHub's default 404 page.
 */
import { copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const indexFile = path.join(distDir, 'index.html')
const notFoundFile = path.join(distDir, '404.html')

if (!existsSync(indexFile)) {
  console.error('dist/index.html not found. Run the build first.')
  process.exit(1)
}

copyFileSync(indexFile, notFoundFile)
console.log('Created dist/404.html from dist/index.html')
