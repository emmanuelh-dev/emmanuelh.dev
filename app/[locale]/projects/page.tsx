import ProjectList from '@/components/ProjectList'
import { genPageMetadata } from '../seo'
import type { LocaleTypes } from '../i18n/settings'

type Props = { params: { locale: LocaleTypes } }

export function generateMetadata({ params }: Props) {
  return genPageMetadata({
    path: '/projects',
    params,
    title: params.locale === 'es' ? 'Proyectos de software' : 'Software projects',
    description:
      params.locale === 'es'
        ? 'Traccar Billing, Menús BysMax y Go Monitor. Código y aplicaciones de facturación GPS, pedidos y monitoreo de servidores.'
        : 'Traccar Billing, Menús BysMax and Go Monitor. Code and applications for GPS billing, restaurant orders and server monitoring.',
  })
}

export default function ProjectsPage({ params: { locale } }: Props) {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="mb-8 text-4xl font-bold tracking-tight">
        {locale === 'es' ? 'Proyectos de software' : 'Software projects'}
      </h1>
      <ProjectList locale={locale} standalone />
    </div>
  )
}
