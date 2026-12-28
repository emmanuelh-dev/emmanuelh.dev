import ProjectList from '@/components/ProjectList'
import { genPageMetadata } from '../seo'
import type { LocaleTypes } from '../i18n/settings'

type Props = { params: Promise<{ locale: LocaleTypes }> }

export async function generateMetadata({ params: routeParams }: Props) {
  const params = await routeParams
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

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">
        {locale === 'es' ? 'Proyectos de software' : 'Software projects'}
      </h1>
      <ProjectList locale={locale} standalone />
    </div>
  )
}
