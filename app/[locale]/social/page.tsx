import { FiArrowUpRight } from 'react-icons/fi'
import { featuredVideoUrl, socialLinksData } from '@/data/socialLinksData'
import { genPageMetadata } from '../seo'
import { LocaleTypes } from '../i18n/settings'
import { createTranslation } from '../i18n/server'

type SocialProps = {
  params: { locale: LocaleTypes }
}

export function generateMetadata({ params: { locale } }: SocialProps) {
  return genPageMetadata({
    path: '/social',
    title: locale === 'es' ? 'Redes y videos' : 'Social profiles and videos',
    params: { locale },
  })
}

export default async function Page({ params: { locale } }: SocialProps) {
  const { t } = await createTranslation(locale, 'landing')
  const profiles = socialLinksData.filter(({ icon }) =>
    ['github', 'linkedin', 'instagram'].includes(icon || '')
  )
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight">
        {locale === 'es' ? 'Redes y videos' : 'Social profiles and videos'}
      </h1>
      <a
        className="block py-6 text-xl font-bold hover:underline"
        href={featuredVideoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t('title')}
        <span className="mt-2 flex items-center gap-2 text-base text-blue-700 dark:text-blue-400">
          {t('watch')} <FiArrowUpRight aria-hidden />
        </span>
      </a>
      {profiles.map(({ title, href }) => (
        <a
          key={href}
          href={href}
          className="flex items-center justify-between border-t border-slate-200 py-5 font-semibold hover:underline dark:border-slate-800"
        >
          {title} <FiArrowUpRight aria-hidden />
        </a>
      ))}
    </div>
  )
}
