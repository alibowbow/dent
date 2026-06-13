import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  GraduationCap,
  List,
  Target,
  X,
} from 'lucide-react'
import LessonContent from '@/components/LessonContent'
import {
  findLesson,
  flattenSubject,
  getSubject,
  lessonKey,
  lessonNav,
  subjectLessonIds,
} from '@/data/curriculum'
import type { Subject } from '@/types'
import { setLessonDone, useCompletedSet } from '@/lib/progress'

// ───────────────────────────────────────────────────────────────────────────
// 과목 내 단원 목록 — 데스크톱 우측 레일과 모바일 시트가 공유한다.
// ───────────────────────────────────────────────────────────────────────────
function LessonList({
  subject,
  chapterId,
  lessonId,
  completed,
  onNavigate,
}: {
  subject: Subject
  chapterId: string
  lessonId: string
  completed: Set<string>
  onNavigate?: () => void
}) {
  return (
    <nav className="space-y-4">
      {subject.chapters.map((ch, ci) => (
        <div key={ch.id}>
          <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wide text-ink-400">
            {ci + 1}. {ch.title}
          </p>
          <ul className="space-y-0.5">
            {ch.lessons.map((l, li) => {
              const active = l.id === lessonId && ch.id === chapterId
              const lDone = completed.has(lessonKey(subject.id, l.id))
              return (
                <li key={l.id}>
                  <Link
                    to={`/textbook/${subject.id}/${ch.id}/${l.id}`}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-start gap-2 rounded-lg px-2 py-2 text-sm transition ${
                      active
                        ? 'bg-brand-600 font-semibold text-white'
                        : 'text-ink-600 hover:bg-brand-50 hover:text-brand-800'
                    }`}
                  >
                    {lDone ? (
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-brand-500'}`}
                      />
                    ) : (
                      <Circle
                        className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-white/70' : 'text-ink-300'}`}
                      />
                    )}
                    <span className="flex min-w-0 items-baseline gap-1.5">
                      <span className={`shrink-0 text-[11px] ${active ? 'text-white/70' : 'text-ink-400'}`}>
                        {ci + 1}.{li + 1}
                      </span>
                      <span className="leading-snug">{l.title}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function ProgressMeter({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-semibold uppercase tracking-wide text-ink-400">학습 진도</span>
        <span className="font-bold text-brand-700">
          {done}/{total} · {pct}%
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function LessonPage() {
  const { subjectId, chapterId, lessonId } = useParams()
  const navigate = useNavigate()
  const completed = useCompletedSet()
  const [progress, setProgress] = useState(0)
  const [sheetOpen, setSheetOpen] = useState(false)

  const loc = subjectId && chapterId && lessonId ? findLesson(subjectId, chapterId, lessonId) : undefined
  const nav = loc ? lessonNav(loc.subject, loc.chapter.id, loc.lesson.id) : {}
  const prevUrl =
    loc && nav.prev
      ? `/textbook/${loc.subject.id}/${nav.prev.chapterId}/${nav.prev.lessonId}`
      : null
  const nextUrl =
    loc && nav.next
      ? `/textbook/${loc.subject.id}/${nav.next.chapterId}/${nav.next.lessonId}`
      : null

  // 단원 전환 시 상단으로 스크롤 + 시트 닫기
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setSheetOpen(false)
  }, [subjectId, chapterId, lessonId])

  // 읽기 진행률(페이지 스크롤)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [subjectId, chapterId, lessonId])

  // 키보드 ← → 로 단원 이동
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight' && nextUrl) navigate(nextUrl)
      else if (e.key === 'ArrowLeft' && prevUrl) navigate(prevUrl)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nextUrl, prevUrl, navigate])

  // 시트 열릴 때 배경 스크롤 잠금
  useEffect(() => {
    if (!sheetOpen) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [sheetOpen])

  if (!loc) {
    const subject = subjectId ? getSubject(subjectId) : undefined
    return <Navigate to={subject ? `/textbook/${subject.id}` : '/textbook'} replace />
  }

  const { subject, chapter, lesson, key } = loc
  const done = completed.has(key)

  const flat = flattenSubject(subject)
  const posIndex = flat.findIndex((f) => f.chapter.id === chapter.id && f.lesson.id === lesson.id)
  const total = flat.length
  const ids = subjectLessonIds(subject)
  const doneCount = ids.filter((id) => completed.has(id)).length

  const iconBtn =
    'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 transition hover:border-brand-300 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink-200 disabled:hover:text-ink-600'

  return (
    <div className="animate-fade-in">
      {/* ── 상단 고정 내비게이션 바 (모든 화면) ── */}
      <div className="sticky top-14 z-20 -mx-4 mb-6 border-b border-ink-200 bg-ink-50/90 backdrop-blur sm:-mx-6 lg:top-0 lg:-mx-10">
        {/* 읽기 진행 라인 */}
        <div className="h-[3px] w-full bg-ink-200/70">
          <div
            className="h-full bg-brand-500 transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-10">
          <Link
            to={`/textbook/${subject.id}`}
            className="flex min-w-0 items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-brand-700"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{subject.title}</span>
            <span className="shrink-0 rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-semibold text-ink-500">
              {posIndex + 1}/{total}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLessonDone(key, !done)}
              aria-pressed={done}
              title={done ? '완료 취소' : '완료로 표시'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold transition ${
                done
                  ? 'bg-brand-600 text-white hover:bg-brand-700'
                  : 'border border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700'
              }`}
            >
              <Check className="h-4 w-4" />
              <span className="hidden sm:inline">{done ? '완료됨' : '완료'}</span>
            </button>
            <button
              type="button"
              onClick={() => prevUrl && navigate(prevUrl)}
              disabled={!prevUrl}
              title="이전 단원 (←)"
              aria-label="이전 단원"
              className={iconBtn}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => nextUrl && navigate(nextUrl)}
              disabled={!nextUrl}
              title="다음 단원 (→)"
              aria-label="다음 단원"
              className={iconBtn}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              title="단원 목차"
              aria-label="단원 목차 열기"
              className={`${iconBtn} lg:hidden`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
        {/* ── 본문 ── */}
        <article className="mx-auto w-full min-w-0 max-w-3xl">
          <nav className="mb-3 flex flex-wrap items-center gap-1 text-xs text-ink-400">
            <Link to="/textbook" className="hover:text-brand-600">
              교재
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to={`/textbook/${subject.id}`} className="hover:text-brand-600">
              {subject.title}
            </Link>
          </nav>

          <header className="mb-7 border-b border-ink-100 pb-5">
            <p className="text-sm font-semibold text-brand-600">
              CHAPTER · {chapter.title}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-900 sm:text-[1.75rem]">
              {lesson.title}
            </h1>
            <div className="mt-2.5 flex items-center gap-3 text-sm text-ink-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4" /> 약 {lesson.minutes}분
              </span>
              <span className="inline-flex items-center gap-1">
                <List className="h-4 w-4" /> {posIndex + 1}번째 / 총 {total}단원
              </span>
              {done && (
                <span className="inline-flex items-center gap-1 font-medium text-brand-600">
                  <CheckCircle2 className="h-4 w-4" /> 완료
                </span>
              )}
            </div>
          </header>

          {/* 학습 목표 */}
          {lesson.objectives.length > 0 && (
            <section className="mb-7 overflow-hidden rounded-2xl border border-brand-100 bg-brand-50/60">
              <p className="flex items-center gap-2 border-b border-brand-100 px-5 py-2.5 text-sm font-bold text-brand-800">
                <Target className="h-4 w-4" /> 학습 목표
              </p>
              <ul className="space-y-1.5 px-5 py-4">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
                    <span className="font-bold text-brand-500">{i + 1}</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 본문 */}
          <div className="lesson-body">
            <LessonContent blocks={lesson.blocks} />
          </div>

          {/* 정리 */}
          {lesson.summary && lesson.summary.length > 0 && (
            <section className="mt-8 rounded-2xl border border-ink-200 bg-white p-5">
              <p className="mb-2.5 flex items-center gap-2 text-sm font-bold text-ink-800">
                <CheckCircle2 className="h-4 w-4 text-brand-500" /> 한 줄 정리
              </p>
              <ul className="space-y-1.5">
                {lesson.summary.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 핵심 용어 */}
          {lesson.keyTerms && lesson.keyTerms.length > 0 && (
            <section className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">
                핵심 용어
              </p>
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
              className="mt-6 flex items-center gap-3 rounded-2xl border border-ink-200 bg-white px-5 py-4 transition hover:border-brand-300 hover:shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink-900">학습 점검 퀴즈</span>
                <span className="block text-sm text-ink-500">
                  ‘{lesson.quizCategory}’ 영역 문제로 이해도를 확인하세요.
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink-400" />
            </Link>
          )}

          {/* ── 이전 / 다음 ── */}
          <nav className="mt-8 grid gap-3 border-t border-ink-100 pt-6 sm:grid-cols-2">
            {nav.prev && prevUrl ? (
              <Link
                to={prevUrl}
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
                    {subject.title}
                  </span>
                </span>
              </Link>
            )}

            {nav.next && nextUrl ? (
              <button
                type="button"
                onClick={() => {
                  setLessonDone(key, true)
                  navigate(nextUrl)
                }}
                className="group flex items-center gap-3 rounded-2xl bg-brand-600 px-4 py-3 text-right text-white shadow-sm transition hover:bg-brand-700"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-brand-50">완료하고 다음 단원</span>
                  <span className="block truncate text-sm font-semibold">{nav.next.title}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </button>
            ) : (
              <Link
                to={`/textbook/${subject.id}`}
                onClick={() => setLessonDone(key, true)}
                className="group flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                <CheckCircle2 className="h-5 w-5" /> 완료하고 목차로
              </Link>
            )}
          </nav>
          <p className="mt-3 hidden text-center text-xs text-ink-400 lg:block">
            키보드 <kbd className="rounded border border-ink-200 bg-white px-1">←</kbd>{' '}
            <kbd className="rounded border border-ink-200 bg-white px-1">→</kbd> 로 단원을 이동할 수 있어요
          </p>
        </article>

        {/* ── 데스크톱 우측 레일 ── */}
        <aside className="hidden lg:block">
          <div className="sticky top-16 space-y-4">
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <ProgressMeter done={doneCount} total={ids.length} />
            </div>
            <div className="max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
              <LessonList
                subject={subject}
                chapterId={chapter.id}
                lessonId={lesson.id}
                completed={completed}
              />
            </div>
          </div>
        </aside>
      </div>

      {/* ── 모바일/태블릿 단원 목차 시트 ── */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm animate-fade-in flex-col bg-white shadow-2xl">
            <header className="flex items-start justify-between gap-3 border-b border-ink-100 px-4 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                  단원 목차
                </p>
                <p className="truncate font-bold text-ink-900">{subject.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="목차 닫기"
                className="-mr-1 rounded-lg p-1.5 text-ink-500 hover:bg-ink-100"
              >
                <X className="h-5 w-5" />
              </button>
            </header>
            <div className="border-b border-ink-100 px-4 py-3">
              <ProgressMeter done={doneCount} total={ids.length} />
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              <LessonList
                subject={subject}
                chapterId={chapter.id}
                lessonId={lesson.id}
                completed={completed}
                onNavigate={() => setSheetOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
