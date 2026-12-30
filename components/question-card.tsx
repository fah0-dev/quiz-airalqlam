'use client'

import { Check, X } from 'lucide-react'
import { BidiText } from '@/components/bidi-text'
import { PaperNote } from '@/components/paper-note'
import { WriteAnswer } from '@/components/write-answer'
import { isCorrectAnswer } from '@/lib/exam-helpers'
import type { Option, Question } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

const LATIN_LETTERS = ['a', 'b', 'c', 'd']
const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د']

type Props = {
  question: Question
  /** خيارات السؤال بترتيب هذه المحاولة (قد تكون مخلوطة) */
  options: Option[]
  /** اتجاه نص السؤال: ltr للإنجليزي، rtl للعربي */
  dir?: 'ltr' | 'rtl'
  number: number
  selected?: string
  /** تظهر الإجابة الصحيحة وطريقة الحل، ويُقفل السؤال */
  revealed: boolean
  showTranslation: boolean
  /** تنبيه «خطأ في الورقة» يظهر في صفحة النتيجة فقط */
  showPaperNote?: boolean
  onAnswer: (optionId: string) => void
  /** للأسئلة الكتابية: الإجابة تُرسل بزر «تحقق» */
  needsSubmit?: boolean
}

export function QuestionCard({
  question,
  options,
  dir = 'ltr',
  number,
  selected,
  revealed,
  showTranslation,
  showPaperNote = false,
  onAnswer,
  needsSubmit = false,
}: Props) {
  const LETTERS = dir === 'rtl' ? ARABIC_LETTERS : LATIN_LETTERS
  const isCorrect = revealed && isCorrectAnswer(question, selected)
  const isWrong = revealed && Boolean(selected) && !isCorrect
  const answered = Boolean(selected)
  const correctIndex = options.findIndex((option) => option.id === question.answer)
  const correctOption = options[correctIndex]

  const badge = revealed
    ? isCorrect
      ? 'border-pen bg-pen text-paper'
      : 'border-penred bg-penred text-paper'
    : answered
      ? 'border-ink bg-ink text-paper'
      : 'border-ink-line bg-sheet text-ink-soft'

  return (
    <div dir={dir} className="grid gap-3 sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-4">
      <span
        className={cn(
          'flex size-8 items-center justify-center rounded-xl border font-mono text-xs font-medium transition-colors',
          badge,
        )}
        aria-hidden="true"
      >
        {number}
      </span>

      <div className="min-w-0">
        <p dir="auto" className="text-start text-[17px] leading-8 text-ink">
          {question.promptEn}
        </p>
        {showTranslation && (
          <p dir="auto" className="mt-1 text-sm leading-7 text-ink-soft">
            {question.promptAr}
          </p>
        )}

        {question.kind === 'write' ? (
          <WriteAnswer
            count={question.accept?.length ?? 1}
            value={selected}
            locked={revealed}
            needsSubmit={needsSubmit}
            onAnswer={onAnswer}
          />
        ) : question.kind === 'fill' ? (
          <div className="mt-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              {dir === 'rtl' ? 'اسم التعريف' : 'Word bank'}
            </p>
            <div role="radiogroup" aria-label={question.promptAr || question.promptEn} className="flex flex-wrap gap-2">
              {options
                // في المراجعة مع قائمة طويلة نعرض اختيارك والجواب الصحيح فقط
                .filter(
                  (option) =>
                    !revealed ||
                    options.length <= 10 ||
                    option.id === selected ||
                    option.id === question.answer,
                )
                .map((option) => {
                const optionCorrect = revealed && option.id === question.answer
                const optionWrong = revealed && option.id === selected && option.id !== question.answer

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={option.id === selected}
                    aria-label={showTranslation ? `${option.en} — ${option.ar}` : option.en}
                    disabled={revealed}
                    onClick={() => onAnswer(option.id)}
                    className={cn(
                      'inline-flex items-baseline gap-2 rounded-full border px-3.5 py-1.5 text-start text-[15px] font-medium transition-colors',
                      'border-ink-line bg-sheet text-ink hover:border-ink hover:bg-marker-soft',
                      option.id === selected && !revealed && 'border-ink bg-marker-soft',
                      optionCorrect && 'border-pen bg-pen-soft text-pen',
                      optionWrong && 'border-penred bg-penred-soft text-penred',
                      revealed && !optionCorrect && !optionWrong && 'border-ink-line/70 text-ink-soft',
                    )}
                  >
                    <span dir="auto">{option.en}</span>
                    {showTranslation && (
                      <span dir="auto" className="text-xs font-normal text-ink-soft">
                        {option.ar}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <div
            role="radiogroup"
            aria-label={question.promptEn}
            className={cn(
              'mt-3 grid gap-2',
              question.kind === 'tf' || options.every((option) => option.en.length <= 24)
                ? 'grid-cols-2'
                : 'grid-cols-1',
            )}
          >
            {options.map((option, index) => {
              const optionCorrect = revealed && option.id === question.answer
              const optionWrong =
                revealed && option.id === selected && option.id !== question.answer

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={option.id === selected}
                  aria-label={showTranslation ? `${option.en} — ${option.ar}` : option.en}
                  disabled={revealed}
                  onClick={() => onAnswer(option.id)}
                  className={cn(
                    'flex items-start gap-3 rounded-2xl border px-3 py-2.5 text-start transition-colors',
                    'border-ink-line bg-sheet hover:border-ink hover:bg-marker-soft',
                    option.id === selected && !revealed && 'border-ink bg-marker-soft',
                    optionCorrect && 'border-pen bg-pen-soft',
                    optionWrong && 'border-penred bg-penred-soft',
                    revealed &&
                      !optionCorrect &&
                      !optionWrong &&
                      'border-ink-line/70 bg-sheet text-ink-soft',
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border font-mono text-[11px]',
                      'border-ink-line bg-sheet text-ink-soft',
                      option.id === selected && !revealed && 'border-ink bg-ink text-paper',
                      optionCorrect && 'border-pen bg-pen text-paper',
                      optionWrong && 'border-penred bg-penred text-paper',
                    )}
                    aria-hidden="true"
                  >
                    {optionCorrect ? (
                      <Check className="size-3.5" />
                    ) : optionWrong ? (
                      <X className="size-3.5" />
                    ) : question.kind === 'tf' ? (
                      dir === 'rtl' ? (
                        option.id === 't' ? '√' : '×'
                      ) : option.id === 't' ? (
                        'T'
                      ) : (
                        'F'
                      )
                    ) : (
                      LETTERS[index]
                    )}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      dir="auto"
                      className={cn(
                        'block text-[15px] leading-7',
                        optionCorrect && 'font-medium text-pen',
                        optionWrong && 'text-penred',
                      )}
                    >
                      {option.en}
                    </span>
                    {showTranslation && (
                      <span dir="auto" className="mt-0.5 block text-xs leading-6 text-ink-soft">
                        {option.ar}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {revealed && (
          <div
            dir="rtl"
            className={cn(
              'rise-in mt-3 rounded-2xl border p-3.5',
              isCorrect ? 'border-pen/35 bg-pen-soft' : 'border-penred/35 bg-penred-soft',
            )}
          >
            <p
              className={cn(
                'flex items-center gap-2 text-sm font-semibold',
                isCorrect ? 'text-pen' : 'text-penred',
              )}
            >
              {isCorrect ? (
                <Check className="size-4 shrink-0" aria-hidden="true" />
              ) : (
                <X className="size-4 shrink-0" aria-hidden="true" />
              )}
              {isCorrect ? 'إجابة صحيحة' : selected ? 'إجابة غير صحيحة' : 'لم تُجب عن هذا السؤال'}
            </p>

            {!isCorrect && question.kind === 'write' && (
              <p className="mt-2 text-sm text-ink">
                الإجابة الصحيحة: <span className="font-semibold">{question.answer}</span>
              </p>
            )}

            {!isCorrect && correctOption && (
              <p className="mt-2 text-sm text-ink">
                الإجابة الصحيحة:{' '}
                <span dir="auto" className="font-semibold">
                  {question.kind === 'tf'
                    ? correctOption.en
                    : question.kind === 'fill'
                      ? correctOption.en
                      : `${LETTERS[correctIndex]}) ${correctOption.en}`}
                </span>
              </p>
            )}

            <p className="mt-2 text-sm leading-7 text-ink-soft">
              <span className="font-semibold text-ink">طريقة الحل: </span>
              <BidiText text={question.why} />
            </p>

            {showPaperNote && <PaperNote text={question.paperNote} />}
          </div>
        )}
      </div>
    </div>
  )
}
