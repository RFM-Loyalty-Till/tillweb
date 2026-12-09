// Till Academy: read access to the guides. This file imports every guide, so use it from
// server components. Client components import from './format' and './search' instead.

import { guidesAr } from './ar/guides'
import { topicsAr } from './ar/labels'
import { guides } from './guides'
import type { AcademyLocale, GuideTranslations } from './i18n'
import { topics } from './topics'
import type { LibraryEntry } from './search'
import type { AcademyGuide, AcademyNote, AcademyTopic, AcademyTopicInfo } from './types'
import { getUi } from './ui'

export * from './format'
export * from './i18n'
export * from './search'
export type * from './types'
export { getUi, topics }

/** Every guide in learning order: by topic as listed in topics.ts, then by `order`. */
export function getAllGuides(): AcademyGuide[] {
  return guides
}

export function getGuide(slug: string): AcademyGuide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

/** The topics that have guides, in library order, named in the given language. */
export function getTopics(locale: AcademyLocale = 'en'): AcademyTopicInfo[] {
  // A topic is listed once its first guide is published, so a planned topic stays hidden until then.
  const listed = topics.filter((topic) => guides.some((guide) => guide.topic === topic.slug))
  if (locale === 'en') return listed
  return listed.map((topic) => ({ ...topic, ...topicsAr[topic.slug] }))
}

export function getTopic(slug: AcademyTopic, locale: AcademyLocale = 'en'): AcademyTopicInfo {
  return getTopics(locale).find((topic) => topic.slug === slug) ?? { slug, name: slug, description: '' }
}

export function topicGuides(topic: AcademyTopic): AcademyGuide[] {
  return guides.filter((guide) => guide.topic === topic).sort((a, b) => a.order - b.order)
}

export function guidesByTopic(): { topic: AcademyTopicInfo; guides: AcademyGuide[] }[] {
  return topics.map((topic) => ({ topic, guides: topicGuides(topic.slug) }))
}

export interface AdjacentGuide {
  guide: AcademyGuide
  /** False when the neighbour is the first or last guide of the next or previous topic. */
  sameTopic: boolean
}

/** The guides before and after this one in learning order, crossing topics at the ends. */
export function adjacentGuides(slug: string): { previous: AdjacentGuide | null; next: AdjacentGuide | null } {
  const index = guides.findIndex((guide) => guide.slug === slug)
  if (index < 0) return { previous: null, next: null }
  const wrap = (neighbour: AcademyGuide | undefined): AdjacentGuide | null =>
    neighbour ? { guide: neighbour, sameTopic: neighbour.topic === guides[index].topic } : null
  return { previous: wrap(guides[index - 1]), next: wrap(guides[index + 1]) }
}

export function relatedGuides(guide: AcademyGuide): AcademyGuide[] {
  return guide.related
    .map((slug) => getGuide(slug))
    .filter((related): related is AcademyGuide => Boolean(related))
}

/** Tags with the number of guides that carry them, most used first. */
export function tagCounts(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const guide of guides) for (const tag of guide.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag),
  )
}

/** Tags shared by at least three guides: the ones worth offering as filters. */
export function commonTags(): string[] {
  return tagCounts()
    .filter(({ count }) => count >= 3)
    .map(({ tag }) => tag)
}

export function totalSeconds(list: AcademyGuide[] = guides): number {
  return list.reduce((sum, guide) => sum + guide.video.seconds, 0)
}

export function toLibraryEntry(guide: AcademyGuide): LibraryEntry {
  return {
    slug: guide.slug,
    title: guide.title,
    summary: guide.summary,
    topic: guide.topic,
    roles: guide.roles,
    level: guide.level,
    tags: guide.tags,
    seconds: guide.video.seconds,
    steps: guide.steps.map((step) => ({ title: step.title, detail: step.detail })),
  }
}

export function libraryEntries(locale: AcademyLocale = 'en'): LibraryEntry[] {
  if (locale === 'en') return guides.map(toLibraryEntry)
  const ui = getUi(locale)
  return getLocalGuides(locale).map((guide) => ({
    ...toLibraryEntry(guide),
    ...(guide.lang === locale ? {} : { lang: guide.lang }),
    titleEn: guide.titleEn,
    tagLabels: guide.tags.map((tag) => ui.tagLabel(tag)),
  }))
}

/* ── Other languages ──────────────────────────────────────── */

const TRANSLATIONS: Partial<Record<AcademyLocale, GuideTranslations>> = { ar: guidesAr }

/**
 * A guide with its words in the page language. Everything that is not words (video, step
 * timings, roles, level, tags, related guides, order) is the English guide's.
 */
export interface LocalGuide extends AcademyGuide {
  /** The language the title, summary, write-up and steps are in: the page language, or 'en' until the guide is translated. */
  lang: AcademyLocale
  /** The notes can lag behind the rest, so each list says which language it is in. */
  goodToKnowLang: AcademyLocale
  troubleshootingLang: AcademyLocale
  titleEn: string
}

function sameLength(a: unknown[] | undefined, b: unknown[] | undefined): boolean {
  return (a?.length ?? 0) === (b?.length ?? 0)
}

export function localizeGuide(guide: AcademyGuide, locale: AcademyLocale = 'en'): LocalGuide {
  const english: LocalGuide = { ...guide, lang: 'en', goodToKnowLang: 'en', troubleshootingLang: 'en', titleEn: guide.title }
  const words = TRANSLATIONS[locale]?.[guide.slug]
  // The steps carry the video timings, so a translation with a different number of steps
  // cannot be lined up with the video. Show English until it is fixed.
  if (!words || !words.title || !words.summary || !sameLength(words.steps, guide.steps)) return english

  const notes = (translated: AcademyNote[] | undefined, source: AcademyNote[] | undefined) =>
    translated && translated.length > 0 && sameLength(translated, source)
      ? { list: translated, lang: locale }
      : { list: source, lang: 'en' as AcademyLocale }
  const goodToKnow = notes(words.goodToKnow, guide.goodToKnow)
  const troubleshooting = notes(words.troubleshooting, guide.troubleshooting)

  return {
    ...english,
    lang: locale,
    title: words.title,
    summary: words.summary,
    intro: words.intro.length > 0 ? words.intro : guide.intro,
    steps: guide.steps.map((step, index) => ({ ...step, title: words.steps[index].title, detail: words.steps[index].detail })),
    goodToKnow: goodToKnow.list,
    goodToKnowLang: goodToKnow.lang,
    troubleshooting: troubleshooting.list,
    troubleshootingLang: troubleshooting.lang,
  }
}

const localGuides = new Map<AcademyLocale, LocalGuide[]>()

/** Every guide in learning order, in the given language where a translation exists. */
export function getLocalGuides(locale: AcademyLocale = 'en'): LocalGuide[] {
  let list = localGuides.get(locale)
  if (!list) {
    list = guides.map((guide) => localizeGuide(guide, locale))
    localGuides.set(locale, list)
  }
  return list
}

export function getLocalGuide(slug: string, locale: AcademyLocale = 'en'): LocalGuide | undefined {
  return getLocalGuides(locale).find((guide) => guide.slug === slug)
}

/**
 * The public address of the site, for absolute links in page metadata. Set
 * NEXT_PUBLIC_SITE_URL to the live domain; on Vercel the production domain is used
 * when it is not set. Undefined on a developer's machine.
 */
export function siteOrigin(): URL | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  try {
    if (explicit) return new URL(explicit)
    if (vercel) return new URL(`https://${vercel}`)
  } catch {
    // A malformed value should not break the build.
  }
  return undefined
}
