'use client'

import { useState } from 'react'
import { ConceptMapView } from '@/components/concept-map-view'
import { ExamView } from '@/components/exam-view'
import { HomeView } from '@/components/home-view'
import { ResultView } from '@/components/result-view'
import { CONCEPT_MAPS } from '@/lib/concept-maps'
import { buildExamSections, buildOptionOrder, isCorrectAnswer } from '@/lib/exam-helpers'
import type { Subject, SubjectId } from '@/lib/exam-types'
import type { ExamResults, Session, SessionSource } from '@/lib/exam-session'
import { DEFAULT_SUBJECT_ID, SUBJECTS, getSubject } from '@/lib/subjects'

type View = 'home' | 'maps' | 'exam' | 'result'

const initialMistakes = () =>
  SUBJECTS.reduce(
    (bank, subject) => ({ ...bank, [subject.id]: subject.starterMistakes }),
    {} as Record<SubjectId, string[]>,
  )

export function ExamApp() {
  const [view, setView] = useState<View>('home')
  const [subjectId, setSubjectId] = useState<SubjectId>(DEFAULT_SUBJECT_ID)
  const [instant, setInstant] = useState(true)
  const [showTranslation, setShowTranslation] = useState(false)
  const [session, setSession] = useState<Session | null>(null)
  const [results, setResults] = useState<ExamResults | null>(null)
  /** أخطاء كل مادة مرتّبة حسب ترتيب الاختبار */
  const [mistakesBySubject, setMistakesBySubject] = useState(initialMistakes)

  const subject = getSubject(subjectId)
  const mistakeIds = mistakesBySubject[subjectId] ?? []

  const sortBySubjectOrder = (subjectData: Subject, ids: Set<string>) =>
    subjectData.allIds.filter((id) => ids.has(id))

  const startExam = (
    source: SessionSource,
    startSectionId?: string,
    subjectOverride?: Subject,
    lesson?: string,
  ) => {
    const target = subjectOverride ?? subject
    const lessonIds = CONCEPT_MAPS[target.id].branches.find(
      (branch) => branch.title === lesson,
    )?.questionIds
    const ids = lessonIds
      ? target.allIds.filter((id) => lessonIds.includes(id))
      : source === 'full'
        ? target.allIds
        : target.allIds.filter((id) => (mistakesBySubject[target.id] ?? []).includes(id))
    if (ids.length === 0) return

    setSubjectId(target.id)
    setSession({
      subjectId: target.id,
      source,
      instant,
      questionIds: ids,
      optionOrder: buildOptionOrder(ids, target.questions),
      answers: {},
      startedAt: Date.now(),
      finishedAt: null,
      startSectionId,
      lesson,
    })
    setResults(null)
    setView('exam')
    window.scrollTo({ top: 0 })
  }

  const recordInstantOutcome = (
    target: Subject,
    questionId: string,
    correct: boolean,
    source: SessionSource,
  ) => {
    setMistakesBySubject((current) => {
      const bank = new Set(current[target.id] ?? [])
      if (!correct) bank.add(questionId)
      else if (source === 'mistakes') bank.delete(questionId)
      return { ...current, [target.id]: sortBySubjectOrder(target, bank) }
    })
  }

  const answerQuestion = (questionId: string, optionId: string) => {
    if (!session) return

    const target = getSubject(session.subjectId)
    const question = target.questions[questionId]
    if (!question) return
    if (session.instant && session.answers[questionId]) return

    if (session.instant && question.kind === 'match') {
      const occupant = Object.keys(session.answers).find(
        (key) => key !== questionId && session.answers[key] === optionId,
      )
      if (occupant) return
    }

    setSession((current) => {
      if (!current) return current
      if (current.instant && current.answers[questionId]) return current

      const answers = { ...current.answers }
      if (question.kind === 'match') {
        for (const key of Object.keys(answers)) {
          if (key !== questionId && answers[key] === optionId) delete answers[key]
        }
      }
      answers[questionId] = optionId

      return { ...current, answers }
    })

    if (session.instant) {
      recordInstantOutcome(target, questionId, isCorrectAnswer(question, optionId), session.source)
    }
  }

  const removeAnswer = (questionId: string) => {
    setSession((current) => {
      if (!current || current.instant) return current
      const answers = { ...current.answers }
      delete answers[questionId]
      return { ...current, answers }
    })
  }

  const finishExam = () => {
    if (!session) return

    const target = getSubject(session.subjectId)
    const finishedAt = Date.now()
    const answers = session.answers
    const wrong: string[] = []
    const skipped: string[] = []
    let correct = 0

    for (const id of session.questionIds) {
      const chosen = answers[id]
      const question = target.questions[id]
      if (!question) continue
      if (!chosen) {
        skipped.push(id)
      } else if (isCorrectAnswer(question, chosen)) {
        correct += 1
      } else {
        wrong.push(id)
      }
    }

    setMistakesBySubject((current) => {
      const bank = new Set(current[target.id] ?? [])
      for (const id of wrong) bank.add(id)
      if (session.source === 'mistakes') {
        for (const id of session.questionIds) {
          const question = target.questions[id]
          if (question && isCorrectAnswer(question, answers[id])) bank.delete(id)
        }
      }
      return { ...current, [target.id]: sortBySubjectOrder(target, bank) }
    })

    const sections = buildExamSections(
      session.questionIds,
      target.sections,
      target.questions,
    ).map((section) => {
      const ids = section.parts.flatMap((part) =>
        part.questions.map((question) => question.id),
      )
      return {
        id: section.id,
        no: section.no,
        titleAr: section.titleAr,
        correct: ids.filter((id) => isCorrectAnswer(target.questions[id], answers[id])).length,
        skipped: ids.filter((id) => !answers[id]).length,
        total: ids.length,
      }
    })

    setSession({ ...session, finishedAt })
    setResults({
      source: session.source,
      instant: session.instant,
      total: session.questionIds.length,
      correct,
      wrong,
      skipped,
      durationSec: Math.max(0, Math.round((finishedAt - session.startedAt) / 1000)),
      sections,
    })
    setView('result')
    window.scrollTo({ top: 0 })
  }

  const exitExam = () => {
    const backToMaps = Boolean(session?.lesson)
    setSession(null)
    setResults(null)
    setView(backToMaps ? 'maps' : 'home')
    window.scrollTo({ top: 0 })
  }

  const goHome = () => {
    setView('home')
    window.scrollTo({ top: 0 })
  }

  if (view === 'exam' && session) {
    return (
      <ExamView
        session={session}
        subject={getSubject(session.subjectId)}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((value) => !value)}
        onAnswer={answerQuestion}
        onRemove={removeAnswer}
        onFinish={finishExam}
        onExit={exitExam}
      />
    )
  }

  if (view === 'result' && session && results) {
    return (
      <ResultView
        session={session}
        subject={getSubject(session.subjectId)}
        results={results}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((value) => !value)}
        mistakeCount={mistakeIds.length}
        onRetake={() =>
          startExam(results.source, undefined, getSubject(session.subjectId), session.lesson)
        }
        onMaps={() => {
          setView('maps')
          window.scrollTo({ top: 0 })
        }}
        onMistakes={() => startExam('mistakes', undefined, getSubject(session.subjectId))}
        onHome={goHome}
      />
    )
  }

  if (view === 'maps') {
    return (
      <ConceptMapView
        subject={subject}
        subjects={SUBJECTS}
        onSelectSubject={setSubjectId}
        onStart={() => startExam('full')}
        onStartLesson={(lesson) => startExam('full', undefined, subject, lesson)}
        onHome={goHome}
      />
    )
  }

  return (
    <HomeView
      subject={subject}
      subjects={SUBJECTS}
      mistakesBySubject={mistakesBySubject}
      onSelectSubject={setSubjectId}
      instant={instant}
      onInstantChange={setInstant}
      showTranslation={showTranslation}
      onToggleTranslation={() => setShowTranslation((value) => !value)}
      mistakeCount={mistakeIds.length}
      onStart={startExam}
      onOpenMaps={() => {
        setView('maps')
        window.scrollTo({ top: 0 })
      }}
    />
  )
}
