import Page, { generateMetadata as metadataFor } from 'app/[locale]/blog/[...slug]/page'
import { allBlogs } from '@/lib/content.mjs'

export function generateStaticParams() {
  return allBlogs
    .filter((p) => !p.draft && p.language === 'es')
    .map((p) => ({ slug: p.slug.split('/') }))
}

export function generateMetadata({ params }: { params: { slug: string[] } }) {
  return metadataFor({ params: { ...params, locale: 'es' } })
}

export default function SpanishPage({ params }: { params: { slug: string[] } }) {
  return <Page params={{ ...params, locale: 'es' }} />
}
