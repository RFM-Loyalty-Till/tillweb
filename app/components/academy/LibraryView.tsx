import {
  commonTags,
  getLocalGuides,
  getTopics,
  getUi,
  libraryEntries,
  parseFilters,
  totalSeconds,
  type AcademyLocale,
} from '@/lib/academy'
import Library from './Library'
import ProgressPanel from './ProgressPanel'
import s from './academy.module.css'

export type LibrarySearchParams = Promise<Record<string, string | string[] | undefined>>

// The filters live in the address (?role=cashier&level=basics), and the page is rendered
// with them already applied, so a shared link opens on the right list straight away.
export default async function LibraryView({
  locale,
  searchParams,
}: {
  locale: AcademyLocale
  searchParams: LibrarySearchParams
}) {
  const ui = getUi(locale)
  const initialFilters = parseFilters(await searchParams)
  const guides = getLocalGuides(locale)
  const minutes = Math.round(totalSeconds() / 60)

  return (
    <div className={s.wrap}>
      <div className={s.libHead}>
        <div>
          <h1 className={s.h1}>{ui.home.title}</h1>
          <p className={s.lead}>
            {ui.home.lead}
            <span className={s.leadMore}>{ui.home.leadMore(guides.length)}</span>
          </p>
          <p className={s.libFacts}>{ui.home.facts(guides.length, minutes)}</p>
        </div>
        <ProgressPanel
          guides={guides.map((guide) => ({
            slug: guide.slug,
            title: guide.title,
            seconds: guide.video.seconds,
            topic: guide.topic,
            ...(guide.lang === locale ? {} : { lang: guide.lang }),
          }))}
        />
      </div>

      <Library
        entries={libraryEntries(locale)}
        topics={getTopics(locale)}
        tags={commonTags()}
        initialFilters={initialFilters}
      />
    </div>
  )
}
