import type { MetadataRoute } from 'next'

const base = 'https://polyfixglobal.com'
const pages = ['', '/services', '/machinery', '/putty', '/resin', '/gasket', '/about', '/careers', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return pages.flatMap((p) => [
    { url: `${base}${p || '/'}`, lastModified: now, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 },
    { url: `${base}/ar${p}`, lastModified: now, changeFrequency: 'monthly' as const, priority: p === '' ? 0.9 : 0.7 },
  ])
}
