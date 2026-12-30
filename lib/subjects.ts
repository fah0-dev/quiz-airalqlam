import { EARTH_SUBJECT } from '@/lib/earth-data'
import { ENGLISH_SUBJECT } from '@/lib/exam-data'
import type { Subject, SubjectId } from '@/lib/exam-types'

export const SUBJECTS: Subject[] = [ENGLISH_SUBJECT, EARTH_SUBJECT]

export const DEFAULT_SUBJECT_ID: SubjectId = 'english'

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS.find((subject) => subject.id === id) ?? ENGLISH_SUBJECT
}
