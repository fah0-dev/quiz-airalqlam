'use client'

import { ArrowLeft, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/site-header'
import { MatchReviewRow } from '@/components/match-board'
import { QuestionCard } from '@/components/question-card'
import { formatDuration, orderedOptions } from '@/lib/exam-helpers'
import type { ExamResults, Session } from '@/lib/exam-session'
import type { Subject } from '@/lib/exam-types'

type Props = {
  session: Session
  subject: Subject
  results: ExamResults
  showTranslation: boolean
  onToggleTranslation: () => void
  mistakeCount: number
  onRetake: () => void
  onMaps: () => void
  onMistakes: () => void
  onHome: () => void
}

function headlineFor(percent: number): string {
  if (percent >= 90) return 'ممتاز — ورقة شبه كاملة'
  if (percent >= 75) return 'نتيجة جيدة، وبقيت أخطاء قليلة'
  if (percent >= 50) return 'تحتاج مراجعة قبل الامتحان'
  return 'راجع الأسئلة من جديد ثم أعد المحاولة'
}

export function ResultView({
  session,
  subject,
  results,
  showTranslation,
  onToggleTranslation,
  mistakeCount,
  onRetake,
  onMaps,
  onMistakes,
  onHome,
}: Props) {
  const translationAvailable = subject.dir === 'ltr'
  const percent = results.total === 0 ? 0 : Math.round((results.correct / results.total) * 100)
  const wrongCount = results.wrong.length
  const skippedCount = results.skipped.length
  const reviewIds = session.questionIds.filter(
    (id) => results.wrong.includes(id) || results.skipped.includes(id),
  )

  return (
    <div className="min-h-dvh bg-paper">
      <SiteHeader
        subject={subject}
        translationAvailable={translationAvailable}
        showTranslation={showTranslation}
        onToggleTranslation={onToggleTranslation}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
          Result sheet · {session.lesson ?? (results.source === 'mistakes' ? 'Mistake test' : 'Full exam')}
        </p>

        <section className="mt-4 rounded-3xl border border-ink-line bg-sheet p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="min-w-0">
              <div className="relative inline-block">
                <span
                  className="absolute inset-x-[-0.06em] bottom-[0.16em] h-[0.34em] -rotate-1 bg-marker"
                  aria-hidden="true"
                />
                <span
                  dir="ltr"
                  className="relative font-mono text-6xl font-semibold leading-none sm:text-8xl"
                >
                  {percent}%
                </span>
              </div>

              <p className="mt-5 text-lg font-bold sm:text-xl">{headlineFor(percent)}</p>
              <p className="mt-1.5 text-sm leading-7 text-ink-soft">
                <span className="font-mono">{results.correct}</span> إجابة صحيحة من{' '}
                <span className="font-mono">{results.total}</span>
              </p>
            </div>

            <div
              className="-rotate-6 border-[3px] border-penred px-4 py-2 text-center select-none"
              aria-hidden="true"
            >
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-penred">
                corrected
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-penred">تم التصحيح</p>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-4">
            <div className="bg-sheet p-4">
              <dt className="text-xs text-ink-soft">صحيحة</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-pen">
                {results.correct}
              </dd>
            </div>
            <div className="bg-sheet p-4">
              <dt className="text-xs text-ink-soft">خاطئة</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-penred">{wrongCount}</dd>
            </div>
            <div className="bg-sheet p-4">
              <dt className="text-xs text-ink-soft">بدون إجابة</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-ink-soft">
                {skippedCount}
              </dd>
            </div>
            <div className="bg-sheet p-4">
              <dt className="text-xs text-ink-soft">الوقت</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-ink">
                {formatDuration(results.durationSec)}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-base font-bold">النتيجة حسب القسم</h2>
            <ul className="mt-4 space-y-4">
              {results.sections.map((section) => {
                const sectionPercent =
                  section.total === 0 ? 0 : Math.round((section.correct / section.total) * 100)
                const wrongPercent =
                  section.total === 0
                    ? 0
                    : Math.round(((section.total - section.correct - section.skipped) / section.total) * 100)

                return (
                  <li key={section.id}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate">
                        <span className="me-2 font-mono text-[11px] text-ink-soft">
                          {section.no}
                        </span>
                        {section.titleAr}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-ink-soft">
                        {section.correct}/{section.total}
                      </span>
                    </div>
                    <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-ink/10">
                      <div className="bg-marker" style={{ width: `${sectionPercent}%` }} />
                      <div className="bg-penred/60" style={{ width: `${wrongPercent}%` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="review-heading">
          <h2 id="review-heading" className="text-2xl font-bold sm:text-3xl">
            {reviewIds.length > 0 ? 'مراجعة الأخطاء' : 'لا توجد أخطاء'}
          </h2>
          <p className="mt-2 text-sm leading-8 text-ink-soft">
            {reviewIds.length > 0
              ? 'لكل سؤال أدناه: إجابتك، الإجابة الصحيحة، وطريقة الحل. انتقلت هذه الأسئلة تلقائيًا إلى اختبار الأخطاء.'
              : 'أجبت عن جميع الأسئلة إجابة صحيحة. يمكنك إعادة الاختبار في أي وقت أو مراجعة أخطاء سابقة.'}
          </p>

          {reviewIds.length > 0 && (
            <ol className="mt-8 space-y-8">
              {reviewIds.map((id) => {
                const question = subject.questions[id]
                if (!question) return null
                const number = session.questionIds.indexOf(id) + 1
                const selected = session.answers[id]

                return (
                  <li key={id}>
                    {question.kind === 'match' ? (
                      <MatchReviewRow
                        question={question}
                        number={number}
                        chosenDefId={selected}
                        showTranslation={translationAvailable && showTranslation}
                      />
                    ) : (
                      <QuestionCard
                        question={question}
                        options={orderedOptions(question, session.optionOrder)}
                        dir={subject.dir}
                        number={number}
                        selected={selected}
                        revealed
                        showPaperNote
                        showTranslation={translationAvailable && showTranslation}
                        onAnswer={() => {}}
                      />
                    )}
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-ink-line pt-8">
          <Button onClick={onRetake} className="h-11 rounded-xl px-5 text-base">
            <RotateCcw className="size-4" aria-hidden="true" />
            إعادة الاختبار
          </Button>

          {mistakeCount > 0 && (
            <Button
              variant="outline"
              onClick={onMistakes}
              className="h-11 rounded-xl bg-sheet px-5 text-base"
            >
              اختبار الأخطاء
              <span className="font-mono text-sm">({mistakeCount})</span>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Button>
          )}

          {session.lesson && (
            <Button variant="outline" onClick={onMaps} className="h-11 rounded-xl bg-sheet px-5 text-base">
              درس آخر من الخريطة
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={onHome}
            className="h-11 rounded-xl px-4 text-base"
          >
            العودة للرئيسية
          </Button>
        </div>
      </main>
    </div>
  )
}
