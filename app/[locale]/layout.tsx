import 'css/tailwind.css'
import localFont from 'next/font/local'
import { allAuthors } from '@/lib/content.mjs'
import Header from '@/components/navigation/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/navigation/Footer'
import siteMetadata from '@/data/siteMetadata'
import { maintitle, maindescription } from '@/data/localeMetadata'
import { publicUrl } from './seo'
import { Metadata } from 'next'
import { dir } from 'i18next'
import { LocaleTypes } from './i18n/settings'
import TwSizeIndicator from '@/components/helper/TwSizeIndicator'
import { ThemeProviders } from './theme-providers'

export const dynamicParams = false

export async function generateStaticParams() {
  return [{ locale: 'en' }]
}

const pixelify = localFont({
  src: '../../node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-700-normal.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-heading',
})

const pixel = localFont({
  src: '../../node_modules/@fontsource/jersey-15/files/jersey-15-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-pixel',
  display: 'swap',
})

const space_grotesk = localFont({
  src: '../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  weight: '300 700',
  display: 'swap',
  variable: '--font-space-grotesk',
})

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: LocaleTypes }
}): Metadata {
  const title = maintitle[locale]
  const description = maindescription[locale]
  const images = [`/static/images/portfolio-${locale}.png`]
  return {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: { default: title, template: `%s | ${siteMetadata.author}` },
    description,
    authors: [{ name: siteMetadata.author, url: siteMetadata.siteUrl }],
    creator: siteMetadata.author,
    openGraph: {
      title,
      description,
      images,
      url: publicUrl(locale),
      siteName: siteMetadata.headerTitle,
      locale: locale === 'es' ? 'es_MX' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: LocaleTypes }
}) {
  const authors = siteMetadata.multiauthors
    ? allAuthors
        .filter((author) => author.language === locale)
        .sort((a, b) => (a.default === b.default ? 0 : a.default ? -1 : 1))
        .map(({ name, slug, avatar, language, default: isDefault }) => ({
          name,
          slug,
          avatar,
          language,
          default: isDefault,
        }))
    : []
  return (
    <html
      lang={locale}
      dir={dir(locale)}
      className={`${space_grotesk.variable} ${pixel.variable} ${pixelify.variable} [scrollbar-gutter:stable] motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <link rel="apple-touch-icon" sizes="180x180" href="/static/favicons/apple-touch-icon.png" />
      <link rel="icon" type="image/svg+xml" href="/static/favicons/emmanuel.svg" />
      <link rel="manifest" href="/static/favicons/site.webmanifest" />
      <meta name="msapplication-TileColor" content="#1052BA" />
      <meta name="theme-color" content="#fffcf7" />
      <link
        rel="alternate"
        type="application/rss+xml"
        href={locale === 'es' ? '/feed.xml' : '/en/feed.xml'}
      />
      <body className="bg-paper text-slate-950 antialiased [container-type:inline-size] dark:bg-primary-950 dark:text-slate-100">
        <TwSizeIndicator />
        <ThemeProviders>
          <SectionContainer>
            <div className="flex min-h-screen flex-col justify-between">
              <Header authors={authors} />
              <main className="mb-auto py-6">{children}</main>
              <Footer />
            </div>
          </SectionContainer>
        </ThemeProviders>
        {process.env.NODE_ENV === 'production' && (
          <script
            defer
            src="https://umami.bysmax.com/script.js"
            data-website-id="c198b1af-84a3-4d61-a5f2-c228c8eac7f9"
          ></script>
        )}
      </body>
    </html>
  )
}
