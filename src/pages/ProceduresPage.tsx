import { useMemo, useState, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { PROCEDURES, PROCEDURE_CATEGORIES } from '@/data/procedures'
import { CONDITION_MAP } from '@/data/conditions'

export default function ProceduresPage() {
  const [category, setCategory] = useState<string>('전체')
  const [selectedId, setSelectedId] = useState<string>(PROCEDURES[0].id)

  const filtered = useMemo(
    () => (category === '전체' ? PROCEDURES : PROCEDURES.filter((p) => p.category === category)),
    [category],
  )

  const selected = PROCEDURES.find((p) => p.id === selectedId) ?? filtered[0]

  return (
    <div>
      <PageHeader
        eyebrow="Dental Procedures"
        title="치과 시술"
        description="보존·근관·보철·외과·치주·교정·예방 등 진료 영역별 주요 시술의 적응증과 단계, 재료, 주의사항을 정리했습니다."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {['전체', ...PROCEDURE_CATEGORIES].map((c) => (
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

      <div className="grid gap-6 lg:grid-cols-5">
        {/* 목록 */}
        <div className="lg:col-span-2">
          <div className="card divide-y divide-ink-100">
            {filtered.map((p) => {
              const active = selected?.id === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex w-full flex-col items-start px-4 py-3 text-left transition ${
                    active ? 'bg-brand-50' : 'hover:bg-ink-50'
                  }`}
                >
                  <span className={`font-semibold ${active ? 'text-brand-800' : 'text-ink-800'}`}>
                    {p.nameKo}
                  </span>
                  <span className="text-xs text-ink-500">
                    {p.nameEn} · {p.category}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 상세 */}
        <div className="lg:col-span-3">
          {selected && (
            <div className="card animate-fade-in p-5">
              <span className="badge bg-brand-50 text-brand-700">{selected.category}</span>
              <h3 className="mt-2 text-xl font-bold text-ink-900">{selected.nameKo}</h3>
              <p className="text-sm text-ink-500">{selected.nameEn}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{selected.summary}</p>

              <Block title="적응증 (Indications)">
                <ul className="space-y-1 text-sm text-ink-700">
                  {selected.indications.map((it, i) => (
                    <li key={i} className="flex gap-1.5">
                      <span className="text-brand-500">•</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block title="시술 단계 (Steps)">
                <ol className="space-y-2">
                  {selected.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm text-ink-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </Block>

              {selected.materials && (
                <Block title="재료·기구 (Materials)">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.materials.map((m) => (
                      <span key={m} className="badge bg-ink-100 text-ink-700">
                        {m}
                      </span>
                    ))}
                  </div>
                </Block>
              )}

              {selected.notes && (
                <div className="mt-4 rounded-xl bg-amber-50 p-3">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                    <AlertTriangle className="h-3.5 w-3.5" /> 주의·합병증
                  </p>
                  <ul className="space-y-1 text-sm text-amber-900">
                    {selected.notes.map((n, i) => (
                      <li key={i} className="flex gap-1.5">
                        <span>•</span>
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.relatedConditions && selected.relatedConditions.length > 0 && (
                <Block title="관련 치식도 상태">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.relatedConditions.map((key) => {
                      const c = CONDITION_MAP[key]
                      if (!c) return null
                      return (
                        <span
                          key={key}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
                          style={{ backgroundColor: c.color, color: c.textColor }}
                        >
                          {c.label}
                        </span>
                      )
                    })}
                  </div>
                </Block>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">{title}</p>
      {children}
    </div>
  )
}
