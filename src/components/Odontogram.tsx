import { CONDITION_MAP } from '@/data/conditions'
import { getToothByFdi, odontogramRows } from '@/data/teeth'
import type { Dentition } from '@/types'
import ToothGlyph from './ToothGlyph'

interface OdontogramProps {
  dentition: Dentition
  selectedFdi?: string | null
  onSelect?: (fdi: string) => void
  /** fdi → conditionKey */
  conditions?: Record<string, string>
  labelMode?: 'fdi' | 'universal' | 'palmer'
}

export default function Odontogram({
  dentition,
  selectedFdi,
  onSelect,
  conditions = {},
  labelMode = 'fdi',
}: OdontogramProps) {
  const rows = odontogramRows(dentition)

  const renderTooth = (fdi: string, upper: boolean) => {
    const tooth = getToothByFdi(fdi)
    if (!tooth) return null
    const condKey = conditions[fdi]
    const cond = condKey ? CONDITION_MAP[condKey] : undefined
    const missing = condKey === 'missing'
    const label =
      labelMode === 'universal' ? tooth.universal : labelMode === 'palmer' ? tooth.palmer : tooth.fdi
    return (
      <ToothGlyph
        key={fdi}
        tooth={tooth}
        upper={upper}
        label={label}
        color={cond?.color}
        textColor={cond?.textColor}
        missing={missing}
        selected={selectedFdi === fdi}
        onClick={onSelect ? () => onSelect(fdi) : undefined}
        title={`${tooth.fdi} (Univ ${tooth.universal}) · ${tooth.nameKo}${cond ? ` · ${cond.label}` : ''}`}
      />
    )
  }

  const ArchRow = ({ upper }: { upper: boolean }) => {
    const half = upper ? rows.upper : rows.lower
    return (
      <div className="flex items-stretch justify-center">
        <div className="flex">{half.right.map((fdi) => renderTooth(fdi, upper))}</div>
        <div className="mx-1 w-px self-stretch bg-ink-300" aria-hidden />
        <div className="flex">{half.left.map((fdi) => renderTooth(fdi, upper))}</div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between px-1 text-xs font-medium text-ink-400">
        <span>우측 (Right)</span>
        <span>상악 · Maxillary</span>
        <span>좌측 (Left)</span>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-gradient-to-b from-brand-50/40 to-white p-3">
        <div className="mx-auto w-max">
          <ArchRow upper />
          <div className="my-1 flex items-center gap-3 px-1">
            <span className="text-[10px] font-semibold uppercase text-ink-400">R</span>
            <div className="h-px flex-1 bg-ink-200" />
            <span className="text-[10px] font-semibold uppercase text-ink-400">교합평면</span>
            <div className="h-px flex-1 bg-ink-200" />
            <span className="text-[10px] font-semibold uppercase text-ink-400">L</span>
          </div>
          <ArchRow upper={false} />
        </div>
      </div>
      <div className="mt-1 px-1 text-center text-xs font-medium text-ink-400">하악 · Mandibular</div>
    </div>
  )
}
