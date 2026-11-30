export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

/**
 * Builds a stable image URL for a public-domain / openly licensed file hosted on
 * Wikimedia Commons. Using Special:FilePath keeps us independent of the internal
 * hash-prefixed upload paths, which change when files are re-uploaded.
 */
export function commonsFile(filename: string, width = 1200): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    filename,
  )}?width=${width}`
}

export function commonsPage(filename: string): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(
    filename.replace(/ /g, '_'),
  )}`
}

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'] as const

export function roman(value: number): string {
  return ROMAN[value] ?? String(value)
}

export function pad(value: number): string {
  return value < 10 ? `0${value}` : String(value)
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
