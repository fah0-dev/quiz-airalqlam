'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BidiText } from '@/components/bidi-text'
import { Button } from '@/components/ui/button'
import { CONCEPT_MAPS } from '@/lib/concept-maps'
import type { Subject, SubjectId } from '@/lib/exam-types'
import { cn } from '@/lib/utils'

type Props = {
  subject: Subject
  subjects: Subject[]
  onSelectSubject: (id: SubjectId) => void
  onStart: () => void
  onStartLesson: (lesson: string) => void
  onHome: () => void
}

export function ConceptMapView({ subject, subjects, onSelectSubject, onStart, onStartLesson, onHome }: Props) {
  const map = CONCEPT_MAPS[subject.id]

  return (
    <div dir="rtl" className="min-h-dvh bg-paper">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5">
        <nav className="flex flex-wrap items-center gap-2 print:hidden" aria-label="المادة">
          <Button variant="outline" onClick={onHome} className="h-10 rounded-xl bg-sheet px-3">
            <ArrowRight className="size-4" aria-hidden="true" />
            الرئيسية
          </Button>
          {subjects.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSubject(item.id)}
              aria-pressed={item.id === subject.id}
              className={cn(
                'h-10 rounded-xl border px-4 text-sm font-semibold',
                item.id === subject.id
                  ? 'border-marker bg-marker text-ink'
                  : 'border-ink-line bg-sheet text-ink',
              )}
            >
              {item.titleAr}
            </button>
          ))}
        </nav>

        <h1 className="mt-6 text-center text-2xl font-bold">خريطة مفاهيم {subject.titleAr}</h1>

        {/* جذر الخريطة */}
        <div className="mt-5 flex flex-col items-center">
          <span className="rounded-2xl bg-marker px-6 py-3 text-lg font-bold">{map.root}</span>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {map.branches.map((branch, index) => (
              <li key={branch.title}>
                <a
                  href={`#branch-${index}`}
                  className="block rounded-full border border-pen/50 bg-pen-soft px-3 py-1 text-sm text-pen"
                >
                  {branch.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {map.branches.map((branch, index) => (
          <section key={branch.title} id={`branch-${index}`} className="mt-10 scroll-mt-4">
            <h2 className="inline-block break-after-avoid rounded-xl border border-pen bg-pen-soft px-4 py-2 text-lg font-bold text-pen">
              {branch.title}
            </h2>
            {/* خط رأسي يربط الفرع بعناصره */}
            <ul className="me-4 border-s-2 border-pen/40 pt-3">
              {branch.groups.map((group) => (
                <li key={group.title} className="flex break-inside-avoid items-start pb-3">
                  <span className="mt-5 h-0.5 w-5 shrink-0 bg-pen/40" aria-hidden="true" />
                  <div className="grid min-w-0 flex-1 overflow-hidden rounded-2xl border border-ink-line bg-sheet sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <h3 className="flex items-center bg-marker-soft px-4 py-2 font-bold">
                      <span><BidiText text={group.title} /></span>
                    </h3>
                    <ul className="space-y-1 px-4 py-2 text-sm leading-7">
                      {group.points.map((point) => (
                        <li key={point} dir="auto" className="text-start">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
            <Button
              onClick={() => onStartLesson(branch.title)}
              className="me-4 h-11 rounded-xl px-5 text-base print:hidden"
            >
              اختبرني في {branch.title} ({branch.questionIds.length})
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Button>
          </section>
        ))}

        <div className="mt-6 flex justify-center print:hidden">
          <Button onClick={onStart} className="h-12 rounded-xl px-6 text-base font-semibold">
            ذاكرت؟ ابدأ اختبار {subject.titleAr}
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </main>
    </div>
  )
}
