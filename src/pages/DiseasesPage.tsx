import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { DISEASES, DISEASE_CATEGORIES } from '@/data/diseases'
import type { Disease } from '@/types'

const SEVERITY: Record<Disease['severity'], { label: string; cls: string }> = {
  low: { label: '경증', cls: 'bg-emerald-100 text-emerald-700' },
  medium: { label: '중등도', cls: 'bg-amber-100 text-amber-700' },
  high: { label: '중증', cls: 'bg-rose-100 text-rose-700' },
}

export default function DiseasesPage() {
  const [category, setCategory] = useState<string>('전체')
  const [openId, setOpenId] = useState<string | null>(DISEASES[0]?.id ?? null)

  const filtered = useMemo(
    () => (category === '전체' ? DISEASES : DISEASES.filter((d) => d.category === category)),
    [category],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Oral Diseases"
        title="구강 질환"
        description="치아 경조직·치주·치수·교합 등 주요 구강 질환의 원인, 분류, 증상, 치료, 예방을 체계적으로 정리했습니다."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {['전체', ...DISEASE_CATEGORIES].map((c) => (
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

      <div className="space-y-3">
        {filtered.map((d) => {
          const open = openId === d.id
          return (
            <div key={d.id} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : d.id)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-ink-900">{d.nameKo}</h3>
                    <span className={`badge ${SEVERITY[d.severity].cls}`}>
                      {SEVERITY[d.severity].label}
                    </span>
                    <span className="badge bg-ink-100 text-ink-500">{d.category}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-ink-500">
                    {d.nameEn}
                    {d.hanja ? ` · ${d.hanja}` : ''}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-400 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>

              {open && (
                <div className="animate-fade-in border-t border-ink-100 px-5 py-4">
                  <p className="text-sm leading-relaxed text-ink-700">{d.summary}</p>

                  {d.classification && (
                    <div className="mt-4 rounded-xl bg-brand-50 p-4">
                      <p className="mb-2 text-sm font-semibold text-brand-800">
                        {d.classification.title}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {d.classification.items.map((it) => (
                          <div key={it.label} className="rounded-lg bg-white px-3 py-2">
                            <p className="text-sm font-semibold text-ink-800">{it.label}</p>
                            <p className="text-xs text-ink-600">{it.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <InfoList title="원인" items={d.causes} dot="text-rose-500" />
                    <InfoList title="증상" items={d.symptoms} dot="text-amber-500" />
                    <InfoList title="치료" items={d.treatment} dot="text-brand-500" />
                    {d.prevention && (
                      <InfoList title="예방" items={d.prevention} dot="text-emerald-500" />
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function InfoList({ title, items, dot }: { title: string; items: string[]; dot: string }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">{title}</p>
      <ul className="space-y-1 text-sm text-ink-700">
        {items.map((it, i) => (
          <li key={i} className="flex gap-1.5">
            <span className={dot}>•</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
