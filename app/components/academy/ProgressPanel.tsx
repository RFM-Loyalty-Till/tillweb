'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { formatLength, guidePath } from '@/lib/academy/format'
import type { AcademyTopic } from '@/lib/academy/types'
import { textAttrs, type AcademyLocale } from '@/lib/academy/i18n'
import { useUi } from './locale'
import { resetViewed, useViewed } from './viewedStore'
import s from './academy.module.css'

interface ProgressGuide {
  slug: string
  title: string
  seconds: number
  topic: AcademyTopic
  /** Set when the title is not in the page language. */
  lang?: AcademyLocale
}

/**
 * The checklist, at the top of the library: how many guides are viewed, one segment per
 * guide grouped by topic, the next guide to watch, and the finished state with a reset.
 */
export default function ProgressPanel({ guides }: { guides: ProgressGuide[] }) {
  const ui = useUi()
  const t = ui.progress
  const { ready, viewed, saved } = useViewed()
  const [confirming, setConfirming] = useState(false)

  const total = guides.length
  const done = guides.filter((guide) => viewed.has(guide.slug)).length
  const next = guides.find((guide) => !viewed.has(guide.slug))
  const complete = ready && done === total

  const groups: ProgressGuide[][] = []
  for (const guide of guides) {
    const last = groups[groups.length - 1]
    if (last && last[0].topic === guide.topic) last.push(guide)
    else groups.push([guide])
  }

  const countText = !ready ? t.toView(total) : complete ? t.allViewed(total) : t.viewedOf(done, total)

  return (
    <section className={s.progress} aria-label={t.label}>
      <div className={s.progressLine}>
        <p className={complete ? s.doneTitle : s.progressCount}>{countText}</p>
        {ready && done > 0 && !confirming && (
          <button type="button" className={s.textBtn} onClick={() => setConfirming(true)}>
            {complete ? t.startAgain : t.reset}
          </button>
        )}
      </div>

      <div className={s.meter} role="img" aria-label={ready ? t.meterLabel(done, total) : t.meterIdle(total)}>
        {groups.map((group) => (
          <span key={group[0].topic} className={s.meterGroup} style={{ flex: group.length }}>
            {group.map((guide) => (
              <span key={guide.slug} className={s.meterSeg} data-on={ready && viewed.has(guide.slug)} />
            ))}
          </span>
        ))}
      </div>

      {complete ? (
        <p className={s.doneText}>{t.doneText}</p>
      ) : (
        next && (
          <Link href={guidePath(next.slug, ui.locale)} className={s.nextUp}>
            <span className={s.nextLabel}>{done === 0 ? t.startHere : t.nextForYou}</span>
            <span className={s.nextTitle} {...textAttrs(next.lang, ui.locale)}>
              {next.title}
            </span>
            <span className={s.nextGo}>
              <span className={s.num} dir="ltr">
                {formatLength(next.seconds)}
              </span>
              <ArrowRight className={s.mirror} aria-hidden="true" size={16} />
            </span>
          </Link>
        )
      )}

      {ready && !saved && (
        <p className={s.progressNote}>{t.notSaved}</p>
      )}

      <div aria-live="polite">
        {confirming && (
          <div className={s.confirm}>
            <p>{t.confirm}</p>
            <button
              type="button"
              className={s.textBtn}
              onClick={() => {
                resetViewed()
                setConfirming(false)
              }}
            >
              {t.clear}
            </button>
            <button type="button" className={s.textBtn} onClick={() => setConfirming(false)}>
              {t.keep}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
