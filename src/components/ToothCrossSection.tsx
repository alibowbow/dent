interface ToothCrossSectionProps {
  /** 강조할 구조 키 (STRUCTURES의 key와 일치) */
  highlight?: string | null
  onHover?: (key: string | null) => void
}

interface LayerDef {
  key: string
  label: string
  fill: string
  stroke?: string
  strokeWidth?: number
  d?: string
  shape?: 'path' | 'rects'
}

// 단근치(견치형) 모식 단면. key는 anatomy STRUCTURES와 일치한다.
const ALVEOLAR_LEFT = 'M 28 168 L 92 168 L 104 300 L 28 300 Z'
const ALVEOLAR_RIGHT = 'M 212 168 L 148 168 L 136 300 L 212 300 Z'
const ROOT_OUTER = 'M 94 150 L 110 286 Q 120 296 130 286 L 146 150 Z'
const GINGIVA =
  'M 28 150 L 96 150 L 96 178 Q 120 168 144 178 L 144 150 L 212 150 L 212 130 L 28 130 Z'
const CROWN_ENAMEL = 'M 82 152 C 76 78, 98 28, 120 28 C 142 28, 164 78, 158 152 Z'
const DENTIN =
  'M 96 150 C 92 92, 104 50, 120 50 C 136 50, 148 92, 144 150 L 142 152 L 130 284 Q 120 292 110 284 L 98 152 Z'
const PULP =
  'M 112 96 C 110 116, 110 138, 116 156 L 118 270 Q 120 276 122 270 L 124 156 C 130 138, 130 116, 128 96 C 126 82, 114 82, 112 96 Z'

const LAYERS: LayerDef[] = [
  { key: 'alveolar-bone', label: '치조골', fill: '#ead9b0', stroke: '#cdb888', strokeWidth: 1, shape: 'rects' },
  { key: 'pdl', label: '치주인대', fill: '#f7c9a8', d: ROOT_OUTER, stroke: '#e9a87f', strokeWidth: 6 },
  { key: 'cementum', label: '백악질', fill: '#d8c39a', d: ROOT_OUTER },
  { key: 'gingiva', label: '치은', fill: '#f0a6b2', stroke: '#dd8593', strokeWidth: 1, d: GINGIVA },
  { key: 'dentin', label: '상아질', fill: '#f3e4bf', stroke: '#e3cf9e', strokeWidth: 1, d: DENTIN },
  { key: 'enamel', label: '법랑질', fill: '#fbfcf8', stroke: '#dfe3df', strokeWidth: 1.5, d: CROWN_ENAMEL },
  { key: 'pulp', label: '치수', fill: '#e76a64', stroke: '#c94c47', strokeWidth: 1, d: PULP },
]

// 라벨 앵커: [텍스트 x, 텍스트 y, 리더선 끝 x, 리더선 끝 y, 정렬]
const LABELS: Record<string, [number, number, number, number, 'start' | 'end']> = {
  enamel: [232, 70, 150, 80, 'start'],
  dentin: [232, 110, 144, 110, 'start'],
  pulp: [232, 150, 122, 150, 'start'],
  gingiva: [8, 140, 60, 140, 'end'],
  cementum: [232, 220, 140, 215, 'start'],
  pdl: [8, 210, 96, 212, 'end'],
  'alveolar-bone': [8, 270, 60, 270, 'end'],
}

export default function ToothCrossSection({ highlight, onHover }: ToothCrossSectionProps) {
  return (
    <svg viewBox="0 0 240 312" className="h-auto w-full max-w-sm">
      {LAYERS.map((layer) => {
        const active = highlight === layer.key
        const dim = highlight && !active
        const common = {
          opacity: dim ? 0.35 : 1,
          style: { cursor: 'pointer', transition: 'opacity 0.15s' as const },
          onMouseEnter: () => onHover?.(layer.key),
          onMouseLeave: () => onHover?.(null),
        }
        if (layer.shape === 'rects') {
          return (
            <g key={layer.key} {...common}>
              <path d={ALVEOLAR_LEFT} fill={layer.fill} stroke={layer.stroke} strokeWidth={layer.strokeWidth} />
              <path d={ALVEOLAR_RIGHT} fill={layer.fill} stroke={layer.stroke} strokeWidth={layer.strokeWidth} />
            </g>
          )
        }
        return (
          <path
            key={layer.key}
            d={layer.d}
            fill={layer.fill}
            stroke={active ? '#0d9488' : layer.stroke}
            strokeWidth={active ? 3 : layer.strokeWidth}
            {...common}
          />
        )
      })}

      {/* 라벨 + 리더선 */}
      {LAYERS.map((layer) => {
        const anc = LABELS[layer.key]
        if (!anc) return null
        const [tx, ty, lx, ly, align] = anc
        const active = highlight === layer.key
        return (
          <g
            key={`label-${layer.key}`}
            onMouseEnter={() => onHover?.(layer.key)}
            onMouseLeave={() => onHover?.(null)}
            style={{ cursor: 'pointer' }}
          >
            <line
              x1={align === 'start' ? tx - 2 : tx + 2}
              y1={ty}
              x2={lx}
              y2={ly}
              stroke={active ? '#0d9488' : '#94a3b8'}
              strokeWidth={active ? 1.5 : 1}
            />
            <circle cx={lx} cy={ly} r={2.5} fill={active ? '#0d9488' : '#64748b'} />
            <text
              x={tx}
              y={ty}
              textAnchor={align}
              dominantBaseline="central"
              fontSize={12}
              fontWeight={active ? 700 : 500}
              fill={active ? '#0f766e' : '#334155'}
            >
              {layer.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
