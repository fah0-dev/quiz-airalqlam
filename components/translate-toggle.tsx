'use client'

import { Languages } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  on: boolean
  onToggle: () => void
  label?: string
  className?: string
}

export function TranslateToggle({ on, onToggle, label = 'الترجمة', className }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label || 'إظهار الترجمة العربية'}
      onClick={onToggle}
      className={cn(
        'inline-flex h-9 shrink-0 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors',
        on ? 'border-ink bg-ink text-paper' : 'border-ink-line bg-sheet text-ink hover:border-ink',
        className,
      )}
    >
      <Languages className="size-4" aria-hidden="true" />
      {label && <span>{label}</span>}
      <span
        className={cn(
          'flex h-4 w-7 items-center border px-0.5',
          on ? 'justify-end border-paper/50' : 'justify-start border-ink/40',
        )}
        aria-hidden="true"
      >
        <span className="size-2.5 bg-current" />
      </span>
    </button>
  )
}
