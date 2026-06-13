import type { Chapter, Lesson, Subject, SubjectArea } from '@/types'
import { MORPHOLOGY } from './01-morphology'
import { HISTOLOGY } from './02-histology'
import { CARIOLOGY } from './03-cariology'
import { PERIODONTOLOGY } from './04-periodontology'
import { ENDODONTICS } from './05-endodontics'
import { PROSTHODONTICS } from './06-prosthodontics'
import { SURGERY } from './07-surgery'
import { ORTHODONTICS } from './08-orthodontics'
import { PREVENTIVE } from './09-preventive'
import { RADIOLOGY } from './10-radiology'
import { PHARMACOLOGY } from './11-pharmacology'
import { ORAL_MEDICINE } from './12-oral-medicine'
import { SPECIAL_CARE } from './13-special-care'

// ───────────────────────────────────────────────────────────────────────────
// 교재(커리큘럼) 통합 — 과목 목록과 조회·진도 헬퍼
// ───────────────────────────────────────────────────────────────────────────

export const SUBJECTS: Subject[] = [
  // 기초
  MORPHOLOGY,
  HISTOLOGY,
  PHARMACOLOGY,
  // 임상
  CARIOLOGY,
  PERIODONTOLOGY,
  ENDODONTICS,
  PROSTHODONTICS,
  SURGERY,
  ORTHODONTICS,
  RADIOLOGY,
  ORAL_MEDICINE,
  // 예방·공중
  PREVENTIVE,
  SPECIAL_CARE,
]

export const AREA_ORDER: SubjectArea[] = ['basic', 'clinical', 'public']

export const AREA_LABELS: Record<SubjectArea, { ko: string; en: string; desc: string }> = {
  basic: { ko: '기초 치의학', en: 'Basic Sciences', desc: '해부·조직·발생 — 임상의 토대' },
  clinical: { ko: '임상 치의학', en: 'Clinical Dentistry', desc: '보존·치주·근관·보철·외과·교정' },
  public: { ko: '예방·공중구강보건', en: 'Preventive & Public Health', desc: '예방과 인구집단 구강건강' },
}

const SUBJECT_MAP: Record<string, Subject> = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]))

export function getSubject(id: string): Subject | undefined {
  return SUBJECT_MAP[id]
}

export function subjectsByArea(area: SubjectArea): Subject[] {
  return SUBJECTS.filter((s) => s.area === area)
}

/** 한 과목의 모든 단원 ID(진도 계산용) */
export function subjectLessonIds(subject: Subject): string[] {
  return subject.chapters.flatMap((c) => c.lessons.map((l) => lessonKey(subject.id, l.id)))
}

/** 전체 단원 ID */
export function allLessonIds(): string[] {
  return SUBJECTS.flatMap(subjectLessonIds)
}

export const TOTAL_LESSONS = allLessonIds().length
export const TOTAL_CHAPTERS = SUBJECTS.reduce((n, s) => n + s.chapters.length, 0)
export const TOTAL_MINUTES = SUBJECTS.reduce(
  (n, s) => n + s.chapters.reduce((m, c) => m + c.lessons.reduce((k, l) => k + l.minutes, 0), 0),
  0,
)

/** 진도 저장에 쓰는 전역 단원 키(과목ID:단원ID) */
export function lessonKey(subjectId: string, lessonId: string): string {
  return `${subjectId}:${lessonId}`
}

export interface LessonLocation {
  subject: Subject
  chapter: Chapter
  lesson: Lesson
  /** 진도 키 */
  key: string
}

export function findLesson(
  subjectId: string,
  chapterId: string,
  lessonId: string,
): LessonLocation | undefined {
  const subject = getSubject(subjectId)
  if (!subject) return undefined
  const chapter = subject.chapters.find((c) => c.id === chapterId)
  if (!chapter) return undefined
  const lesson = chapter.lessons.find((l) => l.id === lessonId)
  if (!lesson) return undefined
  return { subject, chapter, lesson, key: lessonKey(subject.id, lesson.id) }
}

/** 과목 내 단원의 선형 순서 — 이전/다음 내비게이션용 */
export interface FlatLesson {
  chapter: Chapter
  lesson: Lesson
  index: number
}

export function flattenSubject(subject: Subject): FlatLesson[] {
  const out: FlatLesson[] = []
  for (const chapter of subject.chapters) {
    for (const lesson of chapter.lessons) {
      out.push({ chapter, lesson, index: out.length })
    }
  }
  return out
}

export interface LessonNav {
  prev?: { chapterId: string; lessonId: string; title: string }
  next?: { chapterId: string; lessonId: string; title: string }
}

export function lessonNav(subject: Subject, chapterId: string, lessonId: string): LessonNav {
  const flat = flattenSubject(subject)
  const i = flat.findIndex((f) => f.chapter.id === chapterId && f.lesson.id === lessonId)
  if (i === -1) return {}
  const prevF = flat[i - 1]
  const nextF = flat[i + 1]
  return {
    prev: prevF
      ? { chapterId: prevF.chapter.id, lessonId: prevF.lesson.id, title: prevF.lesson.title }
      : undefined,
    next: nextF
      ? { chapterId: nextF.chapter.id, lessonId: nextF.lesson.id, title: nextF.lesson.title }
      : undefined,
  }
}

/** 과목에서 아직 완료하지 않은 첫 단원(이어보기) */
export function firstIncompleteLesson(
  subject: Subject,
  completed: Set<string>,
): { chapterId: string; lessonId: string } {
  for (const chapter of subject.chapters) {
    for (const lesson of chapter.lessons) {
      if (!completed.has(lessonKey(subject.id, lesson.id))) {
        return { chapterId: chapter.id, lessonId: lesson.id }
      }
    }
  }
  // 모두 완료 시 첫 단원으로
  const first = subject.chapters[0].lessons[0]
  return { chapterId: subject.chapters[0].id, lessonId: first.id }
}
