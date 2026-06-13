import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  GraduationCap,
  Target,
} from 'lucide-react'
import LessonContent from '@/components/LessonContent'
import { findLesson, getSubject, lessonKey, lessonNav } from '@/data/curriculum'
import { isLessonDone, setLessonDone, useCompletedSet } from '@/lib/progress'

export default function LessonPage() {
  const { subjectId, chapterId, lessonId } = useParams()
  const navigate = useNavigate()
  const completed = useCompletedSet()

  const loc = subjectId && chapterId && lessonId ? findLesson(subjectId, chapterId, lessonId) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [subjectId, chapterId, lessonId])

  if (!loc) {
    const subject = subjectId ? getSubject(subjectId) : undefined
    return <Navigate to={subject ? `/textbook/${subject.id}` : '/textbook'} replace />
  }

  const { subject, chapter, lesson, key } = loc
  const done = completed.has(key)
  const nav = lessonNav(subject, chapter.id, lesson.id)

  function goNext() {
    setLessonDone(key, true)
    if (nav.next) {
      navigate(`/textbook/${subject.id}/${nav.next.chapterId}/${nav.next.lessonId}`)
    }
  }

  return (
    <div className="animate-fade-in lg:grid lg:grid-cols-[minmax(0,1fr)_252px] lg:gap-8">
      {/* 본문 */}
      <article className="min-w-0">
        {/* 브레드크럼 */}
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-ink-400">
          <Link to="/textbook" className="hover:text-brand-600">
            교재
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/textbook/${subject.id}`} className="hover:text-brand-600">
            {subject.title}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-ink-500">{chapter.title}</span>
        </nav>

        <header className="mb-6 border-b border-ink-100 pb-5">
          <p className="text-sm font-semibold text-brand-600">{chapter.title}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            {lesson.title}
          </h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-ink-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" /> 약 {lesson.minutes}분
            </span>
            {done && (
              <span className="inline-flex items-center gap-1 font-medium text-brand-600">
                <CheckCircle2 className="h-4 w-4" /> 완료함
              </span>
            )}
          </div>
        </header>

        {/* 학습 목표 */}
        {lesson.objectives.length > 0 && (
          <section className="mb-6 rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <p className="mb-2.5 flex items-center gap-2 text-sm font-bold text-brand-800">
              <Target className="h-4 w-4" /> 학습 목표
            </p>
            <ul className="space-y-1.5">
              {lesson.objectives.map((o, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <span className="font-semibold text-brand-600">{i + 1}.</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 본문 블록 */}
        <LessonContent blocks={lesson.blocks} />

        {/* 정리 */}
        {lesson.summary && lesson.summary.length > 0 && (
          <section className="mt-8 rounded-2xl border border-ink-200 bg-ink-50 p-5">
            <p className="mb-2.5 text-sm font-bold text-ink-800">📌 한 줄 정리</p>
            <ul className="space-y-1.5">
              {lesson.summary.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 핵심 용어 */}
        {lesson.keyTerms && lesson.keyTerms.length > 0 && (
          <section className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">핵심 용어</p>
            <div className="flex flex-wrap gap-2">
              {lesson.keyTerms.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-sm"
                >
                  <span className="font-semibold text-ink-800">{t.term}</span>
                  {t.en && <span className="text-xs text-brand-600">{t.en}</span>}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* 연계 퀴즈 */}
        {lesson.quizCategory && (
          <Link
            to="/quiz"
            className="mt-5 flex items-center gap-3 rounded-2xl border border-ink-200 bg-white px-5 py-4 transition hover:border-brand-300 hover:shadow-sm"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink-900">학습 점검 퀴즈</span>
              <span className="block text-sm text-ink-500">
                ‘{lesson.quizCategory}’ 영역 문제로 이해도를 확인하세요.
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-ink-400" />
          </Link>
        )}

        {/* 완료 토글 */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setLessonDone(key, !done)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              done
                ? 'border border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100'
                : 'bg-brand-600 text-white shadow-sm hover:bg-brand-700'
            }`}
          >
            {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {done ? '완료 취소' : '이 단원 완료로 표시'}
          </button>
        </div>

        {/* 이전 / 다음 */}
        <nav className="mt-7 grid gap-3 border-t border-ink-100 pt-6 sm:grid-cols-2">
          {nav.prev ? (
            <Link
              to={`/textbook/${subject.id}/${nav.prev.chapterId}/${nav.prev.lessonId}`}
              className="group flex items-center gap-3 rounded-2xl border border-ink-200 px-4 py-3 transition hover:border-brand-300 hover:bg-brand-50/40"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-ink-400 transition group-hover:text-brand-600" />
              <span className="min-w-0">
                <span className="block text-xs text-ink-400">이전 단원</span>
                <span className="block truncate text-sm font-semibold text-ink-800">
                  {nav.prev.title}
                </span>
              </span>
            </Link>
          ) : (
            <Link
              to={`/textbook/${subject.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-ink-200 px-4 py-3 transition hover:border-brand-300 hover:bg-brand-50/40"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-ink-400 transition group-hover:text-brand-600" />
              <span className="min-w-0">
                <span className="block text-xs text-ink-400">목차</span>
                <span className="block truncate text-sm font-semibold text-ink-800">
                  {subject.title} 목차
                </span>
              </span>
            </Link>
          )}

          {nav.next ? (
            <button
              type="button"
              onClick={goNext}
              className="group flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50/60 px-4 py-3 text-right transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-brand-600">완료하고 다음 단원</span>
                <span className="block truncate text-sm font-semibold text-ink-900">
                  {nav.next.title}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-brand-500" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setLessonDone(key, true)}
              className="group flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
            >
              <CheckCircle2 className="h-5 w-5" /> 과목 학습 완료
            </button>
          )}
        </nav>
      </article>

      {/* 우측 단원 내비게이션(데스크톱) */}
      <aside className="hidden lg:block">
        <div className="sticky top-6">
          <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-ink-400">
            {subject.title}
          </p>
          <nav className="max-h-[calc(100vh-6rem)] space-y-3 overflow-y-auto pr-1">
            {subject.chapters.map((ch, ci) => (
              <div key={ch.id}>
                <p className="px-2 py-1 text-xs font-semibold text-ink-500">
                  {ci + 1}. {ch.title}
                </p>
                <ul className="space-y-0.5">
                  {ch.lessons.map((l) => {
                    const active = l.id === lesson.id && ch.id === chapter.id
                    const lDone = isLessonDone(lessonKey(subject.id, l.id))
                    return (
                      <li key={l.id}>
                        <Link
                          to={`/textbook/${subject.id}/${ch.id}/${l.id}`}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${
                            active
                              ? 'bg-brand-600 font-semibold text-white'
                              : 'text-ink-600 hover:bg-brand-50 hover:text-brand-800'
                          }`}
                        >
                          {lDone ? (
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-brand-500'}`}
                            />
                          ) : (
                            <Circle
                              className={`h-4 w-4 shrink-0 ${active ? 'text-white/70' : 'text-ink-300'}`}
                            />
                          )}
                          <span className="truncate">{l.title}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  )
}
