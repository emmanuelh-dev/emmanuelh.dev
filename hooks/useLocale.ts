'use client'

import { useParams } from 'next/navigation'
import { fallbackLng, secondLng } from 'app/[locale]/i18n/locales'

export function useLocale() {
  return useParams()?.locale === secondLng ? secondLng : fallbackLng
}
