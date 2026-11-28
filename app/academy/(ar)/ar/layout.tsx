// Till Academy in Arabic, at /academy/ar: the same library and guides, right to left.
// The words come from lib/academy/ar; the videos, timings and filters are the English ones.
import type { Metadata } from 'next'
import { Geist, IBM_Plex_Sans_Arabic } from 'next/font/google'
import AcademyShell from '../../../components/academy/AcademyShell'
import { libraryMetadata } from '@/lib/academy/metadata'

// Geist has no Arabic letters. It still sets every Latin word and number on these pages
// (Till, button names, demo data, times); IBM Plex Sans Arabic sets the Arabic.
//
// adjustFontFallback is off for Geist on purpose. With it on, next/font adds a stand-in face
// made from the device's Arial right after Geist in the font list, and Arial has Arabic
// letters: on Windows, macOS and iOS the Arabic would then be drawn in Arial and never
// reach IBM Plex Sans Arabic.
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap', adjustFontFallback: false })
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = libraryMetadata('ar')

export default function AcademyArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <AcademyShell locale="ar" fonts={`${geist.variable} ${arabic.variable}`}>
      {children}
    </AcademyShell>
  )
}
