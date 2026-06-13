import { useState } from 'react'
import { DENTITION_OVERVIEW, STRUCTURES, SURFACES, TOOTH_TYPE_INFO } from '@/data/anatomy'
import PageHeader from '@/components/PageHeader'
import ToothCrossSection from '@/components/ToothCrossSection'

export default function AnatomyPage() {
  const [highlight, setHighlight] = useState<string | null>(null)
  const tissues = STRUCTURES.filter((s) => s.region !== 'periodontium')
  const periodontium = STRUCTURES.filter((s) => s.region === 'periodontium')

  return (
    <div>
      <PageHeader
        eyebrow="Dental Anatomy"
        title="치아 해부학"
        description="치열의 구성, 치아를 이루는 경조직·연조직, 치아를 지지하는 치주조직, 그리고 방향을 나타내는 치면 체계를 학습합니다."
      />

      {/* 치열 개요 */}
      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-ink-900">치열 (Dentition)</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {DENTITION_OVERVIEW.map((d) => (
            <div key={d.dentition} className="card p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-bold text-ink-900">{d.nameKo}</h3>
                <span className="text-3xl font-extrabold text-brand-600">{d.total}</span>
              </div>
              <p className="text-sm text-ink-500">{d.nameEn}</p>
              <p className="mt-2 text-sm text-ink-600">
                <span className="font-medium text-ink-700">치식:</span> {d.formula}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.composition.map((c) => (
                  <span key={c.label} className="badge bg-brand-50 text-brand-700">
                    {c.label} {c.count}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-ink-600">
                <span className="font-medium text-ink-700">맹출:</span> {d.eruptionPeriod}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-ink-600">
                {d.notes.map((n, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-brand-500">•</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 치아 구조 + 단면도 */}
      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-ink-900">치아 구조 (Tooth Structure)</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card flex items-center justify-center p-5">
            <ToothCrossSection highlight={highlight} onHover={setHighlight} />
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-500">
              항목에 마우스를 올리면 단면도에서 해당 구조가 강조됩니다.
            </p>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                경조직 · 치수
              </p>
              <div className="space-y-2">
                {tissues.map((s) => (
                  <StructureRow
                    key={s.key}
                    s={s}
                    active={highlight === s.key}
                    onHover={setHighlight}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                치주조직 (Periodontium)
              </p>
              <div className="space-y-2">
                {periodontium.map((s) => (
                  <StructureRow
                    key={s.key}
                    s={s}
                    active={highlight === s.key}
                    onHover={setHighlight}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 치아 종류 */}
      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-ink-900">치아 종류 (Tooth Types)</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOTH_TYPE_INFO.map((t) => (
            <div key={t.type} className="card p-4">
              <h3 className="font-bold text-ink-900">{t.nameKo}</h3>
              <p className="text-xs text-ink-500">{t.nameEn}</p>
              <p className="mt-2 text-sm text-ink-600">{t.function}</p>
              <dl className="mt-3 space-y-1 text-xs text-ink-500">
                <div>
                  <dt className="inline font-medium text-ink-600">영구치: </dt>
                  <dd className="inline">{t.countPermanent}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-ink-600">유치: </dt>
                  <dd className="inline">{t.countPrimary}</dd>
                </div>
              </dl>
              <ul className="mt-2 space-y-1 text-sm text-ink-600">
                {t.features.map((f, i) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="text-brand-500">·</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 치면 */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink-900">치면 (Surfaces)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SURFACES.map((s) => (
            <div key={s.key} className="card p-4">
              <div className="flex items-baseline gap-2">
                <h3 className="font-bold text-ink-900">{s.nameKo}</h3>
                {s.hanja && <span className="text-xs text-ink-400">{s.hanja}</span>}
              </div>
              <p className="text-xs text-ink-500">{s.nameEn}</p>
              <p className="mt-1.5 text-sm text-ink-600">{s.description}</p>
              <div className="mt-2 flex gap-1">
                {s.appliesTo.map((a) => (
                  <span key={a} className="badge bg-ink-100 text-ink-600">
                    {a === 'anterior' ? '전치부' : '구치부'}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function StructureRow({
  s,
  active,
  onHover,
}: {
  s: (typeof STRUCTURES)[number]
  active: boolean
  onHover: (k: string | null) => void
}) {
  return (
    <div
      onMouseEnter={() => onHover(s.key)}
      onMouseLeave={() => onHover(null)}
      className={`rounded-xl border p-3 transition ${
        active ? 'border-brand-400 bg-brand-50' : 'border-ink-200 bg-white'
      }`}
    >
      <div className="flex items-baseline gap-2">
        <h4 className="font-semibold text-ink-900">{s.nameKo}</h4>
        <span className="text-xs text-ink-400">
          {s.nameEn}
          {s.hanja ? ` · ${s.hanja}` : ''}
        </span>
      </div>
      <p className="mt-0.5 text-sm text-ink-600">{s.description}</p>
      {active && (
        <ul className="mt-2 space-y-1 text-sm text-ink-600">
          {s.details.map((d, i) => (
            <li key={i} className="flex gap-1.5">
              <span className="text-brand-500">·</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
