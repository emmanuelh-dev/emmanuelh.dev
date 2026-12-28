import { FiArrowUpRight } from 'react-icons/fi'
import { featuredVideoUrl, socialLinksData } from '@/data/socialLinksData'
import { genPageMetadata } from '../seo'
import { LocaleTypes } from '../i18n/settings'
import { createTranslation } from '../i18n/server'

type SocialProps = {
  params: Promise<{ locale: LocaleTypes }>
}

export async function generateMetadata({ params }: SocialProps) {
  const { locale } = await params
  return genPageMetadata({
    path: '/social',
    title: locale === 'es' ? 'Redes y videos' : 'Social profiles and videos',
    params: { locale },
  })
}

export default async function Page({ params }: SocialProps) {
  const { locale } = await params
  const { t } = await createTranslation(locale, 'landing')
  const profiles = socialLinksData.filter(({ icon }) =>
    ['github', 'linkedin', 'instagram', 'youtube'].includes(icon || '')
  )
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">
        {locale === 'es' ? 'Redes y videos' : 'Social profiles and videos'}
      </h1>
      <a
        className="block py-6 font-sans text-[2rem] font-bold leading-tight hover:underline"
        href={featuredVideoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t('title')}
        <span className="mt-2 flex items-center gap-2 font-sans text-base font-semibold text-primary-500 dark:text-primary-400">
          {t('watch')} <FiArrowUpRight aria-hidden />
        </span>
      </a>
      {profiles.map(({ title, href }) => (
        <a
          key={href}
          href={href}
          className="flex items-center justify-between py-5 font-semibold hover:text-primary-500 hover:underline dark:hover:text-primary-400"
        >
          {title} <FiArrowUpRight aria-hidden />
        </a>
      ))}
    </div>
  )
}
