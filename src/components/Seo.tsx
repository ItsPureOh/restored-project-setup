import { useEffect } from 'react'
import { brand } from '../data/brand'

interface SeoProps {
  title: string
  description: string
  image?: string
  path?: string
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * Per-page metadata. Keeps collection and product URLs individually shareable
 * on Pinterest / Instagram / messaging without a paid SEO service.
 */
export function Seo({ title, description, image, path }: SeoProps) {
  useEffect(() => {
    const fullTitle = `${title} — ${brand.name}`
    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)

    if (image) {
      upsertMeta('property', 'og:image', image)
      upsertMeta('name', 'twitter:image', image)
    }
    if (path) {
      upsertCanonical(`${window.location.origin}${path}`)
      upsertMeta('property', 'og:url', `${window.location.origin}${path}`)
    }
  }, [title, description, image, path])

  return null
}
