import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypePrism from 'rehype-prism-plus'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { visit } from 'unist-util-visit'
import { toString } from 'hast-util-to-string'
import type { Root } from 'hast'

export type Heading = { value: string; url: string }

// Only evaluate trusted MDX checked into this repository, during static generation.
export async function renderMdx(source: string) {
  const toc: Heading[] = []
  function collectHeadings() {
    return (tree: Root) => {
      visit(tree, 'element', (node) => {
        if (/^h[1-6]$/.test(node.tagName) && node.properties.id) {
          toc.push({ value: toString(node), url: '#' + node.properties.id })
        }
      })
    }
  }
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      collectHeadings,
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      [rehypePrism, { defaultLanguage: 'js', ignoreMissing: true }],
    ],
  })
  return { Content, toc }
}
