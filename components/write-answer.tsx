'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Props = {
  count: number
  /** الإجابة المحفوظة: كل خانة في سطر */
  value?: string
  locked: boolean
  /** في الوضع الفوري لا تُرسل الإجابة إلا بزر «تحقق» */
  needsSubmit: boolean
  onAnswer: (value: string) => void
}

export function WriteAnswer({ count, value, locked, needsSubmit, onAnswer }: Props) {
  const [draft, setDraft] = useState(() => {
    const saved = value?.split('\n') ?? []
    return Array.from({ length: count }, (_, index) => saved[index] ?? '')
  })
  const joined = (list: string[]) => (list.some((item) => item.trim()) ? list.join('\n') : '')

  return (
    <form
      className="mt-3 space-y-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (joined(draft)) onAnswer(joined(draft))
      }}
    >
      {draft.map((item, index) => (
        <label key={index} className="flex items-center gap-3">
          <span className="font-mono text-xs text-ink-soft">{index + 1}</span>
          <input
            type="text"
            dir="auto"
            autoComplete="off"
            value={item}
            disabled={locked}
            placeholder="اكتب هنا"
            onChange={(event) => {
              const next = draft.map((old, i) => (i === index ? event.target.value : old))
              setDraft(next)
              if (!needsSubmit) onAnswer(joined(next))
            }}
            className="min-w-0 flex-1 rounded-xl border border-ink-line bg-sheet px-3 py-2.5 text-base text-ink focus:border-pen"
          />
        </label>
      ))}
      {needsSubmit && !locked && (
        <Button type="submit" disabled={!joined(draft)} className="h-10 rounded-xl px-5">
          تحقق
        </Button>
      )}
    </form>
  )
}
