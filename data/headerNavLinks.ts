import { fallbackLng } from 'app/[locale]/i18n/locales'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'

export default function headerNavLinks(locale: LocaleTypes) {
  const es = locale === 'es'
  const base = locale === fallbackLng ? '' : '/' + locale
  const home = base || '/'
  return [
    { href: home, title: es ? 'Inicio' : 'Home' },
    { href: base + '/projects', title: es ? 'Proyectos' : 'Projects' },
    { href: base + '/experience', title: es ? 'Experiencia' : 'Experience' },
    { href: base + '/blog', title: 'Blog' },
    { href: home + '#videos', title: 'Video' },
    { href: home + '#contact', title: es ? 'Contacto' : 'Contact' },
  ]
}
