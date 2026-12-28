import 'css/prism.css'
import { publicUrl } from '../../seo'
import { Metadata } from 'next'
import { components } from '@/components/mdxcomponents'
import { renderMdx } from '@/lib/mdx'
import { allBlogs } from '@/lib/content.mjs'
import siteMetadata from '@/data/siteMetadata'
import { maintitle } from '@/data/localeMetadata'
import { notFound } from 'next/navigation'
import { LocaleTypes } from 'app/[locale]/i18n/settings'
import { ScrollArea } from '@/components/ui/scroll-area'
interface BlogPageProps {
  params: Promise<{ slug: string[]; locale: LocaleTypes }>
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata | undefined> {
  const { slug, locale } = await params
  const dslug = decodeURI(slug.join('/'))
  const post = allBlogs.find((p) => !p.draft && p.slug === dslug && p.language === locale)
  if (!post) {
    return
  }
  const url = publicUrl(locale, '/blog/' + dslug)
  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  let imageList = [`/static/images/portfolio-${locale}.png`]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const ogImages = imageList.map((img) => {
    return {
      url: img.includes('http') ? img : siteMetadata.siteUrl + img,
    }
  })

  return {
    title: post.title,
    alternates: { canonical: url },
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: maintitle[locale],
      locale: post.language,
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url,
      images: ogImages,
      authors: [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: imageList,
    },
  }
}

export const generateStaticParams = async () => {
  const paths = allBlogs
    .filter((p) => !p.draft && p.language === 'en')
    .map((p) => ({ slug: p.slug.split('/') }))
  return paths
}

export default async function Page({ params }: BlogPageProps) {
  const { slug, locale } = await params
  const dslug = decodeURI(slug.join('/'))
  const post = allBlogs.find((p) => !p.draft && p.slug === dslug && p.language === locale)
  if (!post) {
    return notFound()
  }

  const { Content, toc } = await renderMdx(post.content)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    dateModified: post.lastmod || post.date,
    description: post.summary,
    image: (Array.isArray(post.images) ? post.images[0] : post.images) || siteMetadata.socialBanner,
    url: publicUrl(locale, '/blog/' + dslug),
    author: { '@type': 'Person', name: siteMetadata.author },
  }

  return (
    <article className="relative min-w-0 break-words py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_300px]">
      <div className="prose mx-auto w-full min-w-0 max-w-4xl dark:prose-invert lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="mb-8 space-y-8">
          <div className="text-slate-600 dark:text-slate-300">
            {siteMetadata.author} ·{' '}
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString(locale, {
                dateStyle: 'long',
                timeZone: 'UTC',
              })}
            </time>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">{post.title}</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">{post.summary}</p>
          </div>
        </div>
        <Content components={components} toc={toc} />
      </div>
      <div className="hidden text-sm xl:block">
        <aside className="sticky top-10 -mt-10 h-[calc(100vh-3.5rem)] pt-4">
          <ScrollArea className="h-full py-6">
            <h2 className="text-2xl font-bold">
              {locale === 'es' ? 'Contenido' : 'Table of contents'}
            </h2>
            <ul className="pl-4">
              {toc.map(({ value, url }) => (
                <li key={url} className="mt-2">
                  <a href={url}>{value}</a>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </aside>
      </div>
    </article>
  )
}
