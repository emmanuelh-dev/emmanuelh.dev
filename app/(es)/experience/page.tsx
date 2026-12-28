import Page, { generateMetadata as metadataFor } from 'app/[locale]/experience/page'

export function generateMetadata() {
  return metadataFor({ params: { locale: 'es' } })
}

export default function SpanishPage() {
  return <Page params={{ locale: 'es' }} />
}
