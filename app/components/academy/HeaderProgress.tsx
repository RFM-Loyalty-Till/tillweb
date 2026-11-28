'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { libraryPath } from '@/lib/academy/i18n'
import { useUi } from './locale'
import { useViewed } from './viewedStore'
import s from './academy.module.css'

/** Progress in the top bar of guide pages. The library shows the full checklist instead. */
export default function HeaderProgress({ slugs }: { slugs: string[] }) {
  const ui = useUi()
  const pathname = usePathname()
  const { ready, viewed } = useViewed()
  const home = libraryPath(ui.locale)
  if (pathname === home) return null

  const total = slugs.length
  const done = slugs.filter((slug) => viewed.has(slug)).length
  return (
    <Link href={home} className={s.topProgress}>
      <span className={s.topMeter} aria-hidden="true">
        <i style={{ width: `${ready ? (done / total) * 100 : 0}%` }} />
      </span>
      {ready ? ui.header.viewedOf(done, total) : ui.header.guides(total)}
    </Link>
  )
}
