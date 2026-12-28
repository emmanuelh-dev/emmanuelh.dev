import { Metadata } from 'next'
import Link from 'next/link'
import { slug } from 'github-slugger'
import { allBlogs, countTags } from '@/lib/content.mjs'
import { genPageMetadata } from 'app/[locale]/seo'
import { LocaleTypes } from '../i18n/settings'

type TagsProps = {
  params: Promise<{ locale: LocaleTypes }>
}

export async function generateMetadata({ params }: TagsProps): Promise<Metadata> {
  const { locale } = await params
  return genPageMetadata({
    path: '/tags',
    title: locale === 'es' ? 'Etiquetas' : 'Tags',
    description:
      locale === 'es'
        ? 'Temas del blog de desarrollo de software, desde equipos GPS hasta aplicaciones web.'
        : 'Software development blog topics, from GitHub to web applications.',
    params: { locale: locale },
  })
}

export default async function Page({ params }: TagsProps) {
  const { locale } = await params
  const tagCounts = countTags(locale)
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">{locale === 'es' ? 'Etiquetas' : 'Tags'}</h1>
      <div className="flex flex-wrap">
        {tagKeys.length === 0 && 'No tags found.'}
        {sortedTags.map((tag) => (
          <details key={tag} className="mb-2 mr-5 mt-2">
            <summary className="cursor-pointer text-sm font-medium uppercase text-primary-500 dark:text-primary-400">
              {tag.split('-').join(' ')} ({tagCounts[tag]})
            </summary>
            <ul className="max-w-md">
              {allBlogs
                .filter(
                  (post) => post.language === locale && post.tags.some((t) => slug(t) === tag)
                )
                .map((post) => (
                  <li key={post.slug}>
                    <Link
                      className="underline"
                      href={(locale === 'es' ? '' : '/en') + '/blog/' + post.slug}
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  )
}
