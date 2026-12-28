import Page, { generateMetadata as metadataFor } from 'app/[locale]/social/page'

export function generateMetadata() {
  return metadataFor({ params: Promise.resolve({ locale: 'es' }) })
}

export default function SpanishPage() {
  return <Page params={Promise.resolve({ locale: 'es' })} />
}
