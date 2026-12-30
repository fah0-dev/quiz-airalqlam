export type Option = { id: string; en: string; ar: string }
export type QKind = 'mcq' | 'tf' | 'fill' | 'match' | 'write'

export type Question = {
  id: string
  kind: QKind
  /** نص السؤال الأساسي (إنجليزي في مادة الإنجليزي، عربي في مادة علم الأرض) */
  promptEn: string
  /** الترجمة العربية — تُترك فارغة في المواد العربية */
  promptAr: string
  options: Option[]
  answer: string
  /** للأسئلة الكتابية: الصيغ المقبولة لكل عنصر مطلوب (بأي ترتيب) */
  accept?: string[][]
  why: string
  /** تنبيه أصفر يظهر بعد الحل: خطأ في ورقة العمل مع سبب اعتماد الإجابة */
  paperNote?: string
  /** الإجابة المكتوبة بخط اليد في الورقة الأصلية كانت خاطئة */
  paperMistake?: boolean
}

export type Part = {
  id: string
  titleEn: string
  titleAr: string
  questionIds: string[]
}

export type Passage = { lines: string[]; ar: string[] }

export type Section = {
  id: string
  no: string
  titleEn: string
  titleAr: string
  blurbAr: string
  passage?: Passage
  parts: Part[]
}

export type ExamPart = Part & { questions: Question[] }
export type ExamSection = Omit<Section, 'parts'> & { parts: ExamPart[]; total: number }

export type SubjectId = 'english' | 'earth'

export type Subject = {
  id: SubjectId
  /** ترتيب المادة بين المواد */
  no: string
  titleAr: string
  titleEn: string
  /** سطر تعريفي صغير بالإنجليزية أعلى العنوان */
  kicker: string
  /** اتجاه نص الأسئلة: ltr للإنجليزي، rtl للعربي */
  dir: 'ltr' | 'rtl'
  hero: { before: string; highlight: string; after: string; blurb: string }
  questions: Record<string, Question>
  sections: Section[]
  allIds: string[]
  /** أسئلة تبدأ بها قائمة الأخطاء (إن وجدت) */
  starterMistakes: string[]
}
