'use client'

import i18next from 'i18next'
import { initReactI18next, useTranslation as useTransAlias } from 'react-i18next'
import resourcesToBackend from 'i18next-resources-to-backend'
import { type LocaleTypes, getOptions, locales } from './settings'

const runsOnServerSide = typeof window === 'undefined'

// Initialize i18next for the client side
i18next
  .use(initReactI18next)
  .use(
    resourcesToBackend(
      (language: LocaleTypes, namespace: string) =>
        import(`./locales/${language}/${namespace}.json`)
    )
  )
  .init({
    ...getOptions(),
    preload: runsOnServerSide ? locales : [],
  })

export function useTranslation(lng: LocaleTypes, ns: string) {
  return useTransAlias(ns, { lng })
}
