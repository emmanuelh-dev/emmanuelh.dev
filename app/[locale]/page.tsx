import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiGithub, FiPlay } from 'react-icons/fi'
import { createTranslation } from './i18n/server'
import { fallbackLng } from './i18n/locales'
import { LocaleTypes } from './i18n/settings'
import { featuredVideoUrl } from '@/data/socialLinksData'
import siteMetadata from '@/data/siteMetadata'
import { experience } from '@/data/experience'
import ProjectList from '@/components/ProjectList'
import RouteDemo from './RouteDemo'

interface PageProps {
  params: { locale: LocaleTypes }
}

export function generateMetadata({ params: { locale } }: PageProps): Metadata {
  const es = siteMetadata.siteUrl
  const languages = { es, en: es + '/en', 'x-default': es }
  return { alternates: { canonical: languages[locale], languages } }
}

const accent = 'text-blue-700 dark:text-blue-400'
const heading =
  'font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl'
const section = 'scroll-mt-24 pb-16 md:pb-24'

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
    <div className="text-slate-950 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
      <h1 className="sr-only">{t('portfolio')}</h1>
      <div className="grid gap-12 pb-12 md:grid-cols-[1.16fr_1fr] md:gap-9 md:pb-16 md:pt-5 lg:gap-16">
        <section id="videos" aria-labelledby="video-heading" className="scroll-mt-28">
          <a
            href={featuredVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="mb-5 flex items-center justify-between gap-3 font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
              <span className="flex items-center gap-2">
                <FiPlay className="fill-current" aria-hidden />
                {t('video')}
              </span>
              <span>18:19</span>
            </div>
            <Image
              priority
              src="/static/images/videos/lizF3FnD6c4.jpg"
              alt=""
              width={1280}
              height={720}
              sizes="(min-width: 1200px) 570px, (min-width: 768px) 51vw, 100vw"
              className="aspect-video w-full rounded-lg"
            />
            <h2
              id="video-heading"
              className={`mt-5 text-balance leading-tight group-hover:text-blue-700 dark:group-hover:text-blue-400 ${heading}`}
            >
              {t('title')}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
              {t('summary')}
            </p>
            <span className="mt-5 inline-flex items-center gap-3 bg-blue-700 px-5 py-3 font-semibold text-white transition-colors [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_10px),calc(100%_-_12px)_100%,0_100%)] group-hover:bg-blue-800 dark:bg-blue-600 dark:group-hover:bg-blue-500">
              {t('watch')} <FiArrowUpRight aria-hidden />
            </span>
          </a>
        </section>
        <section id="projects" className="scroll-mt-28">
          <h2 className={`mb-5 flex items-center gap-3 font-mono text-sm font-semibold ${accent}`}>
            <span aria-hidden>&lt;/&gt;</span>
            {t('work')}
          </h2>
          <ProjectList locale={locale} />
        </section>
      </div>
      <section className="mb-12 grid items-center gap-5 border-y border-slate-200 py-10 dark:border-slate-800 md:mb-16 md:grid-cols-[1.16fr_1fr] md:gap-9 lg:gap-16">
        <div>
          <h2 className={heading}>{t('specialty')}</h2>
          <p className="mt-4 max-w-[29rem] text-base leading-relaxed text-slate-600 dark:text-slate-300 lg:text-lg lg:leading-relaxed">
            {t('intro')}
          </p>
          <a
            href={siteMetadata.github}
            className={`mt-4 inline-flex items-center gap-2 py-2 font-semibold hover:underline ${accent}`}
          >
            <FiGithub aria-hidden /> {t('code')} <FiArrowUpRight aria-hidden />
          </a>
        </div>
        <RouteDemo locale={locale} />
      </section>
      <section className={section}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className={heading}>{t('experience')}</h2>
          <Link
            className={`flex items-center gap-2 text-sm font-semibold hover:underline ${accent}`}
            href={base + '/experience'}
          >
            {t('history')}
            <FiArrowRight aria-hidden />
          </Link>
        </div>
        {experience[locale].map((item) => (
          <div
            key={item.title}
            className="grid items-center gap-1 border-t border-slate-200 py-5 dark:border-slate-800 md:grid-cols-[1.3fr_1fr_auto]"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-slate-600 dark:text-slate-300">{item.job}</p>
            <p className="font-mono text-sm text-slate-600 dark:text-slate-400">{item.date}</p>
          </div>
        ))}
      </section>
      <section id="contact" className="pb-8">
        <h2 className={heading}>{t('contact')}</h2>
        <p className="mt-4">
          {siteMetadata.author} · {t('role')}
        </p>
        <a
          className={`mt-2 inline-flex items-center gap-2 text-lg hover:underline sm:text-2xl ${accent}`}
          href={'mailto:' + siteMetadata.email}
        >
          {siteMetadata.email} <FiArrowUpRight aria-hidden />
        </a>
      </section>
    </div>
  )
}
