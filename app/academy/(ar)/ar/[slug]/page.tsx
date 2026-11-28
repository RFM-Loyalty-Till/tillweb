import type { Metadata } from 'next'
import GuideView from '../../../../components/academy/GuideView'
import { getAllGuides } from '@/lib/academy'
import { guideMetadata } from '@/lib/academy/metadata'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return guideMetadata((await params).slug, 'ar')
}

export default async function GuideArabicPage({ params }: { params: Params }) {
  return <GuideView locale="ar" slug={(await params).slug} />
}
