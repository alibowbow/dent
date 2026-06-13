import { SURFACES } from '@/data/anatomy'
import { TOOTH_TYPE_LABELS } from '@/data/teeth'
import type { SurfaceKey, Tooth } from '@/types'
import PalmerSymbol from './PalmerSymbol'

const SURFACE_KO: Record<SurfaceKey, string> = Object.fromEntries(
  SURFACES.map((s) => [s.key, s.nameKo]),
) as Record<SurfaceKey, string>

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ink-50 px-3 py-2">
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className="mt-0.5 font-semibold text-ink-800">{value}</dd>
    </div>
  )
}

export default function ToothInfoCard({ tooth }: { tooth: Tooth }) {
  return (
    <div className="card animate-fade-in p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
            {tooth.dentition === 'permanent' ? '영구치' : '유치'} ·{' '}
            {TOOTH_TYPE_LABELS[tooth.type].ko}
          </p>
          <h3 className="mt-0.5 text-xl font-bold text-ink-900">{tooth.nameKo}</h3>
          <p className="text-sm text-ink-500">
            {tooth.nameEn}
            {tooth.hanja ? ` · ${tooth.hanja}` : ''}
          </p>
        </div>
        <PalmerSymbol quadrant={tooth.quadrant} value={tooth.palmer} size="lg" />
      </div>

      {/* 표기법 3종 */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-brand-200 bg-brand-50 px-2 py-2">
          <p className="text-[11px] text-brand-700">FDI</p>
          <p className="text-lg font-bold text-brand-800">{tooth.fdi}</p>
        </div>
        <div className="rounded-xl border border-ink-200 px-2 py-2">
          <p className="text-[11px] text-ink-500">Universal</p>
          <p className="text-lg font-bold text-ink-800">{tooth.universal}</p>
        </div>
        <div className="rounded-xl border border-ink-200 px-2 py-2">
          <p className="text-[11px] text-ink-500">Palmer</p>
          <p className="text-lg font-bold text-ink-800">{tooth.palmer}</p>
        </div>
      </div>

      {/* 해부 정보 */}
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Stat label="치근 수" value={`${tooth.roots}개`} />
        <Stat label="교두 수" value={tooth.cusps === 0 ? '절단연' : `${tooth.cusps}개`} />
        <Stat label="맹출 시기" value={tooth.eruption} />
        {tooth.canals && <Stat label="근관" value={tooth.canals} />}
        {tooth.rootCompletion && <Stat label="치근 완성" value={tooth.rootCompletion} />}
        {tooth.rootNames && tooth.rootNames.length > 0 && (
          <Stat label="치근 명칭" value={tooth.rootNames.join(', ')} />
        )}
      </dl>

      {/* 치면 */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-semibold text-ink-500">치면 (Surfaces)</p>
        <div className="flex flex-wrap gap-1.5">
          {tooth.surfaces.map((s) => (
            <span key={s} className="badge bg-ink-100 text-ink-700">
              {SURFACE_KO[s]}
            </span>
          ))}
        </div>
      </div>

      {tooth.notes && (
        <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
          💡 {tooth.notes}
        </p>
      )}
    </div>
  )
}
