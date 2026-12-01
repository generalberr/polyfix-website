import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://polyfixglobal.com/sitemap.xml',
    host: 'https://polyfixglobal.com',
  }
}
