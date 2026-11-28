// Till Academy: the interface words for a language. Server components call getUi(); client
// components read the same dictionary with useUi() (app/components/academy/locale.tsx), so
// each language's pages ship only their own words to the browser.

import { ar } from './ar/ui'
import { en } from './en/ui'
import type { AcademyLocale, AcademyUi } from './i18n'

const UI: Record<AcademyLocale, AcademyUi> = { en, ar }

export function getUi(locale: AcademyLocale): AcademyUi {
  return UI[locale]
}
