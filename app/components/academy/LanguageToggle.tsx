'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { libraryPath, type AcademyLocale } from '@/lib/academy/i18n'
import { filtersToQuery, parseFilters } from '@/lib/academy/search'
import { useUi } from './locale'
import s from './academy.module.css'

/** The same page in the other language: /academy/open-shift and /academy/ar/open-shift. */
function counterpart(pathname: string, from: AcademyLocale, to: AcademyLocale): string {
  const here = libraryPath(from)
  const rest = pathname === here || pathname.startsWith(`${here}/`) ? pathname.slice(here.length) : ''
  return `${libraryPath(to)}${rest}`
}

function ToggleLink({ query = '' }: { query?: string }) {
  const ui = useUi()
  const pathname = usePathname()
  const target = ui.other.locale
  return (
    <Link href={`${counterpart(pathname, ui.locale, target)}${query}`} className={s.langLink} lang={target} hrefLang={target}>
      {ui.other.name}
    </Link>
  )
}

/** On the library the filters and the search are in the address; carry them across. */
function ToggleWithFilters() {
  const ui = useUi()
  const pathname = usePathname()
  const params = useSearchParams()
  const onLibrary = pathname === libraryPath(ui.locale)
  return <ToggleLink query={onLibrary ? filtersToQuery(parseFilters(params)) : ''} />
}

/**
 * A plain link to this page in the other language, labelled with that language's own name.
 * Reading the address needs the browser, so the server sends the link without the filters
 * and the browser adds them.
 */
export default function LanguageToggle() {
  return (
    <Suspense fallback={<ToggleLink />}>
      <ToggleWithFilters />
    </Suspense>
  )
}
