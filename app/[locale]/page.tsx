import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { createTranslation } from './i18n/server'
import { fallbackLng } from './i18n/locales'
import { LocaleTypes } from './i18n/settings'
import { featuredVideoUrl } from '@/data/socialLinksData'
import siteMetadata from '@/data/siteMetadata'
import { experience } from '@/data/experience'
import ProjectList from '@/components/ProjectList'

interface PageProps {
  params: { locale: LocaleTypes }
}

export function generateMetadata({ params: { locale } }: PageProps): Metadata {
  const es = siteMetadata.siteUrl
  const languages = { es, en: es + '/en', 'x-default': es }
  return { alternates: { canonical: languages[locale], languages } }
}

const accent = 'hover:text-primary-500 dark:hover:text-primary-400'
const label =
  'flex items-center justify-between gap-2 border-b-2 border-primary-500 dark:border-primary-400 pb-2 font-mono text-sm font-bold tracking-tight'
export default async function Page({ params: { locale } }: PageProps) {
  const { t } = await createTranslation(locale, 'landing')
  const base = locale === fallbackLng ? '' : '/' + locale
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteMetadata.siteUrl + base,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': siteMetadata.siteUrl + '/#emmanuel',
      name: siteMetadata.author,
      url: siteMetadata.siteUrl,
      jobTitle: t('role'),
      sameAs: [siteMetadata.github],
      knowsAbout: ['Go', 'Next.js', 'Traccar', 'PostgreSQL', 'GPS'],
    },
  }

  return (
    <div className="-mt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
      <Image
        priority
        unoptimized
        src="/static/images/atelier.png?v=blue"
        width={480}
        height={96}
        alt=""
        className="h-[clamp(132px,20vw,224px)] w-full object-cover object-[93%_center] [image-rendering:pixelated] sm:h-auto"
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight tracking-[-0.04em] sm:text-2xl">
            {siteMetadata.author}
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t('role')}
          </span>
        </h1>
        <a
          className={`hidden items-center gap-2 font-mono text-sm font-bold sm:flex ${accent}`}
          href={siteMetadata.github}
        >
          <FiGithub aria-hidden /> GitHub <FiArrowUpRight aria-hidden />
        </a>
      </div>
      <div className="mt-8 grid items-start gap-10 md:grid-cols-[1fr_1.15fr] lg:mt-10 lg:gap-20">
        <section
          id="videos"
          aria-labelledby="video-heading"
          className="scroll-mt-24 md:col-start-2 md:row-start-1"
        >
          <a
            href={featuredVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className={label}>
              <span>{t('video')} · 18:19</span>
              <span className="inline-flex items-center gap-1 font-sans font-bold text-primary-500 group-hover:underline dark:text-primary-400">
                {t('watch')} <FiArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </span>
            <Image
              priority
              src="/static/images/videos/lizF3FnD6c4.jpg?v=c"
              alt=""
              width={1664}
              height={936}
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 49vw, 100vw"
              className="mt-6 aspect-video w-full"
            />
            <h2
              id="video-heading"
              className="mt-4 text-balance font-[family-name:var(--font-display)] text-[clamp(1.7rem,2.4vw,2.25rem)] font-extrabold leading-[1.06] tracking-[-0.045em]"
            >
              {t('title')}
            </h2>
          </a>
        </section>
        <section id="projects" className="scroll-mt-24">
          <h2 className={label}>{t('work')}</h2>
          <ProjectList locale={locale} />
        </section>
      </div>
      <section className="mt-12 md:mt-20">
        <div className={label}>
          <h2>{t('experience')}</h2>
          <Link className={`flex items-center gap-2 ${accent}`} href={base + '/experience'}>
            {t('history')} <FiArrowRight aria-hidden />
          </Link>
        </div>
        {experience[locale].map((item) => (
          <div
            key={item.title}
            className="grid items-center gap-1 border-b border-slate-300 py-5 dark:border-slate-700 md:grid-cols-[1.3fr_1fr_auto]"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p>{item.job}</p>
            <p className="font-mono text-sm">{item.date}</p>
          </div>
        ))}
      </section>
      <section id="contact" className="mt-14 pb-6">
        <h2 className={label}>{t('contact')}</h2>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
          <p className="max-w-lg leading-relaxed">{t('intro')}</p>
          <a
            className={`inline-flex items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl md:justify-self-end ${accent}`}
            href={'mailto:' + siteMetadata.email}
          >
            {siteMetadata.email} <FiArrowUpRight aria-hidden />
          </a>
        </div>
      </section>
    </div>
  )
}
