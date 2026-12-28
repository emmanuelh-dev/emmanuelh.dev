import ExperienceCard from '@/components/ExperienceCard'
import { experience } from '@/data/experience'
import { genPageMetadata } from '../seo'
import { createTranslation } from '../i18n/server'
import { LocaleTypes } from '../i18n/settings'

interface PageProps {
  params: Promise<{ locale: LocaleTypes }>
}
export async function generateMetadata({ params: routeParams }: PageProps) {
  const params = await routeParams
  const { t } = await createTranslation(params.locale, 'experience')
  return genPageMetadata({
    path: '/experience',
    params,
    title: t('title'),
    description: t('description'),
  })
}
const Experience = async ({ params: routeParams }: PageProps) => {
  const params = await routeParams
  const { locale } = params
  const { t } = await createTranslation(locale, 'experience')

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">{t('title')}</h1>
      <p className="mb-8 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
        {t('description')}
      </p>
      {experience[locale].map((company) => (
        <ExperienceCard key={company.title} {...company} />
      ))}
    </div>
  )
}

export default Experience
