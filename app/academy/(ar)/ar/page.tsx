import type { Metadata } from 'next'
import LibraryView, { type LibrarySearchParams } from '../../../components/academy/LibraryView'
import { libraryAlternates } from '@/lib/academy/metadata'

export const metadata: Metadata = libraryAlternates('ar')

export default function AcademyArabicPage({ searchParams }: { searchParams: LibrarySearchParams }) {
  return <LibraryView locale="ar" searchParams={searchParams} />
}
