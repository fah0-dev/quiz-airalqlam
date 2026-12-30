'use client'

import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/site-header'
import { TranslateToggle } from '@/components/translate-toggle'
import { countSectionQuestions } from '@/lib/exam-helpers'
import type { SessionSource } from '@/lib/exam-session'
import type { Subject, SubjectId } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

type Props = {
  subject: Subject
  subjects: Subject[]
  mistakesBySubject: Record<SubjectId, string[]>
  onSelectSubject: (id: SubjectId) => void
  instant: boolean
  onInstantChange: (value: boolean) => void
  showTranslation: boolean
  onToggleTranslation: () => void
  mistakeCount: number
  onStart: (source: SessionSource, startSectionId?: string) => void
  onOpenMaps: () => void
}

const METHODS: { value: boolean; title: string; description: string }[] = [
  { value: true, title: 'فوري', description: 'الجواب الصحيح وطريقة الحل يظهران بعد كل سؤال.' },
  {
    value: false,
    title: 'بعد الإنهاء',
    description: 'تُصحَّح الأسئلة كلها مرة واحدة عند إنهاء الاختبار.',
  },
]

export function HomeView({
  subject,
  subjects,
  mistakesBySubject,
  onSelectSubject,
  instant,
  onInstantChange,
  showTranslation,
  onToggleTranslation,
  mistakeCount,
  onStart,
  onOpenMaps,
}: Props) {
  const translationAvailable = subject.dir === 'ltr'

  return (
    <div className="min-h-dvh bg-paper">
      <SiteHeader
        subject={subject}
        translationAvailable={translationAvailable}
        showTranslation={showTranslation}
        onToggleTranslation={onToggleTranslation}
      />

      <main>
        <section className="relative border-b border-ink-line">
          <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-5 sm:pb-28 sm:pt-14">
            <div
              role="group"
              aria-label="اختر المادة"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-xs text-ink-soft">المادة</span>
              {subjects.map((item) => {
                const active = item.id === subject.id
                const itemMistakes = mistakesBySubject[item.id]?.length ?? 0

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSubject(item.id)}
                    aria-pressed={active}
                    className={cn(
                      'flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors',
                      active
                        ? 'border-marker bg-marker text-ink'
                        : 'border-ink-line bg-sheet text-ink hover:border-ink',
                    )}
                  >
                    <span
                      className={cn(
                        'font-mono text-[11px]',
                        active ? 'text-ink/70' : 'text-ink-soft',
                      )}
                    >
                      {item.no}
                    </span>
                    <span className="font-semibold">{item.titleAr}</span>
                    <span
                      className={cn(
                        'font-mono text-[11px]',
                        active ? 'text-ink/70' : 'text-ink-soft',
                      )}
                    >
                      {`${item.allIds.length}`}
                    </span>
                    {itemMistakes > 0 && (
                      <span
                        className={cn(
                          'rounded-md px-1.5 py-0.5 font-mono text-[10px]',
                          active ? 'bg-ink text-paper' : 'bg-penred-soft text-penred',
                        )}
                      >
                        {`${itemMistakes} خطأ`}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-pen">
              {subject.kicker}
            </p>

            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.25] text-balance sm:text-6xl sm:leading-[1.15]">
              {subject.hero.before}{' '}
              <span className="relative inline-block">
                <span
                  className="absolute inset-x-[-0.08em] bottom-[0.08em] h-[0.36em] -rotate-1 bg-marker"
                  aria-hidden="true"
                />
                <span className="relative">{subject.hero.highlight}</span>
              </span>{' '}
              {subject.hero.after}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-ink-soft sm:text-lg">
              {subject.hero.blurb}
            </p>
          </div>
        </section>

        <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-5">
          <div className="grid overflow-hidden rounded-3xl border border-ink-line bg-sheet shadow-[0_30px_80px_-40px_rgba(111,74,232,0.85)] lg:grid-cols-[1.6fr_1fr]">
            <div className="border-b border-ink-line p-5 sm:p-6 lg:border-b-0 lg:border-e">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Answer reveal
              </p>
              <h2 className="mt-1.5 text-base font-bold">طريقة ظهور الجواب</h2>

              <div
                role="radiogroup"
                aria-label="طريقة ظهور الجواب"
                className="mt-4 grid gap-2 sm:grid-cols-2"
              >
                {METHODS.map((method) => {
                  const active = instant === method.value
                  return (
                    <button
                      key={method.title}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onInstantChange(method.value)}
                      className={cn(
                        'rounded-2xl border p-4 text-start transition-colors',
                        active
                          ? 'border-ink bg-marker-soft'
                          : 'border-ink-line bg-sheet hover:border-ink',
                      )}
                    >
                      <span className="flex items-center gap-2 text-sm font-bold">
                        <span
                          className={cn(
                            'flex size-4 items-center justify-center rounded-full border',
                            active ? 'border-ink' : 'border-ink/40',
                          )}
                          aria-hidden="true"
                        >
                          {active && <span className="size-2 rounded-full bg-ink" />}
                        </span>
                        {method.title}
                      </span>
                      <span className="mt-2 block text-xs leading-6 text-ink-soft">
                        {method.description}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
              {translationAvailable ? (
                <>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                      Translation
                    </p>
                    <h2 className="mt-1.5 text-base font-bold">الترجمة</h2>
                    <p className="mt-2 text-xs leading-6 text-ink-soft">
                      شغّل الترجمة لترى معنى كل سؤال وخياراته بالعربية أثناء الحل، ويمكنك
                      تغييرها في أي وقت.
                    </p>
                  </div>

                  <TranslateToggle
                    on={showTranslation}
                    onToggle={onToggleTranslation}
                    label="عرض الترجمة"
                    className="self-start"
                  />
                </>
              ) : (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                    Language
                  </p>
                  <h2 className="mt-1.5 text-base font-bold">لغة الأسئلة</h2>
                  <p className="mt-2 text-xs leading-6 text-ink-soft">
                    أسئلة هذه المادة بالعربية أصلًا، فلا تحتاج إلى ترجمة. يمكنك إعادة الاختبار
                    كما تشاء، وترتيب الخيارات يتغيّر في كل محاولة.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={onOpenMaps}
              className="h-12 rounded-xl border-pen bg-pen-soft px-5 text-base font-semibold"
            >
              ذاكر أولًا: خرائط المفاهيم
            </Button>

            <Button
              onClick={() => onStart('full')}
              className="h-12 rounded-xl px-6 text-base font-semibold"
            >
              ابدأ الاختبار الكامل
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outline"
              onClick={() => onStart('mistakes')}
              disabled={mistakeCount === 0}
              className="h-12 rounded-xl bg-sheet px-5 text-base"
            >
              اختبار الأخطاء
              <span className="font-mono text-sm">({mistakeCount})</span>
            </Button>

            <span
              dir="ltr"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft"
            >
              {`${subject.allIds.length} questions · ${subject.sections.length} sections`}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft">
            {mistakeCount > 0 ? (
              <>
                <span className="font-semibold text-ink">اختبار الأخطاء</span> يجمع كل إجابة
                تخطئ فيها في هذه المادة، ويخرج منه السؤال عندما تجيب عنه إجابة صحيحة. ترتيب
                الخيارات يتغيّر عشوائيًا في كل محاولة.
              </>
            ) : (
              <>
                لا توجد أخطاء مسجّلة في هذه المادة الآن. ابدأ الاختبار الكامل؛ وكل سؤال تخطئ فيه
                يُضاف تلقائيًا إلى اختبار الأخطاء.
              </>
            )}
          </p>
        </div>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-3xl">
              أقسام اختبار {subject.titleAr}
            </h2>
            <p
              dir="ltr"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft"
            >
              {`${String(subject.sections.length).padStart(2, '0')} sections · ${subject.allIds.length} questions`}
            </p>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subject.sections.map((section) => (
              <li
                key={section.id}
                className="overflow-hidden rounded-2xl border border-ink-line bg-sheet"
              >
                <button
                  type="button"
                  onClick={() => onStart('full', section.id)}
                  className="group flex h-full w-full flex-col p-5 text-start transition-colors hover:bg-marker-soft"
                >
                  <span className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-soft">
                    <span dir="ltr">{section.no}</span>
                    <span dir="ltr">{`${countSectionQuestions(section)} questions`}</span>
                  </span>
                  <span className="mt-3 text-lg font-bold leading-8">{section.titleAr}</span>
                  <span className="mt-2 text-sm leading-7 text-ink-soft">{section.blurbAr}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-ink">
                    ابدأ من هنا
                    <ArrowLeft
                      className="size-4 transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-ink-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-8 text-sm leading-7 text-ink-soft sm:px-5">
          <p>اختبار تدريبي على أوراق العمل — والنتيجة تظهر أثناء الحل أو بعده.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Practice only · not an official exam
          </p>
        </div>
      </footer>
    </div>
  )
}
