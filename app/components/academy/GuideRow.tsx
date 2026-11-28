'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { formatLength, guidePath, guideThumb } from '@/lib/academy/format'
import { textAttrs, type AcademyLocale } from '@/lib/academy/i18n'
import { highlightParts, type SearchHit } from '@/lib/academy/search'
import type { AcademyLevel, AcademyRole } from '@/lib/academy/types'
import { useUi } from './locale'
import { useViewed } from './viewedStore'
import s from './academy.module.css'

export interface GuideRowData {
  slug: string
  title: string
  summary: string
  roles: AcademyRole[]
  level: AcademyLevel
  seconds: number
  /** Set when the title and summary are not in the page language. */
  lang?: AcademyLocale
}

function Highlight({ text, q }: { text: string; q?: string }) {
  if (!q) return <>{text}</>
  return (
    <>
      {highlightParts(text, q).map((part, index) =>
        part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
      )}
    </>
  )
}

/** One guide in a list: picture of the screen, title, summary, who it is for, length, viewed mark. */
export default function GuideRow({
  guide,
  q,
  reason,
  headingLevel = 3,
}: {
  guide: GuideRowData
  q?: string
  reason?: SearchHit['reason']
  headingLevel?: 3 | 4
}) {
  const ui = useUi()
  const { ready, viewed } = useViewed()
  const isViewed = viewed.has(guide.slug)
  const Heading = headingLevel === 3 ? 'h3' : 'h4'
  const href = guidePath(guide.slug, ui.locale)
  const foreign = textAttrs(guide.lang, ui.locale)

  return (
    <li className={s.row}>
      <span className={s.thumb}>
        <Image
          src={guideThumb(guide.slug)}
          alt=""
          width={640}
          height={400}
          sizes="(min-width: 64rem) 128px, (min-width: 40rem) 120px, 88px"
        />
      </span>
      <div className={s.rowText}>
        <Heading className={s.rowTitle} {...foreign}>
          <Link href={href} className={s.rowLink}>
            <Highlight text={guide.title} q={q} />
          </Link>
        </Heading>
        <p className={s.rowSummary} {...foreign}>
          <Highlight text={guide.summary} q={q} />
        </p>
        {reason?.kind === 'step' && (
          <p className={s.rowWhy}>
            <Link href={`${href}#step-${reason.index + 1}`}>
              {ui.row.step(reason.index + 1)}
              <bdi {...foreign}>
                <Highlight text={reason.title} q={q} />
              </bdi>
            </Link>
          </p>
        )}
        {reason?.kind === 'tag' && (
          <p className={s.rowWhy}>
            <span>
              {ui.row.tagged}
              <Highlight text={ui.tagLabel(reason.tag)} q={q} />
            </span>
          </p>
        )}
        {/* An Arabic page found by its English name: show the name that matched. */}
        {reason?.kind === 'title' && (
          <p className={s.rowWhy}>
            <span lang="en" dir="ltr">
              <Highlight text={reason.title} q={q} />
            </span>
          </p>
        )}
      </div>
      <p className={s.rowMeta}>
        <span className={s.rowLen}>
          <span aria-hidden="true" dir="ltr">
            {formatLength(guide.seconds)}
          </span>
          <span className={s.srOnly}>{ui.spokenLength(guide.seconds)}</span>
        </span>
        <span className={s.rowLevel}>{ui.levelLabel[guide.level]}</span>
        <span className={s.rowRoles}>{ui.listRoles(guide.roles)}</span>
      </p>
      <span className={s.mark} data-on={isViewed} data-ready={ready}>
        <Check aria-hidden="true" strokeWidth={3} />
        {ready && <span className={s.srOnly}>{isViewed ? ui.row.viewed : ui.row.notViewed}</span>}
      </span>
    </li>
  )
}
