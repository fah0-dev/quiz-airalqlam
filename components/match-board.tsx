'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { BidiText } from '@/components/bidi-text'
import { PaperNote } from '@/components/paper-note'
import type { Option, Question } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

type BoardProps = {
  questions: Question[]
  /** التعريفات بترتيب هذه المحاولة */
  defs: Option[]
  numbers: Record<string, number>
  answers: Record<string, string>
  instant: boolean
  showTranslation: boolean
  onAnswer: (questionId: string, defId: string) => void
  onRemove: (questionId: string) => void
}

export function MatchBoard({
  questions,
  defs,
  numbers,
  answers,
  instant,
  showTranslation,
  onAnswer,
  onRemove,
}: BoardProps) {
  const [picked, setPicked] = useState<string | null>(null)

  const placedIn = (defId: string) =>
    questions.find((question) => answers[question.id] === defId)

  const solved = questions.filter((question) => Boolean(answers[question.id]))

  const pickWord = (question: Question) => {
    if (instant && answers[question.id]) return
    setPicked((current) => (current === question.id ? null : question.id))
  }

  const pickDef = (defId: string) => {
    const occupant = placedIn(defId)
    if (instant && occupant) return

    if (!picked) {
      if (occupant) onRemove(occupant.id)
      return
    }

    if (occupant && occupant.id === picked) {
      setPicked(null)
      return
    }

    onAnswer(picked, defId)
    setPicked(null)
  }

  return (
    <div>
      <p className="mb-3 text-sm text-ink-soft">
        {picked
          ? 'اختر التعريف المناسب للكلمة المحدّدة.'
          : 'انقر كلمة من العمود الأول، ثم انقر التعريف المناسب لها.'}
      </p>

      <div dir="ltr" className="overflow-hidden rounded-3xl border border-ink-line bg-sheet">
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-ink-line p-4 sm:border-b-0 sm:border-e">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              Words
            </p>
            <ul className="space-y-2">
              {questions.map((question) => {
                const answered = Boolean(answers[question.id])
                const ok = answers[question.id] === question.answer
                const locked = instant && answered
                const isPicked = picked === question.id

                return (
                  <li key={question.id}>
                    <button
                      type="button"
                      onClick={() => pickWord(question)}
                      aria-pressed={isPicked}
                      disabled={locked}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-2xl border px-3 py-2.5 text-start transition-colors',
                        'border-ink-line bg-sheet text-ink hover:border-ink hover:bg-marker-soft',
                        isPicked && 'border-ink bg-marker-soft',
                        locked && ok && 'border-pen bg-pen-soft text-pen',
                        locked && !ok && 'border-penred bg-penred-soft text-penred',
                        answered && !instant && !isPicked && 'border-ink-line bg-secondary text-ink-soft',
                      )}
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-current font-mono text-[11px]">
                        {numbers[question.id]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span dir="ltr" className="block text-[15px] font-medium leading-7">
                          {question.promptEn}
                        </span>
                        {showTranslation && (
                          <span dir="auto" className="block text-xs leading-6 text-ink-soft">
                            {question.promptAr}
                          </span>
                        )}
                      </span>
                      {locked && (
                        <span aria-hidden="true">
                          {ok ? <Check className="size-4" /> : <X className="size-4" />}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              Meanings
            </p>
            <ul className="space-y-2">
              {defs.map((def) => {
                const occupant = placedIn(def.id)
                const locked = Boolean(occupant) && instant
                const ok = occupant?.answer === def.id

                return (
                  <li key={def.id}>
                    <button
                      type="button"
                      onClick={() => pickDef(def.id)}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-2xl border px-3 py-2.5 text-start transition-colors',
                        'border-ink-line bg-sheet text-ink hover:border-ink',
                        picked && !occupant && 'hover:bg-marker-soft',
                        occupant && !instant && 'border-ink bg-sheet',
                        locked && ok && 'border-pen bg-pen-soft',
                        locked && !ok && 'border-penred bg-penred-soft',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-7 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px]',
                          'border-ink-line text-ink-soft',
                          occupant && !instant && 'border-ink bg-ink text-paper',
                          locked && ok && 'border-pen bg-pen text-paper',
                          locked && !ok && 'border-penred bg-penred text-paper',
                        )}
                        aria-hidden="true"
                      >
                        {occupant ? numbers[occupant.id] : '—'}
                      </span>
                      <span className="min-w-0 flex-1 text-start">
                        <span dir="ltr" className="block text-[15px] leading-7">
                          {def.en}
                        </span>
                        {showTranslation && (
                          <span dir="auto" className="block text-xs leading-6 text-ink-soft">
                            {def.ar}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      {instant && solved.length > 0 && (
        <div className="mt-3 space-y-2">
          {solved.map((question) => {
            const ok = answers[question.id] === question.answer
            const correctDef = question.options.find((option) => option.id === question.answer)

            return (
              <div
                key={question.id}
                dir="rtl"
                className={cn(
                  'rise-in flex gap-3 rounded-2xl border p-3.5',
                  ok ? 'border-pen/35 bg-pen-soft' : 'border-penred/35 bg-penred-soft',
                )}
              >
                <span className={cn('mt-0.5 shrink-0', ok ? 'text-pen' : 'text-penred')}>
                  {ok ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : (
                    <X className="size-4" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p dir="ltr" className="text-start text-sm text-ink">
                    <span className="font-mono text-ink-soft">{numbers[question.id]}.</span>{' '}
                    <span className="font-semibold">{question.promptEn}</span> ={' '}
                    <span className="font-semibold">{correctDef?.en}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-7 text-ink-soft">
                    <span className="font-semibold text-ink">طريقة الحل: </span>
                    <BidiText text={question.why} />
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function MatchReviewRow({
  question,
  number,
  chosenDefId,
  showTranslation,
}: {
  question: Question
  number: number
  chosenDefId?: string
  showTranslation: boolean
}) {
  const chosen = question.options.find((option) => option.id === chosenDefId)
  const correct = question.options.find((option) => option.id === question.answer)
  const ok = chosenDefId === question.answer

  return (
    <div
      className={cn(
        'rounded-2xl border p-4',
        ok ? 'border-pen/35 bg-pen-soft' : 'border-penred/35 bg-penred-soft',
      )}
    >
      <p className="text-[15px] leading-7 text-ink">
        <span className="font-mono text-ink-soft">{number}.</span>{' '}
        <span dir="ltr" className="font-semibold">
          {question.promptEn}
        </span>
        {showTranslation && <span className="ms-2 text-xs text-ink-soft">{question.promptAr}</span>}
      </p>
      <p className="mt-1.5 text-sm leading-7 text-ink">
        الصحيح:{' '}
        <span dir="ltr" className="font-medium text-pen">
          {correct?.en}
        </span>
      </p>
      {showTranslation && correct && (
        <p className="text-xs leading-6 text-ink-soft">{correct.ar}</p>
      )}
      <p className="mt-1 text-sm leading-7 text-ink-soft">
        {chosen ? (
          <>
            <span>إجابتك: </span>
            <span dir="ltr" className={ok ? 'text-pen' : 'text-penred'}>
              {chosen.en}
            </span>
          </>
        ) : (
          'لم تُجب عن هذه الكلمة.'
        )}
      </p>
      <p className="mt-2 text-sm leading-7 text-ink-soft">
        <span className="font-semibold text-ink">طريقة الحل: </span>
        <BidiText text={question.why} />
      </p>
      <PaperNote text={question.paperNote} />
    </div>
  )
}
