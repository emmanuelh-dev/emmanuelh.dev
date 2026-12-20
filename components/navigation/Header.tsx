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
    <header className="sticky top-0 z-50 mx-[calc(50%_-_50cqw)] flex h-16 items-center justify-between bg-paper px-[calc(50cqw_-_50%)] dark:bg-primary-950 md:h-20">
      <Link
        href={home.href}
        aria-label="emmanuelh.dev"
        className="group flex items-center font-[family-name:var(--font-display)] text-base font-extrabold tracking-[-0.055em] min-[390px]:text-lg sm:text-2xl"
      >
        <Image
          src="/static/favicons/emmanuel.svg"
          width={48}
          height={34}
          alt=""
          className="cat-logo mr-2 w-8 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-rotate-6 dark:brightness-110 dark:contrast-75 sm:mr-3 sm:w-10"
        />
        <span className="hidden min-[365px]:inline">
          emmanuelh<span className="text-primary-400">.dev</span>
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
            className="py-2 text-slate-700 hover:text-primary-500 aria-[current=page]:text-primary-500 dark:text-slate-200 dark:hover:text-primary-400 dark:aria-[current=page]:text-primary-400"
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2 min-[390px]:gap-3 sm:gap-5">
        <SearchButton />
        <ThemeSwitch />
        <LangSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
