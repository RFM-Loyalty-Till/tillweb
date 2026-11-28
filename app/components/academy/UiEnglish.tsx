'use client'

import { en } from '@/lib/academy/en/ui'
import { UiContext } from './locale'

export default function UiEnglish({ children }: { children: React.ReactNode }) {
  return <UiContext.Provider value={en}>{children}</UiContext.Provider>
}
