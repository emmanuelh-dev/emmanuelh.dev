import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { allAuthors, allBlogs, countTags } from '../lib/content.mjs'

const read = (file) => readFileSync(join('out', file), 'utf8')

for (const locale of ['es', 'en']) {
  test(`Static pages and feeds for ${locale}`, () => {
    const base = locale === 'es' ? '' : 'en/'
    const posts = allBlogs.filter((post) => post.language === locale)
    assert.ok(posts.length > 0)
    const feed = read(base + 'feed.xml')
    assert.equal(feed.match(/<item>/g)?.length, posts.length)
    assert.ok(feed.includes(`<language>${locale}</language>`))
    const sitemap = read('sitemap.xml')
    for (const { slug } of posts) {
      const route = base + 'blog/' + slug
      assert.ok(read(route + '/index.html').includes('<article'), route)
      assert.ok(sitemap.includes('/' + route + '</loc>'), route)
      assert.ok(feed.includes('/' + route + '</link>'), route)
    }
    for (const tag of Object.keys(countTags(locale))) {
      assert.ok(read(base + 'tags/' + tag + '/feed.xml').includes('<item>'))
    }
    for (const author of allAuthors.filter((a) => a.language === locale)) {
      assert.ok(read(base + 'about/' + author.slug + '/index.html').includes(author.name))
    }
    for (const page of ['', 'blog/', 'experience/', 'projects/', 'social/', 'tags/']) {
      assert.ok(read(base + page + 'index.html').includes(`<html lang="${locale}"`), page)
    }
  })
}

test('Internal links and assets resolve from out without a Next.js server', () => {
  assert.ok(read('robots.txt').includes('/sitemap.xml'))
  assert.ok(read('404.html').includes('404'))
  const files = readdirSync('out', { recursive: true }).filter((name) => name.endsWith('.html'))
  const paths = new Set()
  for (const file of files) {
    const html = read(file)
    assert.doesNotMatch(html, /\/_next\/image\?|fonts\.googleapis\.com/)
    for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
      paths.add(decodeURIComponent(new URL(url, 'https://example.org').pathname))
    }
  }
  for (const path of paths) {
    assert.ok(existsSync(join('out', path.endsWith('/') ? path + 'index.html' : path)), path)
  }
})
