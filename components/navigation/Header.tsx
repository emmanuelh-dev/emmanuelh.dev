'use client'

import { useEffect, useRef } from 'react'
import { useParams, usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Image from 'next/image'
import Link from '../mdxcomponents/Link'
import MobileNav from './MobileNav'
import ThemeSwitch from '../ThemeSwitch'
import LangSwitch from '../langswitch'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'
import type { NavAuthor } from './MobileNav'

const Header = ({ authors = [] }: { authors?: NavAuthor[] }) => {
  const { locale } = useParams<{ locale: LocaleTypes }>()
  const [home, ...links] = headerNavLinks(locale)
  const pathname = usePathname()
  const backdrop = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = backdrop.current
    const scene = document.querySelector('.atelier')
    if (!layer || !scene) return

    let distance: number
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / distance))
      layer.style.maskPosition = `center ${100 * (1 - progress)}%`
    }
    const measure = () => {
      distance = scene.clientHeight - layer.clientHeight
      update()
    }
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      layer.style.maskPosition = ''
    }
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 mx-[calc(50%_-_50cqw)] flex h-[var(--header-height)] items-center justify-between px-[calc(50cqw_-_50%)]">
      <div
        ref={backdrop}
        className="header-backdrop absolute inset-0 -z-10 bg-paper dark:bg-primary-950"
      />
      <Link
        href={home.href}
        aria-label="emmanuelh.dev"
        className="group flex items-center font-[family-name:var(--font-pixel)] text-[1.25rem] leading-none min-[390px]:text-[1.4rem] sm:text-[2rem]"
      >
        <Image
          src="/static/favicons/emmanuel.svg"
          width={48}
          height={34}
          alt=""
          className="cat-logo mr-2 w-8 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-rotate-6 dark:brightness-110 dark:contrast-75 sm:mr-3 sm:w-10"
        />
        <span className="hidden min-[365px]:inline">
          emmanuelh<span className="text-primary-500 dark:text-primary-400">.dev</span>
        </span>
      </Link>
      <nav className="hidden gap-7 text-[15px] font-medium lg:flex">
        {links.map(({ href, title }) => (
          <Link
            key={href}
            prefetch={false}
            href={
              pathname === home.href && href.includes('#') ? href.slice(home.href.length) : href
            }
            aria-current={pathname === href ? 'page' : undefined}
            className="py-2 text-slate-700 hover:text-primary-500 aria-[current=page]:text-primary-500 dark:text-slate-200 dark:hover:text-primary-400 dark:aria-[current=page]:text-primary-400"
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2 min-[390px]:gap-3 sm:gap-5">
        <ThemeSwitch />
        <LangSwitch />
        <MobileNav authors={authors} />
      </div>
    </header>
  )
}

export default Header
