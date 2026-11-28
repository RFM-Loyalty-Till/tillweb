'use client'

// The language of the Academy pages, for client components. Each language has its own
// provider (UiEnglish.tsx, UiArabic.tsx) so its pages load only their own words.

import { createContext, useContext } from 'react'
import { en } from '@/lib/academy/en/ui'
import type { AcademyUi } from '@/lib/academy/i18n'

export const UiContext = createContext<AcademyUi>(en)

/** The interface words for the language of the page. */
export function useUi(): AcademyUi {
  return useContext(UiContext)
}
