'use client'

import { TranslateToggle } from '@/components/translate-toggle'
import type { Subject } from '@/lib/exam-types'

export function SiteHeader({
  subject,
  translationAvailable,
  showTranslation,
  onToggleTranslation,
}: {
  subject: Subject
  translationAvailable: boolean
  showTranslation: boolean
  onToggleTranslation: () => void
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-line bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-marker font-mono text-[11px] font-semibold text-ink">
            {subject.no}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold">ورقة الاختبار · {subject.titleAr}</p>
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
              {subject.titleEn} worksheet
            </p>
          </div>
        </div>

        {translationAvailable && (
          <div className="ms-auto">
            <TranslateToggle on={showTranslation} onToggle={onToggleTranslation} />
          </div>
        )}
      </div>
    </header>
  )
}
