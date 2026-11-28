// Till Academy: languages. English is the source; other languages translate the words only.
// Videos, step timings, roles, levels, tags and links always come from the English guide.

import type { AcademyLevel, AcademyNote, AcademyRole } from './types'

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

/* ── Addresses ────────────────────────────────────────────── */

/** English lives at /academy, every other language under its own segment: /academy/ar. */
export function libraryPath(locale: AcademyLocale = 'en'): string {
  return locale === 'en' ? '/academy' : `/academy/${locale}`
}

export function localeDir(locale: AcademyLocale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr'
}

/**
 * Attributes for a piece of text that is not in the page's language: an English guide shown
 * on an Arabic page because it has no translation yet. Nothing when the languages match.
 */
export function textAttrs(
  textLocale: AcademyLocale | undefined,
  pageLocale: AcademyLocale,
): { lang: AcademyLocale; dir: 'ltr' | 'rtl' } | undefined {
  if (!textLocale || textLocale === pageLocale) return undefined
  return { lang: textLocale, dir: localeDir(textLocale) }
}

/* ── Interface words ──────────────────────────────────────── */

/**
 * Every word the Academy interface shows, in one language. Components take this instead of
 * hard-coded text. English is in ./en/ui.ts, Arabic in ./ar/ui.ts; read one with getUi()
 * on the server or useUi() in a client component.
 */
export interface AcademyUi {
  locale: AcademyLocale
  dir: 'ltr' | 'rtl'
  /** The language the toggle switches to, named in that language. */
  other: { locale: AcademyLocale; name: string }
  /** Between items of a list in running text: ", " or "، ". */
  comma: string

  meta: {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    siteName: string
    /** Open Graph locale, e.g. "ar_AE". Left out for English, as before. */
    ogLocale?: string
    guideTitle: (title: string) => string
  }

  header: {
    skip: string
    brand: string
    brandLabel: string
    navLabel: string
    website: string
    viewedOf: (done: number, total: number) => string
    guides: (total: number) => string
  }

  footer: {
    title: string
    note: string
    allGuides: string
    knowledgeBase: string
    contact: string
    website: string
  }

  home: {
    title: string
    lead: string
    /** Second sentence of the lead, shown from tablets up. Starts with a space. */
    leadMore: (guides: number) => string
    facts: (guides: number, minutes: number) => string
  }

  progress: {
    label: string
    toView: (total: number) => string
    allViewed: (total: number) => string
    viewedOf: (done: number, total: number) => string
    meterLabel: (done: number, total: number) => string
    meterIdle: (total: number) => string
    startAgain: string
    reset: string
    doneText: string
    startHere: string
    nextForYou: string
    notSaved: string
    confirm: string
    clear: string
    keep: string
  }

  library: {
    search: string
    clearSearch: string
    filters: string
    filtersOn: (count: number) => string
    topic: string
    allTopics: string
    role: string
    allRoles: string
    level: string
    allLevels: string
    viewedOrNot: string
    yourProgress: string
    notViewed: string
    viewed: string
    tags: string
    /** After a count, for screen readers: "7" + " guides". */
    countSuffix: string
    statusAll: (total: number) => string
    statusFiltered: (hits: number, total: number, query: string) => string
    linkCopied: string
    copyFailed: string
    copyLink: string
    clearAll: string
    emptyTitle: string
    emptyQuery: (query: string, withFilters: boolean) => string
    emptyTodo: string
    emptyFilters: string
    searchAll: string
    showAll: (total: number) => string
    searchResults: string
  }

  row: {
    /** "Step 4: " before the title of the step that matched a search. */
    step: (number: number) => string
    /** "Tagged " before the tag that matched a search. */
    tagged: string
    viewed: string
    notViewed: string
  }

  guide: {
    breadcrumb: string
    home: string
    about: string
    goodToKnow: string
    troubleshooting: string
    details: string
    topic: string
    forWhom: string
    level: string
    /** Between the level and its note: "Everyday" + ". " + "You will use these on most shifts." */
    levelJoin: string
    video: string
    /** After the length of the video. */
    videoFacts: string
    lastChecked: string
    /** After the date. */
    checkedAgainst: string
    tags: string
    related: string
    more: string
    pager: (direction: 'previous' | 'next', topic: string, sameTopic: boolean) => string
    viewed: string
    markViewed: string
  }

  player: {
    videoLabel: (title: string) => string
    /** Arabic pages only: the videos show the English interface with English captions. */
    videoNote?: string
    error: string
    retry: string
    back: string
    forward: string
    marked: string
    /** "Next: " before the title of the next guide. */
    next: string
    last: string
    stepOf: (number: number, total: number) => string
    idle: (steps: number) => string
    /** "First: " before the title of the first step. */
    first: string
    steps: string
    hint: string
    /** For screen readers, before a step title: "Step 4: ". */
    stepPrefix: (number: number) => string
    /** For screen readers, before a timestamp: "Plays from ". */
    playsFrom: string
  }

  roleLabel: Record<AcademyRole, string>
  levelLabel: Record<AcademyLevel, string>
  levelNote: Record<AcademyLevel, string>
  tagLabel: (tag: string) => string
  /** "Cashier, Waiter" */
  listRoles: (roles: AcademyRole[]) => string
  /** "For cashiers and waiters" */
  forRoles: (roles: AcademyRole[]) => string
  guideCount: (count: number) => string
  stepCount: (count: number) => string
  /** A total running time in whole minutes: "17 min". */
  formatMinutes: (seconds: number) => string
  /** The length of a video for screen readers: "1 minute 12 seconds". */
  spokenLength: (seconds: number) => string
  /** "2026-11-24" becomes "24 November 2026". */
  formatDate: (iso: string) => string
}
