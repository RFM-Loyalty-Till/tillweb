import { getAllGuides } from '@/lib/academy'
import type { AcademyLocale } from '@/lib/academy/i18n'
import { getUi } from '@/lib/academy/ui'
import AcademyFooter from './AcademyFooter'
import AcademyHeader from './AcademyHeader'
import UiArabic from './UiArabic'
import UiEnglish from './UiEnglish'
import s from './academy.module.css'

/**
 * The Academy's own chrome, in one language. The marketing site's <html> stays English and
 * left-to-right; the language and direction of the Academy are set here, on its shell.
 * `fonts` is the class that defines the font variables for this language.
 */
export default function AcademyShell({
  locale,
  fonts,
  children,
}: {
  locale: AcademyLocale
  fonts: string
  children: React.ReactNode
}) {
  const ui = getUi(locale)
  const slugs = getAllGuides().map((guide) => guide.slug)
  const UiProvider = locale === 'ar' ? UiArabic : UiEnglish
  return (
    <div className={`${s.shell} ${fonts}`} lang={locale} dir={ui.dir}>
      <UiProvider>
        <AcademyHeader ui={ui} slugs={slugs} />
        <main id="academy-main" className={s.main}>
          {children}
        </main>
        <AcademyFooter ui={ui} />
      </UiProvider>
    </div>
  )
}
