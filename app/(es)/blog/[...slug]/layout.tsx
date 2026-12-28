import BlogLayout from 'app/[locale]/blog/[...slug]/layout'

export default function SpanishBlogLayout({ children }: { children: React.ReactNode }) {
  return <BlogLayout params={{ locale: 'es' }}>{children}</BlogLayout>
}
