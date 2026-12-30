import type {
  ExamPart,
  ExamSection,
  Option,
  Question,
  Section,
} from '@/lib/exam-types'

export function countSectionQuestions(section: Section): number {
  return section.parts.reduce((sum, part) => sum + part.questionIds.length, 0)
}

/** يبني أقسام الاختبار بعد تصفية الأسئلة المطلوبة فقط (للاختبار الكامل أو اختبار الأخطاء) */
export function buildExamSections(
  ids: string[],
  sections: Section[],
  questions: Record<string, Question>,
): ExamSection[] {
  const wanted = new Set(ids)
  const result: ExamSection[] = []

  for (const section of sections) {
    const parts: ExamPart[] = []

    for (const part of section.parts) {
      const partQuestions = part.questionIds
        .filter((id) => wanted.has(id))
        .map((id) => questions[id])
        .filter((question): question is Question => Boolean(question))
      if (partQuestions.length > 0) parts.push({ ...part, questions: partQuestions })
    }

    if (parts.length > 0) {
      result.push({
        ...section,
        parts,
        total: parts.reduce((sum, part) => sum + part.questions.length, 0),
      })
    }
  }

  return result
}

function shuffle<T>(list: T[]): T[] {
  const copy = [...list]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[swapWith]] = [copy[swapWith], copy[index]]
  }
  return copy
}

/**
 * ترتيب عشوائي للخيارات لكل اختبار: يتغيّر ترتيب خيارات الاختيار من متعدد لكل سؤال،
 * ويُشترك بنك الكلمات ومجموعة التوصيل في ترتيب واحد بين أسئلتها، وتبقى صح/خطأ كما هي.
 */
export function buildOptionOrder(
  ids: string[],
  questions: Record<string, Question>,
): Record<string, string[]> {
  const order: Record<string, string[]> = {}
  const shared = new Map<string, string[]>()

  for (const id of ids) {
    const question = questions[id]
    if (!question) continue

    if (question.kind === 'tf') {
      order[id] = question.options.map((option) => option.id)
      continue
    }

    if (question.kind === 'mcq') {
      order[id] = shuffle(question.options.map((option) => option.id))
      continue
    }

    const groupKey = question.options.map((option) => option.id).join('|')
    let groupOrder = shared.get(groupKey)
    if (!groupOrder) {
      groupOrder = shuffle(question.options.map((option) => option.id))
      shared.set(groupKey, groupOrder)
    }
    order[id] = groupOrder
  }

  return order
}

export function orderedOptions(
  question: Question,
  order?: Record<string, string[]>,
): Option[] {
  const ids = order?.[question.id]
  if (!ids) return question.options

  const byId = new Map(question.options.map((option) => [option.id, option]))
  const list = ids
    .map((optionId) => byId.get(optionId))
    .filter((option): option is Option => Boolean(option))

  return list.length === question.options.length ? list : question.options
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.max(0, totalSeconds % 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** يوحّد الكتابة العربية: بلا تشكيل، ولا همزات، ولا «ال» أو كلمة «موجات/براكين» */
function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[.()\-–]/g, ' ')
    .split(/\s+/)
    .filter((word) => word && !/^(و?(ال)?(موجات|موجه|امواج|براكين|بركان)|و)$/.test(word))
    .map((word) => word.replace(/^و(?=ال)/, '').replace(/^ال/, ''))
    .join(' ')
}

/** هل الإجابة صحيحة؟ الكتابي: كل سطر يطابق عنصرًا مختلفًا من المطلوب */
export function isCorrectAnswer(question: Question, chosen: string | undefined): boolean {
  if (!chosen) return false
  if (question.kind !== 'write' || !question.accept) return chosen === question.answer

  const typed = chosen.split('\n').map(normalizeAnswer).filter(Boolean)
  const matched = new Set(
    typed.map((value) =>
      question.accept!.findIndex((forms) => forms.map(normalizeAnswer).includes(value)),
    ),
  )
  matched.delete(-1)
  return typed.length === question.accept.length && matched.size === question.accept.length
}
