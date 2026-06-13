import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock, GraduationCap, Layers, RotateCcw } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import SubjectIcon from '@/components/SubjectIcon'
import {
  AREA_LABELS,
  AREA_ORDER,
  TOTAL_CHAPTERS,
  TOTAL_LESSONS,
  TOTAL_MINUTES,
  firstIncompleteLesson,
  subjectLessonIds,
  subjectsByArea,
} from '@/data/curriculum'
import type { Subject } from '@/types'
import { resetProgress, useCompletedSet } from '@/lib/progress'

function pct(done: number, total: number): number {
  return total === 0 ? 0 : Math.round((done / total) * 100)
}

function SubjectCard({ subject, completed }: { subject: Subject; completed: Set<string> }) {
  const ids = subjectLessonIds(subject)
  const done = ids.filter((id) => completed.has(id)).length
  const percent = pct(done, ids.length)
  const minutes = subject.chapters.reduce(
    (m, c) => m + c.lessons.reduce((k, l) => k + l.minutes, 0),
    0,
  )
  const target = firstIncompleteLesson(subject, completed)
  const allDone = done === ids.length && ids.length > 0

  return (
    <Link
      to={`/textbook/${subject.id}/${target.chapterId}/${target.lessonId}`}
      className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
          <SubjectIcon icon={subject.icon} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1 font-bold text-ink-900">
            {subject.title}
            <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
          </h3>
          <p className="truncate text-xs text-ink-500">{subject.titleEn}</p>
        </div>
        {allDone && (
          <span className="badge bg-emerald-100 text-emerald-700">완료</span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-600">{subject.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
        <span className="inline-flex items-center gap-1">
          <Layers className="h-3.5 w-3.5" /> {subject.chapters.length}장
        </span>
        <span className="inline-flex items-center gap-1">
          <BookOpen className="h-3.5 w-3.5" /> {ids.length}단원
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {minutes}분
        </span>
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-medium text-ink-500">진도</span>
          <span className="font-semibold text-brand-700">
            {done}/{ids.length} · {percent}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
          <div
            className="h-full rounded-full bg-brand-500 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </Link>
  )
}

export default function TextbookPage() {
  const completed = useCompletedSet()
  const totalDone = AREA_ORDER.flatMap((area) =>
    subjectsByArea(area).flatMap((s) => subjectLessonIds(s)),
  ).filter((id) => completed.has(id)).length
  const overall = pct(totalDone, TOTAL_LESSONS)

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Textbook · 교재"
        title="치의학 교재"
        description="기초의학부터 임상·예방까지, 과목 → 장 → 단원으로 체계화한 구조적 학습 과정입니다. 단원을 완료하면 진도가 자동 저장됩니다."
      />

      {/* 전체 진도 요약 */}
      <section className="card mb-8 overflow-hidden">
        <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Stat icon={GraduationCap} value={`${SUBJECT_COUNT}`} label="과목" />
              <Stat icon={Layers} value={`${TOTAL_CHAPTERS}`} label="장" />
              <Stat icon={BookOpen} value={`${TOTAL_LESSONS}`} label="단원" />
              <Stat icon={Clock} value={`${TOTAL_MINUTES}분`} label="총 학습량" />
            </div>
            <div className="mt-4">
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium text-ink-600">전체 진도</span>
                <span className="font-bold text-brand-700">
                  {totalDone}/{TOTAL_LESSONS} 단원 · {overall}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all"
                  style={{ width: `${overall}%` }}
                />
              </div>
            </div>
          </div>
          {totalDone > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('학습 진도를 모두 초기화할까요?')) resetProgress()
              }}
              className="inline-flex items-center justify-center gap-1.5 self-start rounded-xl border border-ink-200 px-3 py-2 text-sm font-medium text-ink-500 transition hover:bg-ink-50 hover:text-ink-700"
            >
              <RotateCcw className="h-4 w-4" /> 진도 초기화
            </button>
          )}
        </div>
      </section>

      {/* 영역별 과목 */}
      {AREA_ORDER.map((area) => {
        const subjects = subjectsByArea(area)
        if (subjects.length === 0) return null
        const meta = AREA_LABELS[area]
        return (
          <section key={area} className="mb-9">
            <div className="mb-3 flex items-baseline gap-2">
              <h2 className="text-lg font-bold text-ink-900">{meta.ko}</h2>
              <span className="text-xs text-ink-400">{meta.desc}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((s) => (
                <SubjectCard key={s.id} subject={s} completed={completed} />
              ))}
            </div>
          </section>
        )
      })}

      <p className="mt-4 rounded-2xl border border-ink-200 bg-white px-5 py-4 text-sm text-ink-500">
        ⚕️ 본 교재는 <strong className="text-ink-700">교육·학습 목적</strong>의 표준 도메인 지식을
        구조화한 자료입니다. 임상 지침은 최신 문헌과 각국 학회 기준을 함께 참고하세요.
      </p>
    </div>
  )
}

const SUBJECT_COUNT = AREA_ORDER.reduce((n, a) => n + subjectsByArea(a).length, 0)

function Stat({ icon: Icon, value, label }: { icon: typeof Clock; value: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-brand-500" />
      <div className="leading-none">
        <p className="text-xl font-bold text-ink-900">{value}</p>
        <p className="mt-0.5 text-xs text-ink-500">{label}</p>
      </div>
    </div>
  )
}
