// Till Academy: page metadata, shared by the English and Arabic routes.

import type { Metadata } from 'next'
import { getLocalGuide, siteOrigin } from './index'
import { guidePath } from './format'
import { LOCALES, libraryPath, type AcademyLocale } from './i18n'
import { getUi } from './ui'

/** The same page in every language, for <link rel="alternate" hreflang>. English is the default. */
function languages(path: (locale: AcademyLocale) => string): Record<string, string> {
  const links: Record<string, string> = {}
  for (const locale of LOCALES) links[locale] = path(locale)
  links['x-default'] = path('en')
  return links
}

/** For the layout of one language: the library page's title and description, and the site's defaults. */
export function libraryMetadata(locale: AcademyLocale): Metadata {
  const { meta } = getUi(locale)
  return {
    metadataBase: siteOrigin(),
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      type: 'website',
      siteName: meta.siteName,
      ...(meta.ogLocale ? { locale: meta.ogLocale } : {}),
    },
  }
}

/** For the library page itself: where it lives in each language. */
export function libraryAlternates(locale: AcademyLocale): Metadata {
  // Absolute page links need the live domain; leave the canonical out when it is not known.
  const hasOrigin = Boolean(siteOrigin())
  return {
    alternates: {
      ...(hasOrigin ? { canonical: libraryPath(locale) } : {}),
      languages: languages(libraryPath),
    },
  }
}

export function guideMetadata(slug: string, locale: AcademyLocale): Metadata {
  const guide = getLocalGuide(slug, locale)
  if (!guide) return {}
  const { meta } = getUi(locale)
  const hasOrigin = Boolean(siteOrigin())
  const path = guidePath(guide.slug, locale)
  return {
    title: meta.guideTitle(guide.title),
    description: guide.summary,
    alternates: {
      ...(hasOrigin ? { canonical: path } : {}),
      languages: languages((other) => guidePath(guide.slug, other)),
    },
    openGraph: {
      title: guide.title,
      description: guide.summary,
      type: 'article',
      siteName: meta.siteName,
      ...(meta.ogLocale ? { locale: meta.ogLocale } : {}),
      url: hasOrigin ? path : undefined,
      modifiedTime: guide.updated,
      images: [{ url: guide.video.poster, width: 1280, height: 720, alt: guide.title }],
      videos: [{ url: guide.video.src, type: 'video/mp4', width: 1920, height: 1080 }],
    },
  }
}
