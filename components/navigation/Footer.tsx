'use client'

import Link from '../mdxcomponents/Link'
import siteMetadata from '@/data/siteMetadata'
import { fallbackLng } from 'app/[locale]/i18n/locales'
import SocialIcon from '@/components/social-icons'

import { useParams } from 'next/navigation'
import { LocaleTypes } from 'app/[locale]/i18n/settings'

import { useContactModal } from '../formspree/store'
import dynamic from 'next/dynamic'

const ContactModal = dynamic(() => import('../formspree').then((mod) => mod.ContactModal))

export default function Footer() {
  const locale = useParams()?.locale as LocaleTypes
  const base = locale === fallbackLng ? '' : '/' + locale
  const contactModal = useContactModal()

  return (
    <>
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-5 py-8 text-sm text-slate-600 dark:text-slate-300">
        <span>
          © {new Date().getFullYear()} {siteMetadata.author}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={base + '/tags'}>{locale === 'es' ? 'Etiquetas' : 'Tags'}</Link>
          <Link href={base + '/social'}>{locale === 'es' ? 'Redes' : 'Social'}</Link>
          {siteMetadata.formspree ? (
            <button onClick={() => contactModal.onOpen()}>
              <SocialIcon kind="mail" size={5} />
            </button>
          ) : (
            <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          )}
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          <SocialIcon kind="youtube" href={siteMetadata.youtube} size={5} />
        </div>
      </footer>
      {siteMetadata.formspree && <ContactModal />}
    </>
  )
}
