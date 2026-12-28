import Page, { generateMetadata as metadataFor } from 'app/[locale]/layout'

export function generateMetadata() {
  return metadataFor({ params: { locale: 'es' } })
}

export default function SpanishPage({ children }: { children: React.ReactNode }) {
  return <Page params={{ locale: 'es' }}>{children}</Page>
}
