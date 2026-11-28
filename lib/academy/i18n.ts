// Till Academy: languages. English is the source; other languages translate the words only.
// Videos, step timings, roles, levels, tags and links always come from the English guide.

import type { AcademyNote } from './types'

export type AcademyLocale = 'en' | 'ar'

export const LOCALES: AcademyLocale[] = ['en', 'ar']

/** The words of one guide in another language. Arrays match the English guide one for one. */
export interface GuideTranslation {
  title: string
  /** One sentence, at most about 150 characters. */
  summary: string
  /** Same number of paragraphs as the English intro, in the same order. */
  intro: string[]
  /** Same number of steps as the English guide, in the same order. */
  steps: { title: string; detail: string }[]
  /** Same number of notes as the English guide, in the same order. Omit when English has none. */
  goodToKnow?: AcademyNote[]
  troubleshooting?: AcademyNote[]
}

/** Guide slug to its translation. */
export type GuideTranslations = Record<string, GuideTranslation>
