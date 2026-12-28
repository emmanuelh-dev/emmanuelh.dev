'use client'

import { useRef, useState, type ComponentProps } from 'react'
import { useLocale } from 'hooks/useLocale'

export default function Pre(props: ComponentProps<'pre'>) {
  const pre = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const locale = useLocale()

  async function copy() {
    if (!pre.current || !navigator.clipboard) return
    await navigator.clipboard.writeText(pre.current.textContent || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={copy}
        className="absolute right-2 top-2 rounded bg-slate-800 px-2 text-sm text-white opacity-0 focus:opacity-100 group-hover:opacity-100"
      >
        {copied ? '✓' : locale === 'es' ? 'Copiar' : 'Copy'}
      </button>
      <pre ref={pre} {...props} />
    </div>
  )
}
