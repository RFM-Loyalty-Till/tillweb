// Till Academy: how-to videos and written guides for Till CloudPOS. A reference tool for
// restaurant staff, so it has its own quiet chrome instead of the marketing header and footer.
// This is the English Academy, at /academy. The Arabic one is next door in (ar)/ar.
import type { Metadata } from 'next'
import { Geist, IBM_Plex_Sans_Arabic } from 'next/font/google'
import AcademyShell from '../../components/academy/AcademyShell'
import { libraryMetadata } from '@/lib/academy/metadata'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })

// English pages show one Arabic word: "العربية" on the language link. It is set in the
// same face as the Arabic pages, fetched only when that word is drawn (no preload).
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: '400',
  variable: '--font-arabic',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = libraryMetadata('en')

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <AcademyShell locale="en" fonts={`${geist.variable} ${arabic.variable}`}>
      {children}
    </AcademyShell>
  )
}
