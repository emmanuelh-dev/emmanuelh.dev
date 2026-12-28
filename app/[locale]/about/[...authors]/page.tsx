import { Metadata } from 'next'
import { allAuthors } from '@/lib/content.mjs'
import { renderMdx } from '@/lib/mdx'
import AuthorLayout from '@/layouts/AuthorLayout'
import { genPageMetadata } from 'app/[locale]/seo'
import { createTranslation } from 'app/[locale]/i18n/server'
import { LocaleTypes } from 'app/[locale]/i18n/settings'
import { notFound } from 'next/navigation'

type AboutProps = {
  params: Promise<{ authors: string[]; locale: LocaleTypes }>
}

export async function generateMetadata({ params }: AboutProps): Promise<Metadata | undefined> {
  const { authors, locale } = await params
  const authorSlug = decodeURI(authors.join('/'))
  const author = allAuthors.find((a) => a.slug === authorSlug && a.language === locale)
  if (!author) {
    return
  }
  const { t } = await createTranslation(locale, 'about')

  return genPageMetadata({
    path: '/about/' + authorSlug,
    title: `${t('about')} ${author.name}`,
    params: { locale: locale },
  })
}

export function generateStaticParams() {
  return allAuthors.filter((a) => a.language === 'en').map((a) => ({ authors: a.slug.split('/') }))
}

export default async function Page({ params }: AboutProps) {
  const { authors, locale } = await params
  const authorSlug = decodeURI(authors.join('/'))
  const author = allAuthors.find((a) => a.slug === authorSlug && a.language === locale)
  if (!author) {
    return notFound()
  }
  const { Content } = await renderMdx(author.content)

  return (
    <AuthorLayout params={{ locale: locale }} content={author}>
      <Content />
    </AuthorLayout>
  )
}
