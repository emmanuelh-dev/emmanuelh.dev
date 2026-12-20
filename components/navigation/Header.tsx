'use client'

import { useParams, usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Image from 'next/image'
import Link from '../mdxcomponents/Link'
import MobileNav from './MobileNav'
import ThemeSwitch from '../ThemeSwitch'
import LangSwitch from '../langswitch'
import SearchButton from '../search/SearchButton'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'

const Header = () => {
  const { locale } = useParams<{ locale: LocaleTypes }>()
  const [home, ...links] = headerNavLinks(locale)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-black md:h-20">
      <Link
        href={home.href}
        aria-label="emmanuelh.dev"
        className="flex items-center text-base font-bold tracking-tight min-[365px]:text-lg sm:text-xl"
      >
        <Image
          src="/static/favicons/emmanuel.svg"
          width={28}
          height={32}
          alt=""
          className="mr-2 w-6 sm:w-7"
        />
        <span className="hidden min-[390px]:inline">
          emmanuelh<span className="text-blue-700 dark:text-blue-400">.dev</span>
        </span>
      </Link>
      <nav className="hidden gap-7 text-[15px] font-medium lg:flex">
        {links.map(({ href, title }) => (
          <Link
            key={href}
            href={
              pathname === home.href && href.includes('#') ? href.slice(home.href.length) : href
            }
            aria-current={pathname === href ? 'page' : undefined}
            className="py-2 text-slate-600 hover:text-blue-700 aria-[current=page]:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 dark:aria-[current=page]:text-blue-400"
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2 min-[365px]:gap-4 sm:gap-5">
        <SearchButton />
        <ThemeSwitch />
        <LangSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
