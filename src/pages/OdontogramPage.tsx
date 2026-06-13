import { useEffect, useMemo, useState } from 'react'
import { RotateCcw, Info } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Odontogram from '@/components/Odontogram'
import { ToggleGroup } from './TeethPage'
import { CATEGORY_LABELS, CONDITIONS, CONDITION_MAP } from '@/data/conditions'
import { getToothByFdi } from '@/data/teeth'
import type { Dentition } from '@/types'

interface ChartState {
  chart: Record<string, string>
  notes: Record<string, string>
}
type AllData = Record<Dentition, ChartState>

const STORAGE_KEY = 'dentedu:chart:v1'

function emptyData(): AllData {
  return {
    permanent: { chart: {}, notes: {} },
    primary: { chart: {}, notes: {} },
  }
}

function loadData(): AllData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyData()
    const parsed = JSON.parse(raw) as Partial<AllData>
    const base = emptyData()
    return {
      permanent: { ...base.permanent, ...parsed.permanent },
      primary: { ...base.primary, ...parsed.primary },
    }
  } catch {
    return emptyData()
  }
}

export default function OdontogramPage() {
  const [dentition, setDentition] = useState<Dentition>('permanent')
  const [activeCondition, setActiveCondition] = useState<string>('caries')
  const [selectedFdi, setSelectedFdi] = useState<string | null>(null)
  const [data, setData] = useState<AllData>(loadData)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      /* 저장 실패는 무시 */
    }
  }, [data])

  const current = data[dentition]

  const applyToTooth = (fdi: string) => {
    setSelectedFdi(fdi)
    setData((prev) => {
      const cur = prev[dentition]
      const chart = { ...cur.chart }
      if (activeCondition === 'sound') {
        delete chart[fdi]
      } else {
        chart[fdi] = activeCondition
      }
      return { ...prev, [dentition]: { ...cur, chart } }
    })
  }

  const setNote = (fdi: string, note: string) => {
    setData((prev) => {
      const cur = prev[dentition]
      const notes = { ...cur.notes }
      if (note.trim()) notes[fdi] = note
      else delete notes[fdi]
      return { ...prev, [dentition]: { ...cur, notes } }
    })
  }

  const resetChart = () => {
    if (!confirm(`${dentition === 'permanent' ? '영구치' : '유치'} 차트를 모두 초기화할까요?`)) return
    setData((prev) => ({ ...prev, [dentition]: { chart: {}, notes: {} } }))
    setSelectedFdi(null)
  }

  const summary = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const key of Object.values(current.chart)) {
      counts[key] = (counts[key] ?? 0) + 1
    }
    return CONDITIONS.filter((c) => c.key !== 'sound' && counts[c.key]).map((c) => ({
      ...c,
      count: counts[c.key],
    }))
  }, [current.chart])

  const selectedTooth = selectedFdi ? getToothByFdi(selectedFdi) : undefined
  const chartedCount = Object.keys(current.chart).length

  return (
    <div>
      <PageHeader
        eyebrow="Odontogram Charting"
        title="치식도 도구"
        description="상태(브러시)를 선택한 뒤 치아를 클릭해 우식·수복·보철 등을 차팅합니다. 메모를 남기고 요약을 확인할 수 있으며, 작업 내용은 브라우저에 자동 저장됩니다."
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <ToggleGroup
          value={dentition}
          onChange={(v) => {
            setDentition(v as Dentition)
            setSelectedFdi(null)
          }}
          options={[
            { value: 'permanent', label: '영구치' },
            { value: 'primary', label: '유치' },
          ]}
        />
        <span className="text-sm text-ink-500">차팅된 치아: {chartedCount}개</span>
        <button
          type="button"
          onClick={resetChart}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-600 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <RotateCcw className="h-4 w-4" /> 초기화
        </button>
      </div>

      {/* 상태 팔레트 */}
      <div className="card mb-4 p-4">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-700">
          <Info className="h-4 w-4 text-brand-600" /> 상태(브러시) 선택 — 선택 후 치아를 클릭하세요
        </p>
        <div className="flex flex-wrap gap-2">
          {CONDITIONS.map((c) => {
            const active = activeCondition === c.key
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setActiveCondition(c.key)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-medium transition ${
                  active ? 'border-brand-500 ring-2 ring-brand-200' : 'border-ink-200 hover:bg-ink-50'
                }`}
                title={c.description}
              >
                <span
                  className="h-4 w-4 rounded-full border border-ink-300"
                  style={{ backgroundColor: c.color }}
                />
                {c.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Odontogram
            dentition={dentition}
            selectedFdi={selectedFdi}
            onSelect={applyToTooth}
            conditions={current.chart}
            labelMode="fdi"
          />

          {/* 요약 */}
          <div className="card mt-4 p-4">
            <h3 className="mb-2 font-bold text-ink-900">차트 요약</h3>
            {summary.length === 0 ? (
              <p className="text-sm text-ink-500">아직 차팅된 치아가 없습니다.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {summary.map((s) => (
                  <span
                    key={s.key}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium"
                    style={{ backgroundColor: s.color, color: s.textColor }}
                  >
                    {s.label}
                    <span className="rounded-full bg-black/15 px-1.5 text-xs">{s.count}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 선택 치아 패널 */}
        <div className="lg:col-span-2">
          {selectedTooth ? (
            <div className="card animate-fade-in p-5">
              <p className="text-sm text-ink-500">
                {selectedTooth.fdi} · Universal {selectedTooth.universal}
              </p>
              <h3 className="text-lg font-bold text-ink-900">{selectedTooth.nameKo}</h3>

              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  현재 상태
                </p>
                <div className="mt-1 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium"
                  style={{
                    backgroundColor: CONDITION_MAP[current.chart[selectedTooth.fdi] ?? 'sound'].color,
                    color: CONDITION_MAP[current.chart[selectedTooth.fdi] ?? 'sound'].textColor,
                  }}
                >
                  {CONDITION_MAP[current.chart[selectedTooth.fdi] ?? 'sound'].label}
                </div>
              </div>

              <div className="mt-4">
                <label className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  메모
                </label>
                <textarea
                  value={current.notes[selectedTooth.fdi] ?? ''}
                  onChange={(e) => setNote(selectedTooth.fdi, e.target.value)}
                  placeholder="이 치아에 대한 임상 메모를 남겨보세요…"
                  rows={3}
                  className="mt-1 w-full resize-none rounded-xl border border-ink-200 p-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </div>
          ) : (
            <div className="card flex h-full flex-col items-center justify-center p-8 text-center">
              <p className="text-ink-500">치아를 클릭하면</p>
              <p className="text-ink-500">상세 정보와 메모가 표시됩니다.</p>
            </div>
          )}

          {/* 범례 (카테고리별) */}
          <div className="card mt-4 p-4">
            <h3 className="mb-2 font-bold text-ink-900">범례</h3>
            <div className="space-y-1.5">
              {CONDITIONS.map((c) => (
                <div key={c.key} className="flex items-center gap-2 text-sm">
                  <span
                    className="h-4 w-4 shrink-0 rounded border border-ink-300"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="font-medium text-ink-700">{c.label}</span>
                  <span className="ml-auto text-xs text-ink-400">{CATEGORY_LABELS[c.category]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
