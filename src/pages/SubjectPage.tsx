import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, CheckCircle2, Circle, Clock, PlayCircle } from 'lucide-react'
import SubjectIcon from '@/components/SubjectIcon'
import { firstIncompleteLesson, getSubject, lessonKey, subjectLessonIds } from '@/data/curriculum'
import { useCompletedSet } from '@/lib/progress'

export default function SubjectPage() {
  const { subjectId } = useParams()
  const subject = subjectId ? getSubject(subjectId) : undefined
  const completed = useCompletedSet()

  if (!subject) return <Navigate to="/textbook" replace />

  const ids = subjectLessonIds(subject)
  const done = ids.filter((id) => completed.has(id)).length
  const percent = ids.length === 0 ? 0 : Math.round((done / ids.length) * 100)
  const minutes = subject.chapters.reduce(
    (m, c) => m + c.lessons.reduce((k, l) => k + l.minutes, 0),
    0,
  )
  const target = firstIncompleteLesson(subject, completed)
  const allDone = done === ids.length

  return (
    <div className="animate-fade-in">
      <Link
        to="/textbook"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" /> 교재 과목 목록
      </Link>

      {/* 과목 헤더 */}
      <section className="card overflow-hidden">
        <div className="bg-gradient-to-br from-brand-700 to-brand-500 p-6 text-white sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <SubjectIcon icon={subject.icon} className="h-7 w-7" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-100">
                {subject.titleEn}
              </p>
              <h1 className="text-2xl font-bold sm:text-3xl">{subject.title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-50">
                {subject.description}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-brand-50">
              <BookOpen className="h-4 w-4" /> {ids.length}단원
              <span className="opacity-50">·</span>
              <Clock className="h-4 w-4" /> {minutes}분
            </div>
            <Link
              to={`/textbook/${subject.id}/${target.chapterId}/${target.lessonId}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm transition hover:bg-brand-50"
            >
              <PlayCircle className="h-4 w-4" />
              {allDone ? '다시 보기' : done > 0 ? '이어서 학습' : '학습 시작'}
            </Link>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs text-brand-50">
              <span>진도</span>
              <span className="font-semibold">
                {done}/{ids.length} · {percent}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-white transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* 장·단원 목록 */}
      <div className="mt-6 space-y-5">
        {subject.chapters.map((chapter, ci) => {
          const chapterDone = chapter.lessons.filter((l) =>
            completed.has(lessonKey(subject.id, l.id)),
          ).length
          return (
            <section key={chapter.id} className="card overflow-hidden">
              <div className="border-b border-ink-100 bg-ink-50/50 px-5 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-bold text-ink-900">
                    <span className="text-brand-600">CHAPTER {ci + 1}</span> · {chapter.title}
                  </h2>
                  <span className="shrink-0 text-xs font-medium text-ink-500">
                    {chapterDone}/{chapter.lessons.length}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-500">{chapter.summary}</p>
              </div>
              <ul className="divide-y divide-ink-100">
                {chapter.lessons.map((lesson, li) => {
                  const isDone = completed.has(lessonKey(subject.id, lesson.id))
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={`/textbook/${subject.id}/${chapter.id}/${lesson.id}`}
                        className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-brand-50/50"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-500" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-ink-300" />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-ink-400">
                              {ci + 1}.{li + 1}
                            </span>
                            <span className={`font-medium ${isDone ? 'text-ink-500' : 'text-ink-800'}`}>
                              {lesson.title}
                            </span>
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-400">
                          <Clock className="h-3.5 w-3.5" /> {lesson.minutes}분
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
