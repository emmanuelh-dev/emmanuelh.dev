import Link from 'next/link'
import { sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from '../seo'
import { LocaleTypes } from '../i18n/settings'
import { fallbackLng } from '../i18n/locales'

type BlogPageProps = {
  params: { locale: LocaleTypes }
}

export function generateMetadata({ params: { locale } }: BlogPageProps) {
  return genPageMetadata({
    path: '/blog',
    title: locale === 'es' ? 'Blog de desarrollo de software' : 'Software development blog',
    description:
      locale === 'es'
        ? 'Guías para configurar equipos GPS Teltonika, instalar Traccar en Ubuntu y desplegar aplicaciones con Laravel.'
        : 'Guides to working with GitHub, Tailwind CSS, Laravel and Ubuntu.',
    params: { locale },
  })
}

export default function BlogPage({ params: { locale } }: BlogPageProps) {
  const posts = sortPosts(allBlogs.filter((p) => !p.draft && p.language === locale))
  const base = locale === fallbackLng ? '' : '/' + locale
  return (
    <div className="mx-auto max-w-3xl pb-12">
      <h1 className="mb-6 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight">
        Blog
      </h1>
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {posts.map((post) => (
          <li key={post.slug} className="py-5">
            <time
              dateTime={post.date}
              className="font-mono text-sm text-slate-600 dark:text-slate-300"
            >
              {new Date(post.date).toLocaleDateString(locale, {
                dateStyle: 'medium',
                timeZone: 'UTC',
              })}
            </time>
            <h2 className="mt-1 text-xl font-semibold">
              <Link
                className="hover:text-blue-700 hover:underline dark:hover:text-blue-400"
                href={base + '/blog/' + post.slug}
              >
                {post.title}
              </Link>
            </h2>
          </li>
        ))}
      </ul>
    </div>
  )
}
