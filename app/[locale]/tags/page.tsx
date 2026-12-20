import { Metadata } from 'next'
import Tag from '@/components/tag'
import tagData from 'app/[locale]/tag-data.json' with { type: 'json' }
import { genPageMetadata } from 'app/[locale]/seo'
import { LocaleTypes } from '../i18n/settings'

type TagsProps = {
  params: { locale: LocaleTypes }
}

export async function generateMetadata({ params: { locale } }: TagsProps): Promise<Metadata> {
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

export default function Page({ params: { locale } }: TagsProps) {
  const tagCounts = tagData[locale]
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">{locale === 'es' ? 'Etiquetas' : 'Tags'}</h1>
      <div className="flex flex-wrap">
        {tagKeys.length === 0 && 'No tags found.'}
        {sortedTags.map((tag) => (
          <div key={tag} className="mb-2 mr-5 mt-2">
            <Tag text={tag} />
            <span className="-ml-2 text-sm font-semibold uppercase text-gray-600 dark:text-gray-300">
              {`(${tagCounts[tag]})`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
