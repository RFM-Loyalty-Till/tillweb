import Image from 'next/image'
import Link from 'next/link'
import { libraryPath, type AcademyUi } from '@/lib/academy/i18n'
import HeaderProgress from './HeaderProgress'
import LanguageToggle from './LanguageToggle'
import s from './academy.module.css'

export default function AcademyHeader({ ui, slugs }: { ui: AcademyUi; slugs: string[] }) {
  return (
    <header className={s.top}>
      <a href="#academy-main" className={s.skip}>
        {ui.header.skip}
      </a>
      <div className={`${s.wrap} ${s.topInner}`}>
        <Link href={libraryPath(ui.locale)} className={s.brand} aria-label={ui.header.brandLabel}>
          <Image
            src="/images/Primarylogo-till.png"
            alt=""
            width={60}
            height={60}
            className={s.brandLogo}
            priority
          />
          {ui.header.brand}
        </Link>
        <nav className={s.topNav} aria-label={ui.header.navLabel}>
          <HeaderProgress slugs={slugs} />
          <LanguageToggle />
          <Link href="/" className={s.topLink}>
            {ui.header.website}
          </Link>
        </nav>
      </div>
    </header>
  )
}
