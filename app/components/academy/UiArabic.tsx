'use client'

import { ar } from '@/lib/academy/ar/ui'
import { UiContext } from './locale'

export default function UiArabic({ children }: { children: React.ReactNode }) {
  return <UiContext.Provider value={ar}>{children}</UiContext.Provider>
}
