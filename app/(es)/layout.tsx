import Page, { generateMetadata as metadataFor } from 'app/[locale]/layout'

export function generateMetadata() {
  return metadataFor({ params: Promise.resolve({ locale: 'es' }) })
}

export default function SpanishPage({ children }: { children: React.ReactNode }) {
  return <Page params={Promise.resolve({ locale: 'es' })}>{children}</Page>
}
