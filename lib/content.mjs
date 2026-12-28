import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import languages from '../app/[locale]/i18n/locales.js'
import matter from 'gray-matter'
import { slug } from 'github-slugger'

function readCollection(collection) {
  const root = path.join(process.cwd(), 'data', collection)
  return readdirSync(root, { recursive: true })
    .filter(
      (file) =>
        file.endsWith('.mdx') &&
        [languages.fallbackLng, languages.secondLng].includes(file.split(path.sep)[0])
    )
    .sort()
    .map((file) => {
      const [language, ...parts] = file.slice(0, -4).split(path.sep)
      const { data, content } = matter(readFileSync(path.join(root, file), 'utf8'))
      if (language !== data.language || !parts.length) {
        throw new Error(`Invalid language or path in ${collection}/${file}`)
      }
      return { data, content, language, slug: parts.join('/') }
    })
}

export const allAuthors = readCollection('authors').map(({ data, ...document }) => {
  if (!data.name) throw new Error(`Missing name in ${document.slug}`)
  return {
    ...document,
    name: String(data.name),
    avatar: data.avatar,
    default: data.default,
    occupation: data.occupation,
    company: data.company,
    twitter: data.twitter,
    linkedin: data.linkedin,
    github: data.github,
  }
})

export const allBlogs = readCollection('blog')
  .map(({ data, ...document }) => {
    const { title, date, lastmod, tags = [], images, summary, draft = false } = data
    if (!title || !date || !Array.isArray(tags) || typeof draft !== 'boolean') {
      throw new Error(`Invalid front matter in ${document.language}/${document.slug}`)
    }
    return {
      ...document,
      title: String(title),
      date: new Date(date).toISOString(),
      lastmod: lastmod && new Date(lastmod).toISOString(),
      tags,
      images,
      summary,
      draft,
    }
  })
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function countTags(locale) {
  /** @type {Record<string, number>} */
  const counts = Object.create(null)
  for (const post of allBlogs.filter((post) => post.language === locale)) {
    for (const tag of post.tags) {
      const key = slug(tag)
      counts[key] = (counts[key] || 0) + 1
    }
  }
  return counts
}
