import type { Metadata } from 'next'
import LibraryView, { type LibrarySearchParams } from '../../components/academy/LibraryView'
import { libraryAlternates } from '@/lib/academy/metadata'

export const metadata: Metadata = libraryAlternates('en')

export default function AcademyPage({ searchParams }: { searchParams: LibrarySearchParams }) {
  return <LibraryView locale="en" searchParams={searchParams} />
}
