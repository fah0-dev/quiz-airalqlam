'use client'

import { Check, X } from 'lucide-react'
import { BidiText } from '@/components/bidi-text'
import type { Option, Question } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

type Props = {
  questions: Question[]
  /** أسماء المصطلحات بترتيب هذه المحاولة */
  options: Option[]
  numbers: Record<string, number>
  answers: Record<string, string>
  instant: boolean
  onAnswer: (questionId: string, optionId: string) => void
  onRemove: (questionId: string) => void
}

/** المصطلح العلمي: الأسماء في رأس القسم، واسم كل تعريف يظهر في رأس بطاقته */
export function TermBoard({
  questions,
  options,
  numbers,
  answers,
  instant,
  onAnswer,
  onRemove,
}: Props) {
  const used = new Set(questions.map((question) => answers[question.id]).filter(Boolean))

  return (
    <div dir="rtl">
      <div className="rounded-2xl border border-pen/40 bg-pen-soft p-4">
        <h3 className="text-sm font-bold text-pen">أسماء التعريفات</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {options.map((option) => (
            <li
              key={option.id}
              className={cn(
                'rounded-full border border-ink-line bg-sheet px-3 py-1 text-sm',
                used.has(option.id) && 'text-ink-soft line-through opacity-60',
              )}
            >
              {option.en}
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-6 space-y-4">
        {questions.map((question) => {
          const selected = answers[question.id]
          const revealed = instant && Boolean(selected)
          const correct = revealed && selected === question.answer
          const wrong = revealed && selected !== question.answer

          return (
            <li
              key={question.id}
              className={cn(
                'overflow-hidden rounded-2xl border border-ink-line bg-sheet',
                correct && 'border-pen',
                wrong && 'border-penred',
              )}
            >
              <div
                className={cn(
                  'flex items-center gap-3 border-b border-ink-line bg-marker-soft px-4 py-2.5',
                  correct && 'bg-pen-soft',
                  wrong && 'bg-penred-soft',
                )}
              >
                <span className="font-mono text-xs text-ink-soft">{numbers[question.id]}</span>
                <select
                  aria-label={`اسم التعريف: ${question.promptEn}`}
                  value={selected ?? ''}
                  disabled={revealed}
                  onChange={(event) =>
                    event.target.value
                      ? onAnswer(question.id, event.target.value)
                      : onRemove(question.id)
                  }
                  className="min-w-0 flex-1 rounded-lg border border-ink-line bg-sheet px-3 py-1.5 text-base font-bold text-ink disabled:opacity-100"
                >
                  <option value="">— اسم التعريف —</option>
                  {options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.en}
                    </option>
                  ))}
                </select>
                {correct && <Check className="size-5 text-pen" aria-label="صحيح" />}
                {wrong && <X className="size-5 text-penred" aria-label="خطأ" />}
              </div>

              <div className="px-4 py-3">
                <p className="leading-8">{question.promptEn}</p>
                {revealed && (
                  <p className="mt-2 text-sm leading-7 text-ink-soft">
                    {wrong && (
                      <span className="block font-semibold text-ink">
                        الاسم الصحيح: {question.answer}
                      </span>
                    )}
                    <BidiText text={question.why} />
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
