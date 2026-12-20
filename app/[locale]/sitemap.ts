import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { fallbackLng } from './i18n/locales'
import { locales } from './i18n/settings'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const base = siteMetadata.siteUrl + (locale === fallbackLng ? '' : '/' + locale)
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
