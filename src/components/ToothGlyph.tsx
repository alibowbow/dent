import type { Tooth } from '@/types'

interface ToothGlyphProps {
  tooth: Tooth
  /** 상악(true) → 치근이 위로, 하악(false) → 치근이 아래로 */
  upper: boolean
  /** 치관에 표시할 라벨(FDI/Universal/Palmer 등) */
  label: string
  /** 치관 색상 */
  color?: string
  textColor?: string
  selected?: boolean
  missing?: boolean
  onClick?: () => void
  title?: string
}

const W = 40
const H = 64

function rootBaseX(count: number): number[] {
  if (count <= 1) return [20]
  if (count === 2) return [13, 27]
  return [11, 20, 29]
}

export default function ToothGlyph({
  tooth,
  upper,
  label,
  color = '#ffffff',
  textColor = '#334155',
  selected = false,
  missing = false,
  onClick,
  title,
}: ToothGlyphProps) {
  const roots = Math.min(Math.max(tooth.roots, 1), 3)
  const crownH = 30
  const rootH = 26

  // 상악: 치근 위(apex 4) / 치관 아래   |   하악: 치관 위 / 치근 아래(apex 60)
  const crownTop = upper ? H - crownH - 2 : 2
  const crownBottom = crownTop + crownH
  const crownMidY = crownTop + crownH / 2

  const baseY = upper ? crownTop : crownBottom
  const apexY = upper ? baseY - rootH : baseY + rootH

  const rootPaths = rootBaseX(roots).map((bx) => {
    const half = roots === 1 ? 5 : 4
    return `M ${bx - half} ${baseY} L ${bx} ${apexY} L ${bx + half} ${baseY} Z`
  })

  return (
    <button
      type="button"
      onClick={onClick}
      title={title ?? `${tooth.fdi} · ${tooth.nameKo}`}
      className={`group relative flex flex-col items-center rounded-lg p-0.5 outline-none transition ${
        selected ? 'bg-brand-100 ring-2 ring-brand-500' : 'hover:bg-ink-100'
      }`}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="h-12 w-8 sm:h-14 sm:w-9">
        {/* 치근 */}
        {!missing &&
          rootPaths.map((d, i) => (
            <path key={i} d={d} fill="#f1d9b5" stroke="#cbb48a" strokeWidth={1} strokeLinejoin="round" />
          ))}
        {/* 치관 */}
        {missing ? (
          <g stroke="#94a3b8" strokeWidth={2.5} strokeLinecap="round">
            <line x1={12} y1={crownTop + 6} x2={28} y2={crownBottom - 6} />
            <line x1={28} y1={crownTop + 6} x2={12} y2={crownBottom - 6} />
          </g>
        ) : (
          <>
            <rect
              x={6}
              y={crownTop}
              width={28}
              height={crownH}
              rx={7}
              fill={color}
              stroke={selected ? '#0d9488' : '#94a3b8'}
              strokeWidth={selected ? 2 : 1.25}
            />
            <text
              x={20}
              y={crownMidY}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={13}
              fontWeight={700}
              fill={textColor}
            >
              {label}
            </text>
          </>
        )}
      </svg>
    </button>
  )
}
