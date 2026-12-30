'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Clock, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MatchBoard } from '@/components/match-board'
import { PassageBlock } from '@/components/passage-block'
import { QuestionCard } from '@/components/question-card'
import { TermBoard } from '@/components/term-board'
import { TranslateToggle } from '@/components/translate-toggle'
import { buildExamSections, formatDuration, orderedOptions } from '@/lib/exam-helpers'
import type { Session } from '@/lib/exam-session'
import type { Subject } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

type Props = {
  session: Session
  subject: Subject
  showTranslation: boolean
  onToggleTranslation: () => void
  onAnswer: (questionId: string, optionId: string) => void
  onRemove: (questionId: string) => void
  onFinish: () => void
  onExit: () => void
}

export function ExamView({
  session,
  subject,
  showTranslation,
  onToggleTranslation,
  onAnswer,
  onRemove,
  onFinish,
  onExit,
}: Props) {
  const translationAvailable = subject.dir === 'ltr'
  const sections = useMemo(
    () => buildExamSections(session.questionIds, subject.sections, subject.questions),
    [session.questionIds, subject],
  )

  const numbers = useMemo(() => {
    const map: Record<string, number> = {}
    session.questionIds.forEach((id, index) => {
      map[id] = index + 1
    })
    return map
  }, [session.questionIds])

  const [activeId, setActiveId] = useState(
    () => sections.find((section) => section.id === session.startSectionId)?.id ?? sections[0]?.id ?? '',
  )
  const [now, setNow] = useState(() => Date.now())
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const total = session.questionIds.length
  const answeredCount = session.questionIds.filter((id) => session.answers[id]).length
  const remaining = total - answeredCount
  const progress = total === 0 ? 0 : Math.round((answeredCount / total) * 100)
  const elapsed = Math.max(0, Math.floor(((session.finishedAt ?? now) - session.startedAt) / 1000))

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === activeId),
  )
  const active = sections[activeIndex] ?? sections[0]

  const goToSection = (id: string) => {
    setActiveId(id)
    window.scrollTo({ top: 0 })
  }

  const requestFinish = () => {
    if (remaining > 0) setConfirming(true)
    else onFinish()
  }

  useEffect(() => {
    if (!confirming) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setConfirming(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [confirming])

  if (!active) return null

  return (
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-30 border-b border-ink-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-5">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-ink-line bg-sheet px-2.5 text-sm text-ink transition-colors hover:border-ink"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">خروج</span>
            <span className="sr-only sm:hidden">الخروج من الاختبار</span>
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm font-semibold">
                {session.lesson
                  ? `درس: ${session.lesson}`
                  : session.source === 'mistakes'
                    ? 'اختبار الأخطاء'
                    : 'الاختبار الكامل'}
              </p>
              <p className="shrink-0 font-mono text-xs text-ink-soft">
                {answeredCount}/{total}
              </p>
            </div>
            <div
              className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
              role="progressbar"
              aria-label="التقدّم في الاختبار"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={answeredCount}
            >
              <div
                className="h-full bg-marker transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <span className="hidden shrink-0 items-center gap-1.5 font-mono text-sm text-ink-soft sm:flex">
            <Clock className="size-4" aria-hidden="true" />
            {formatDuration(elapsed)}
          </span>

          {translationAvailable && (
            <TranslateToggle
              on={showTranslation}
              onToggle={onToggleTranslation}
              label=""
              className="px-2.5"
            />
          )}

          <Button onClick={requestFinish} className="h-9 shrink-0 rounded-xl px-3 sm:px-4">
            إنهاء الاختبار
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:py-12">
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <nav
            aria-label="أقسام الاختبار"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {sections.map((section) => {
              const ids = section.parts.flatMap((part) => part.questions.map((question) => question.id))
              const done = ids.filter((id) => session.answers[id]).length
              const isActive = section.id === active.id

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => goToSection(section.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-start text-sm transition-colors lg:w-full',
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink-line bg-sheet text-ink hover:border-ink',
                  )}
                >
                  <span className="font-mono text-[11px] opacity-70">{section.no}</span>
                  <span className="max-w-[11rem] truncate lg:max-w-none lg:flex-1">
                    {section.titleAr}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[11px]',
                      isActive ? 'text-paper/70' : 'text-ink-soft',
                    )}
                  >
                    {done}/{ids.length}
                  </span>
                </button>
              )
            })}
          </nav>

          <div className="mt-6 hidden rounded-2xl border border-ink-line bg-sheet p-4 lg:block">
            <p className="text-xs font-semibold text-ink">
              {session.instant ? 'وضع الجواب الفوري' : 'الوضع: التصحيح بعد الإنهاء'}
            </p>
            <p className="mt-1.5 text-xs leading-6 text-ink-soft">
              {session.instant
                ? 'بعد اختيار أي إجابة يظهر الجواب الصحيح وطريقة الحل مباشرة، ويُقفل السؤال.'
                : 'أجب عن كل الأسئلة ثم اضغط «إنهاء الاختبار» لترى النتيجة والتصحيح كاملًا.'}
            </p>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
              Section {active.no}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
              {active.titleEn}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-balance sm:text-4xl">
            {active.titleAr}
          </h1>
          {!session.lesson && (
            <p className="mt-3 max-w-2xl text-sm leading-8 text-ink-soft">{active.blurbAr}</p>
          )}

          {active.passage && (
            <div className="mt-8">
              <PassageBlock
                passage={active.passage}
                showTranslation={translationAvailable && showTranslation}
              />
            </div>
          )}

          {active.parts.map((part) => {
            const isMatch = part.questions.every((question) => question.kind === 'match')

            return (
              <section key={part.id} className="mt-10" aria-label={part.titleAr}>
                <div className="mb-5 border-b border-ink-line pb-3">
                  <h2 className="text-base font-bold">{part.titleAr}</h2>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                    {part.titleEn}
                  </p>
                </div>

                {part.id === 'earth-terms-part' ? (
                  <TermBoard
                    questions={part.questions}
                    options={orderedOptions(part.questions[0], session.optionOrder)}
                    numbers={numbers}
                    answers={session.answers}
                    instant={session.instant}
                    onAnswer={onAnswer}
                    onRemove={onRemove}
                  />
                ) : isMatch ? (
                  <MatchBoard
                    questions={part.questions}
                    defs={orderedOptions(part.questions[0], session.optionOrder)}
                    numbers={numbers}
                    answers={session.answers}
                    instant={session.instant}
                    showTranslation={translationAvailable && showTranslation}
                    onAnswer={onAnswer}
                    onRemove={onRemove}
                  />
                ) : (
                  <ol className="space-y-8">
                    {part.questions.map((question) => (
                      <li key={question.id}>
                        <QuestionCard
                          question={question}
                          options={orderedOptions(question, session.optionOrder)}
                          dir={subject.dir}
                          number={numbers[question.id]}
                          selected={session.answers[question.id]}
                          revealed={session.instant && Boolean(session.answers[question.id])}
                          showTranslation={translationAvailable && showTranslation}
                          onAnswer={(optionId) => onAnswer(question.id, optionId)}
                          needsSubmit={session.instant}
                        />
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            )
          })}

          <div className="mt-12 flex items-center justify-between gap-3 border-t border-ink-line pt-6">
            <Button
              variant="outline"
              onClick={() => goToSection(sections[activeIndex - 1].id)}
              disabled={activeIndex === 0}
              className="h-10 rounded-xl bg-sheet px-4"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
              القسم السابق
            </Button>

            {activeIndex < sections.length - 1 ? (
              <Button
                onClick={() => goToSection(sections[activeIndex + 1].id)}
                className="h-10 rounded-xl px-4"
              >
                القسم التالي
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button onClick={requestFinish} className="h-10 rounded-xl px-4">
                إنهاء الاختبار
              </Button>
            )}
          </div>
        </main>
      </div>

      {confirming && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finish-title"
        >
          <div className="w-full max-w-sm rounded-3xl border border-ink-line bg-sheet p-6 shadow-[0_30px_80px_-20px_rgba(111,74,232,0.85)]">
            <h2 id="finish-title" className="text-lg font-bold">
              إنهاء الاختبار؟
            </h2>
            <p className="mt-2 text-sm leading-7 text-ink-soft">
              بقي {remaining} سؤالًا بدون إجابة، وستُحسب خاطئة في النتيجة.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button onClick={onFinish} className="h-10 flex-1 rounded-xl">
                نعم، أنهِ الاختبار
              </Button>
              <Button
                variant="outline"
                onClick={() => setConfirming(false)}
                className="h-10 rounded-xl bg-sheet"
                autoFocus
              >
                متابعة الحل
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
