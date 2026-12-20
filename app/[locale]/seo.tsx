import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { maintitle, maindescription } from '@/data/localeMetadata'
import { LocaleTypes } from './i18n/settings'
import { fallbackLng } from './i18n/locales'

export function publicUrl(locale: LocaleTypes, path = '') {
  return siteMetadata.siteUrl + (locale === fallbackLng ? '' : '/' + locale) + path
}

interface PageSEOProps {
  path: string
  title: string
  description?: string
  image?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: { locale: LocaleTypes }
  [key: string]: any
}

export function genPageMetadata({
  path,
  title,
  description,
  image,
  params: { locale },
  ...rest
}: PageSEOProps): Metadata {
  const url = publicUrl(locale, path)
  const images = [image || `/static/images/portfolio-${locale}.png`]
  return {
    title,
    alternates: { canonical: url },
    description: description || maindescription[locale],
    openGraph: {
      title: `${title} | ${maintitle[locale]}`,
      description: description || maindescription[locale],
      url,
      siteName: siteMetadata.headerTitle,
      images,
      locale: locale === 'es' ? 'es_MX' : 'en_US',
      type: 'website',
    },
    twitter: {
      title: `${title} | ${maintitle[locale]}`,
      description: description ? description : maindescription[locale],
      card: 'summary_large_image',
      images,
    },
    ...rest,
  }
}
