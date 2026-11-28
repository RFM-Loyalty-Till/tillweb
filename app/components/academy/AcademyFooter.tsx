import Link from 'next/link'
import { libraryPath, type AcademyUi } from '@/lib/academy/i18n'
import s from './academy.module.css'

export default function AcademyFooter({ ui }: { ui: AcademyUi }) {
  return (
    <footer className={s.foot}>
      <div className={`${s.wrap} ${s.footInner}`}>
        <p className={s.footNote}>
          <strong>{ui.footer.title}</strong>
          {ui.footer.note}
        </p>
        <ul className={s.footLinks}>
          <li>
            <Link href={libraryPath(ui.locale)}>{ui.footer.allGuides}</Link>
          </li>
          <li>
            <Link href="/knowledge-base">{ui.footer.knowledgeBase}</Link>
          </li>
          <li>
            <Link href="/contact">{ui.footer.contact}</Link>
          </li>
          <li>
            <Link href="/">{ui.footer.website}</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
