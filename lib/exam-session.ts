import type { SubjectId } from '@/lib/exam-types'

export type SessionSource = 'full' | 'mistakes'

export type Session = {
  subjectId: SubjectId
  source: SessionSource
  /** وضع الجواب الفوري: يُفتح السؤال نهائيًا بعد أول اختيار */
  instant: boolean
  questionIds: string[]
  /** ترتيب الخيارات العشوائي لهذا الاختبار: معرّف السؤال → ترتيب معرّفات الخيارات */
  optionOrder: Record<string, string[]>
  answers: Record<string, string>
  startedAt: number
  finishedAt: number | null
  startSectionId?: string
  /** عنوان الدرس عند الاختبار على درس واحد من خريطة المفاهيم */
  lesson?: string
}

export type SectionScore = {
  id: string
  no: string
  titleAr: string
  correct: number
  skipped: number
  total: number
}

export type ExamResults = {
  source: SessionSource
  instant: boolean
  total: number
  correct: number
  /** أُجيب عنها إجابة خاطئة */
  wrong: string[]
  /** تُركت بدون إجابة */
  skipped: string[]
  durationSec: number
  sections: SectionScore[]
}
