import { useState } from 'react'
import { Check, X } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Odontogram from '@/components/Odontogram'
import PalmerSymbol from '@/components/PalmerSymbol'
import { ToggleGroup } from './TeethPage'
import { NOTATION_SYSTEMS } from '@/data/notation'
import { getToothByFdi } from '@/data/teeth'
import type { Dentition } from '@/types'

export default function NotationPage() {
  const [dentition, setDentition] = useState<Dentition>('permanent')
  const [selectedFdi, setSelectedFdi] = useState<string>('11')
  const tooth = getToothByFdi(selectedFdi)

  return (
    <div>
      <PageHeader
        eyebrow="Tooth Notation"
        title="치아 표기법"
        description="치아를 식별하는 세 가지 국제·임상 표기 체계(FDI·Universal·Palmer)의 원리를 비교하고, 치아를 직접 선택해 세 표기를 실시간으로 변환합니다."
      />

      {/* 변환기 */}
      <section className="mb-10">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-bold text-ink-900">표기 변환기</h2>
          <ToggleGroup
            value={dentition}
            onChange={(v) => {
              setDentition(v as Dentition)
              setSelectedFdi(v === 'permanent' ? '11' : '51')
            }}
            options={[
              { value: 'permanent', label: '영구치' },
              { value: 'primary', label: '유치' },
            ]}
          />
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Odontogram
              dentition={dentition}
              selectedFdi={selectedFdi}
              onSelect={setSelectedFdi}
              labelMode="fdi"
            />
          </div>
          <div className="lg:col-span-2">
            {tooth && (
              <div className="card animate-fade-in p-5">
                <p className="text-sm text-ink-500">선택한 치아</p>
                <h3 className="text-xl font-bold text-ink-900">{tooth.nameKo}</h3>
                <p className="text-sm text-ink-500">{tooth.nameEn}</p>
                <div className="mt-4 space-y-2">
                  <NotationRow label="FDI (ISO 3950)" value={tooth.fdi} highlight />
                  <NotationRow label="Universal" value={tooth.universal} />
                  <div className="flex items-center justify-between rounded-xl border border-ink-200 px-4 py-3">
                    <span className="text-sm font-medium text-ink-600">Palmer</span>
                    <div className="flex items-center gap-2">
                      <PalmerSymbol quadrant={tooth.quadrant} value={tooth.palmer} size="md" />
                      <span className="text-xs text-ink-400">({tooth.palmer})</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 체계 설명 */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink-900">표기 체계 비교</h2>
        <div className="space-y-4">
          {NOTATION_SYSTEMS.map((sys) => (
            <div key={sys.id} className="card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-ink-900">{sys.nameKo}</h3>
                  <p className="text-sm text-ink-500">{sys.nameEn}</p>
                </div>
                <span className="badge bg-brand-50 text-brand-700">{sys.organization}</span>
              </div>
              <p className="mt-2 text-sm text-ink-600">{sys.description}</p>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                    표기 원리
                  </p>
                  <ul className="space-y-1 text-sm text-ink-600">
                    {sys.howItWorks.map((h, i) => (
                      <li key={i} className="flex gap-1.5">
                        <span className="text-brand-500">{i + 1}.</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                    예시
                  </p>
                  <div className="space-y-1.5">
                    {sys.example.map((e) => (
                      <div
                        key={e.label}
                        className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-1.5 text-sm"
                      >
                        <span className="text-ink-600">{e.label}</span>
                        <span className="font-mono font-bold text-brand-700">{e.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-emerald-50 p-3">
                  <p className="mb-1 text-xs font-semibold text-emerald-700">장점</p>
                  <ul className="space-y-1 text-sm text-emerald-900">
                    {sys.pros.map((p, i) => (
                      <li key={i} className="flex gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50 p-3">
                  <p className="mb-1 text-xs font-semibold text-rose-700">단점</p>
                  <ul className="space-y-1 text-sm text-rose-900">
                    {sys.cons.map((c, i) => (
                      <li key={i} className="flex gap-1.5">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function NotationRow({
  label,
  value,
  highlight = false,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
        highlight ? 'border-brand-300 bg-brand-50' : 'border-ink-200'
      }`}
    >
      <span className="text-sm font-medium text-ink-600">{label}</span>
      <span className={`font-mono text-lg font-bold ${highlight ? 'text-brand-700' : 'text-ink-800'}`}>
        {value}
      </span>
    </div>
  )
}
