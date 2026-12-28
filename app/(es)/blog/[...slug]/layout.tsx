import BlogLayout from 'app/[locale]/blog/[...slug]/layout'

export default function SpanishBlogLayout({ children }: { children: React.ReactNode }) {
  return <BlogLayout params={Promise.resolve({ locale: 'es' })}>{children}</BlogLayout>
}
