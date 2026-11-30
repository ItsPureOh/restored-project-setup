/**
 * Dev utility: verifies that every Wikimedia Commons image referenced by the
 * exhibition data resolves to an actual image response.
 *
 *   node scripts/check-images.mjs
 *
 * Extracts each commonsFile('…') reference from the data files and reports the
 * HTTP status and content type. Exit code 1 if any image is unreachable.
 *
 * Note: some sandboxed environments block outbound HTTP; if every request fails
 * with the same network error, this is an environment limitation rather than a
 * broken filename.
 */
import { readFile } from 'node:fs/promises'

const files = ['src/data/artworks.ts', 'src/data/products.ts']
const pattern = /commonsFile\(\s*(['"])([^'"\n]+)\1\s*,?\s*(?:(\d+)\s*,?\s*)?\)/g

const commonsFile = (name, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${width}`

const found = new Map()

for (const file of files) {
  const source = await readFile(file, 'utf8')
  for (const match of source.matchAll(pattern)) {
    const [, , name, width] = match
    found.set(name, commonsFile(name, width ? Number(width) : 1200))
  }
}

console.log(`Checking ${found.size} remote image(s)…\n`)

let failures = 0
let networkErrors = 0

for (const [name, url] of found) {
  try {
    const response = await fetch(url, { redirect: 'follow' })
    const type = response.headers.get('content-type') ?? 'unknown'
    const size = response.headers.get('content-length') ?? '?'
    const ok = response.ok && type.startsWith('image/')
    if (!ok) failures += 1
    console.log(`${ok ? 'OK  ' : 'FAIL'}  ${response.status}  ${type}  ${size}  ${name}`)
  } catch (error) {
    failures += 1
    networkErrors += 1
    console.log(`FAIL  ---  ${error.message}  ${name}`)
  }
}

console.log(`\n${found.size - failures}/${found.size} images reachable.`)

if (networkErrors === found.size) {
  console.log(
    '\nEvery request failed before reaching a server — this environment has no outbound\n' +
      'network access. Run this script locally or in CI to verify the filenames.',
  )
}

process.exitCode = failures === 0 ? 0 : 1
