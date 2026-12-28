import type { Heading } from '@/lib/mdx'
import Pre from './Pre'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import Audioplayer from './Audioplayer'
import WebsiteEmbed from './WebsiteEmbed'

export const components: MDXComponents = {
  Image,
  TOCInline: ({ toc, exclude }: { toc: Heading[]; exclude?: string }) => (
    <ul>
      {toc
        .filter(({ value }) => value !== exclude)
        .map(({ url, value }) => (
          <li key={url}>
            <a href={url}>{value}</a>
          </li>
        ))}
    </ul>
  ),
  a: CustomLink,
  pre: Pre,
  table: TableWrapper,

  Audioplayer,
  WebsiteEmbed,
}
