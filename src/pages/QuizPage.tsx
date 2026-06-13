import { useEffect, useMemo, useState } from 'react'
import { Check, RotateCcw, Trophy, X } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from '@/data/quiz'
import type { QuizQuestion } from '@/types'

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function QuizPage() {
  const [category, setCategory] = useState('전체')
  const pool = useMemo<QuizQuestion[]>(
    () => (category === '전체' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.category === category)),
    [category],
  )

  const [order, setOrder] = useState<QuizQuestion[]>(() => shuffle(QUIZ_QUESTIONS))
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const restart = () => {
    setOrder(shuffle(pool))
    setIdx(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
  }

  // 카테고리 변경 시 재시작
  useEffect(() => {
    setOrder(shuffle(pool))
    setIdx(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
  }, [pool])

  const total = order.length
  const q = order[idx]

  const choose = (i: number) => {
    if (revealed) return
    setSelected(i)
    setRevealed(true)
    if (i === q.answer) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 >= total) {
      setFinished(true)
      return
    }
    setIdx((v) => v + 1)
    setSelected(null)
    setRevealed(false)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Quiz"
        title="학습 퀴즈"
        description="표기법·해부·질환·시술 영역의 객관식 문제로 학습 내용을 점검하고, 정답과 해설을 즉시 확인합니다."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {['전체', ...QUIZ_CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              category === c
                ? 'bg-brand-600 text-white'
                : 'border border-ink-200 bg-white text-ink-600 hover:bg-ink-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {finished ? (
        <div className="card mx-auto max-w-lg p-8 text-center">
          <Trophy className="mx-auto h-12 w-12 text-amber-500" />
          <h2 className="mt-3 text-2xl font-bold text-ink-900">퀴즈 완료!</h2>
          <p className="mt-1 text-ink-600">
            총 {total}문제 중 <span className="font-bold text-brand-700">{score}문제</span> 정답
          </p>
          <div className="mx-auto mt-4 h-3 w-full max-w-xs overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-brand-500 transition-all"
              style={{ width: `${total ? (score / total) * 100 : 0}%` }}
            />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-brand-600">
            {total ? Math.round((score / total) * 100) : 0}점
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white transition hover:bg-brand-700"
          >
            <RotateCcw className="h-4 w-4" /> 다시 풀기
          </button>
        </div>
      ) : (
        q && (
          <div className="mx-auto max-w-2xl">
            <div className="mb-3 flex items-center justify-between text-sm text-ink-500">
              <span>
                문제 {idx + 1} / {total}
              </span>
              <span>
                점수 <span className="font-bold text-brand-700">{score}</span>
              </span>
            </div>
            <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-ink-100">
              <div
                className="h-full rounded-full bg-brand-500 transition-all"
                style={{ width: `${(idx / total) * 100}%` }}
              />
            </div>

            <div className="card p-6">
              <span className="badge bg-brand-50 text-brand-700">{q.category}</span>
              <h2 className="mt-3 text-lg font-bold leading-relaxed text-ink-900">{q.question}</h2>

              <div className="mt-4 space-y-2">
                {q.choices.map((choice, i) => {
                  const isAnswer = i === q.answer
                  const isSelected = i === selected
                  let cls = 'border-ink-200 hover:border-brand-300 hover:bg-brand-50'
                  if (revealed) {
                    if (isAnswer) cls = 'border-emerald-400 bg-emerald-50'
                    else if (isSelected) cls = 'border-rose-400 bg-rose-50'
                    else cls = 'border-ink-200 opacity-60'
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={revealed}
                      onClick={() => choose(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold text-ink-500">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1 text-ink-800">{choice}</span>
                      {revealed && isAnswer && <Check className="h-5 w-5 text-emerald-600" />}
                      {revealed && isSelected && !isAnswer && <X className="h-5 w-5 text-rose-600" />}
                    </button>
                  )
                })}
              </div>

              {revealed && (
                <div className="mt-4 animate-fade-in rounded-xl bg-ink-50 p-4">
                  <p
                    className={`text-sm font-semibold ${
                      selected === q.answer ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {selected === q.answer ? '정답입니다! 🎉' : '오답입니다.'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-700">{q.explanation}</p>
                  <button
                    type="button"
                    onClick={next}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
                  >
                    {idx + 1 >= total ? '결과 보기' : '다음 문제'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  )
}
