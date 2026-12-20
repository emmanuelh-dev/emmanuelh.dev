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
import atelier from '../../public/static/images/atelier.png'
import atelierNight from '../../public/static/images/atelier-night.png'
import dario from '../../public/static/images/videos/lizF3FnD6c4.jpg'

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
  'flex items-center justify-between gap-2 text-sm font-semibold text-primary-500 dark:text-primary-400'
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
      knowsAbout: [
        'Applied AI',
        'Automation',
        'DevOps',
        'Python',
        'Go',
        'TypeScript',
        'Traccar',
        'GPS',
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
      <div className="atelier mx-[calc(50%_-_50cqw)] overflow-hidden" aria-hidden="true">
        <div className="relative left-[94%] grid w-[max(100%,min(165vw,660px))] -translate-x-[94%]">
          {[atelier, atelierNight].map((image, index) => (
            <div
              key={image.src}
              className={`atelier-layer col-start-1 row-start-1 ${index ? 'atelier-night bg-[#0a3687] text-[#4388dc]' : 'bg-[#df706b] text-[#ffb56b]'}`}
            >
              <svg
                viewBox="0 -28 480 48"
                preserveAspectRatio="none"
                shapeRendering="crispEdges"
                className={`h-[var(--sky-height)] w-full bg-gradient-to-b fill-current ${index ? 'from-[#101f41]' : 'from-[#ffeaba] from-[8%]'}`}
              >
                {index === 1 && (
                  <path
                    fill="#a7e0ff"
                    d="M25 -6h1v1h-1zM58 10h1v1h-1zM98 1h1v1h-1zM149 6h1v1h-1zM168 -8h1v1h-1zM207 13h1v1h-1zM239 6h1v1h-1zM255 -4h1v1h-1zM284 2h1v1h-1zM331 -5h1v1h-1zM356 8h1v1h-1zM403 13h1v1h-1zM418 -3h1v1h-1zM446 -6h1v1h-1zM450 16h1v1h-1z"
                  />
                )}
                <path
                  fill={index ? '#265db6' : '#ffc883'}
                  d="M0 0h21v-1h10v1h3v1h10v1H0zM48 1h5v1h-5zM72 9h20V8h10V6h9V5h12v1h5v2h8v1h6v1H72zM103 11h21v1h-21zM149 9h9v1h-9zM201 1h9V0h7v-1h10v1h9v1h11v1h-46zM214 3h8v1h-8zM279 13h7v-1h12v1h8v1h-27zM344 4h12V3h13V1h6V0h10v1h7v2h6v1h20v1h-74zM354 6h24v1h-24zM423 4h4v1h-4zM448 12h8v-1h7v-1h17v3h-32z"
                />
                <path d="M37 20v-2h7v-2h8v-1h8v2h8v3zM152 20v-1h4v-1h6v1h3v1zM402 20v-2h6v-2h12v1h6v2h5v1z" />
                <path d="M318 20v-3h1v-1h3v1h1v3z" fill="#18172d" />
                <path d="M323 17h1v3h-1z" fill={index ? '#315490' : '#9e4e4b'} />
              </svg>
              <Image
                priority
                unoptimized
                src={image}
                alt=""
                className="h-auto w-full [image-rendering:pixelated]"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-2 md:mt-8">
        <h1 className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-[family-name:var(--font-pixel)] text-[clamp(1.5rem,7.5vw,2.25rem)] leading-none">
            {siteMetadata.author}
          </span>
          <span className="text-sm text-primary-500 dark:text-primary-400 sm:text-base">
            {t('role')}
          </span>
        </h1>
        <a
          className={`hidden items-center gap-2 text-sm font-semibold sm:flex ${accent}`}
          href={siteMetadata.github}
        >
          <FiGithub aria-hidden /> GitHub <FiArrowUpRight aria-hidden />
        </a>
      </div>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
        {t('specialties')}
        <span className="hidden sm:inline"> | </span>
        <span className="block sm:inline">{t('stack')}</span>
      </p>
      <div className="mt-12 grid items-start gap-16 md:grid-cols-[1fr_1.15fr] md:gap-12 lg:mt-16 lg:gap-24">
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
              <span>
                {t('video')}{' '}
                <span className="ml-2 font-mono font-normal text-slate-500 dark:text-slate-400">
                  18:19
                </span>
              </span>
              <span className="inline-flex items-center gap-1 group-hover:underline">
                {t('watch')} <FiArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </span>
            <Image
              priority
              src={dario}
              alt=""
              width={1664}
              height={936}
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 49vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
              className="mt-6 aspect-video w-full"
            />
            <h2
              id="video-heading"
              className="mt-5 text-balance font-[family-name:var(--font-pixel)] text-[clamp(1.875rem,2.65vw,2.5rem)] leading-none group-hover:text-primary-500 dark:group-hover:text-primary-400"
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
      <section className="mt-16 md:mt-24">
        <div className={label}>
          <h2>{t('experience')}</h2>
          <Link
            prefetch={false}
            className="flex items-center gap-2 hover:underline"
            href={base + '/experience'}
          >
            {t('history')} <FiArrowRight aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {experience[locale].slice(0, 3).map((item) => (
            <li key={item.title}>
              <h3 className="font-[family-name:var(--font-pixel)] text-[1.75rem] leading-none">
                {item.title}
              </h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{item.job.split(' · ')[0]}</p>
              <p className="mt-2 font-mono text-[13px] text-slate-600 dark:text-slate-400">
                {item.date}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section id="contact" className="mt-20 pb-6 md:mt-24">
        <h2 className={label}>{t('contact')}</h2>
        <div className="mt-7 grid items-start gap-6 md:grid-cols-2">
          <p className="max-w-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {t('intro')}
          </p>
          <a
            className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-primary-500 hover:underline dark:text-primary-400 sm:text-2xl md:justify-self-end"
            href={'mailto:' + siteMetadata.email}
          >
            {siteMetadata.email} <FiArrowUpRight aria-hidden />
          </a>
        </div>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `if(new URLSearchParams(location.search).get('debug')==='tema'){
            const s=document.createElement('script')
            s.src='/debug-tema.js'
            document.head.append(s)
          }`,
        }}
      />
    </>
  )
}
