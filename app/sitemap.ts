import { MetadataRoute } from 'next'
import { allBlogs } from '@/lib/content.mjs'
import { publicUrl } from './[locale]/seo'
import { locales } from './[locale]/i18n/settings'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const base = publicUrl(locale)
    const pages = ['', '/projects', '/experience', '/blog', '/tags', '/social']
    const posts = allBlogs.filter((post) => !post.draft && post.language === locale)
    return [
      ...pages.map((page) => ({ url: base + page })),
      ...posts.map((post) => ({
        url: base + '/blog/' + post.slug,
        lastModified: post.lastmod || post.date,
      })),
    ]
  })
}
