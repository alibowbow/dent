import type { ReactElement } from 'react'
import type { FigureKey } from '@/types'
import ToothCrossSection from '@/components/ToothCrossSection'

// ───────────────────────────────────────────────────────────────────────────
// 교재 본문에 삽입되는 교육용 모식도(schematic) 모음.
// 임상 사진 대신 개념 이해를 돕는 단순화된 SVG로 구성한다.
// ───────────────────────────────────────────────────────────────────────────

const INK = '#334155'
const SUB = '#64748b'
const BRAND = '#0d9488'

function Label({ x, y, children, anchor = 'middle', bold }: {
  x: number
  y: number
  children: string
  anchor?: 'start' | 'middle' | 'end'
  bold?: boolean
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={11} fontWeight={bold ? 700 : 500} fill={INK}>
      {children}
    </text>
  )
}

// 단순 치아 실루엣(전치형) path 생성기
function toothPath(cx: number, topY: number, h: number, w: number) {
  const half = w / 2
  return `M ${cx - half} ${topY}
          Q ${cx - half} ${topY - 8} ${cx} ${topY - 8}
          Q ${cx + half} ${topY - 8} ${cx + half} ${topY}
          L ${cx + half * 0.55} ${topY + h * 0.55}
          Q ${cx} ${topY + h} ${cx - half * 0.55} ${topY + h * 0.55} Z`
}

function CariesProgression() {
  const stages = [
    { label: '초기(백색반점)', depth: 0, color: '#e2e8f0' },
    { label: '법랑질 우식', depth: 1, color: '#cbb38a' },
    { label: '상아질 우식', depth: 2, color: '#a9763f' },
    { label: '치수 침범', depth: 3, color: '#b91c1c' },
  ]
  return (
    <svg viewBox="0 0 440 170" className="h-auto w-full">
      {stages.map((s, i) => {
        const cx = 55 + i * 110
        const topY = 30
        return (
          <g key={s.label}>
            <path d={toothPath(cx, topY, 95, 60)} fill="#fbfcf8" stroke="#cbd5e1" strokeWidth={1.5} />
            {/* 치수(중심) */}
            <path
              d={`M ${cx - 6} ${topY + 30} Q ${cx} ${topY + 22} ${cx + 6} ${topY + 30} L ${cx + 4} ${topY + 78} Q ${cx} ${topY + 84} ${cx - 4} ${topY + 78} Z`}
              fill={s.depth >= 3 ? '#fecaca' : '#f1d6c4'}
              opacity={0.8}
            />
            {/* 병소(위에서 침투) */}
            {s.depth === 0 ? (
              <ellipse cx={cx} cy={topY + 6} rx={11} ry={5} fill={s.color} />
            ) : (
              <path
                d={`M ${cx - 13} ${topY} Q ${cx} ${topY - 6} ${cx + 13} ${topY} L ${cx + 5} ${topY + 18 + s.depth * 18} Q ${cx} ${topY + 24 + s.depth * 18} ${cx - 5} ${topY + 18 + s.depth * 18} Z`}
                fill={s.color}
              />
            )}
            <Label x={cx} y={155} bold>{`${i + 1}. ${s.label}`}</Label>
            {i < 3 && (
              <text x={cx + 55} y={topY + 50} textAnchor="middle" fontSize={18} fill={SUB}>
                ›
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

function ToothDevelopment() {
  const stages = [
    { label: '뇌상기 (Bud)', render: (cx: number) => <circle cx={cx} cy={70} r={16} fill="#99f6e4" stroke={BRAND} /> },
    {
      label: '모상기 (Cap)',
      render: (cx: number) => (
        <path d={`M ${cx - 22} 56 Q ${cx} 40 ${cx + 22} 56 Q ${cx + 16} 84 ${cx} 84 Q ${cx - 16} 84 ${cx - 22} 56 Z`} fill="#5eead4" stroke={BRAND} />
      ),
    },
    {
      label: '종상기 (Bell)',
      render: (cx: number) => (
        <path d={`M ${cx - 24} 50 Q ${cx} 44 ${cx + 24} 50 L ${cx + 16} 92 Q ${cx} 100 ${cx - 16} 92 Z`} fill="#2dd4bf" stroke={BRAND} />
      ),
    },
  ]
  return (
    <svg viewBox="0 0 380 150" className="h-auto w-full">
      {/* 구강상피 표시선 */}
      {stages.map((s, i) => {
        const cx = 65 + i * 125
        return (
          <g key={s.label}>
            <line x1={cx - 45} y1={36} x2={cx + 45} y2={36} stroke="#cbd5e1" strokeWidth={2} />
            <text x={cx - 45} y={30} fontSize={9} fill={SUB}>구강상피</text>
            {/* 치판 */}
            <line x1={cx} y1={36} x2={cx} y2={52} stroke={BRAND} strokeWidth={2} />
            {s.render(cx)}
            <Label x={cx} y={125} bold>{s.label}</Label>
            {i < 2 && <text x={cx + 62} y={72} textAnchor="middle" fontSize={18} fill={SUB}>›</text>}
          </g>
        )
      })}
    </svg>
  )
}

function PeriodontiumPocket() {
  const panel = (x0: number, pocket: boolean) => {
    const cej = 60
    const gingivaTop = pocket ? 52 : 44 // 부종으로 약간 상방
    const sulcusBottom = pocket ? 110 : 70
    const boneTop = pocket ? 116 : 74
    return (
      <g>
        {/* 치아 */}
        <rect x={x0 + 38} y={20} width={24} height={140} rx={4} fill="#fbfcf8" stroke="#cbd5e1" />
        {/* 치조골 */}
        <path d={`M ${x0} ${boneTop} L ${x0 + 38} ${boneTop} L ${x0 + 38} 165 L ${x0} 165 Z`} fill="#ead9b0" stroke="#cdb888" />
        <path d={`M ${x0 + 62} ${boneTop} L ${x0 + 100} ${boneTop} L ${x0 + 100} 165 L ${x0 + 62} 165 Z`} fill="#ead9b0" stroke="#cdb888" />
        {/* 치은 */}
        <path d={`M ${x0} ${gingivaTop} L ${x0 + 38} ${gingivaTop} L ${x0 + 38} ${sulcusBottom} L ${x0 + 30} ${boneTop} L ${x0} ${boneTop} Z`} fill="#f0a6b2" stroke="#dd8593" />
        <path d={`M ${x0 + 62} ${gingivaTop} L ${x0 + 100} ${gingivaTop} L ${x0 + 100} ${boneTop} L ${x0 + 70} ${boneTop} L ${x0 + 62} ${sulcusBottom} Z`} fill="#f0a6b2" stroke="#dd8593" />
        {/* CEJ 점선 */}
        <line x1={x0 + 30} y1={cej} x2={x0 + 70} y2={cej} stroke={SUB} strokeWidth={1} strokeDasharray="3 2" />
        {/* 낭/열구 깊이 화살표 */}
        <line x1={x0 + 50} y1={gingivaTop} x2={x0 + 50} y2={sulcusBottom} stroke={pocket ? '#b91c1c' : BRAND} strokeWidth={2} />
        <circle cx={x0 + 50} cy={sulcusBottom} r={2.5} fill={pocket ? '#b91c1c' : BRAND} />
        <Label x={x0 + 50} y={185} bold>{pocket ? '치주염 (치주낭)' : '건강 (열구 1–3mm)'}</Label>
      </g>
    )
  }
  return (
    <svg viewBox="0 0 320 200" className="h-auto w-full">
      {panel(20, false)}
      {panel(200, true)}
    </svg>
  )
}

function AngleClassification() {
  const panel = (x0: number, title: string, offset: number, sub: string) => (
    <g>
      {/* 상악 구치 */}
      <rect x={x0 + 30} y={30} width={26} height={28} rx={3} fill="#99f6e4" stroke={BRAND} />
      <text x={x0 + 43} y={24} textAnchor="middle" fontSize={9} fill={SUB}>상악</text>
      {/* 하악 구치 (offset만큼 근/원심 이동) */}
      <rect x={x0 + 30 + offset} y={66} width={26} height={28} rx={3} fill="#bae6fd" stroke="#0369a1" />
      <text x={x0 + 43 + offset} y={108} textAnchor="middle" fontSize={9} fill={SUB}>하악</text>
      {/* 교두 접촉 표시 */}
      <line x1={x0 + 43} y1={58} x2={x0 + 43 + offset} y2={66} stroke={SUB} strokeWidth={1} strokeDasharray="2 2" />
      <Label x={x0 + 43} y={132} bold>{title}</Label>
      <text x={x0 + 43} y={147} textAnchor="middle" fontSize={9.5} fill={SUB}>{sub}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 360 156" className="h-auto w-full">
      {panel(8, 'I급', 0, '정상 관계')}
      {panel(128, 'II급', 16, '하악 후퇴')}
      {panel(248, 'III급', -16, '하악 전돌')}
    </svg>
  )
}

function BlackClassification() {
  // 구치(좌)·전치(우)에 Class 위치 표시
  return (
    <svg viewBox="0 0 360 200" className="h-auto w-full">
      {/* 구치 */}
      <path d={`M 60 40 Q 90 28 120 40 L 116 120 Q 90 134 64 120 Z`} fill="#fbfcf8" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={90} y={150} textAnchor="middle" fontSize={10} fill={SUB}>구치</text>
      {/* I: 교합면 */}
      <circle cx={90} cy={44} r={6} fill="#0d9488" />
      <Label x={150} y={44} anchor="start">I · 교합면 소와열구</Label>
      {/* II: 인접면(구치) */}
      <circle cx={118} cy={70} r={6} fill="#2563eb" />
      <Label x={150} y={70} anchor="start">II · 구치 인접면</Label>
      {/* V: 치경부(구치) */}
      <circle cx={74} cy={112} r={6} fill="#d97706" />
      <Label x={150} y={112} anchor="start">V · 치경부 1/3</Label>

      {/* 전치 */}
      <path d={`M 250 36 Q 268 30 286 36 L 278 120 Q 268 130 258 120 Z`} fill="#fbfcf8" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={268} y={150} textAnchor="middle" fontSize={10} fill={SUB}>전치</text>
      {/* III: 인접면(전치) */}
      <circle cx={284} cy={70} r={6} fill="#7c3aed" />
      <Label x={150} y={88} anchor="start">III · 전치 인접면(절단연 ✗)</Label>
      {/* IV: 인접면+절단연 */}
      <circle cx={268} cy={40} r={6} fill="#db2777" />
      <Label x={150} y={132} anchor="start">IV · 전치 인접면 + 절단연</Label>
    </svg>
  )
}

function EnamelStructure() {
  return (
    <svg viewBox="0 0 360 180" className="h-auto w-full">
      {/* 법랑질 영역 */}
      <rect x={20} y={20} width={320} height={66} fill="#fbfcf8" stroke="#e2e8f0" />
      <Label x={28} y={16} anchor="start" bold>법랑질 — 법랑소주(enamel rod)</Label>
      {Array.from({ length: 11 }).map((_, i) => (
        <path
          key={i}
          d={`M ${36 + i * 28} 24 q 6 16 0 30 q -6 16 0 28`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
      {/* DEJ */}
      <line x1={20} y1={88} x2={340} y2={88} stroke={BRAND} strokeWidth={2} strokeDasharray="4 3" />
      <text x={344} y={92} textAnchor="end" fontSize={9} fill={BRAND}>DEJ(상아-법랑경계)</text>
      {/* 상아질 영역 */}
      <rect x={20} y={90} width={320} height={70} fill="#f3e4bf" stroke="#e3cf9e" />
      <Label x={28} y={106} anchor="start" bold>상아질 — 상아세관(dentinal tubule)</Label>
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={36 + i * 28} y1={92} x2={36 + i * 28} y2={158} stroke="#d8b878" strokeWidth={2} />
      ))}
      {/* 치수쪽 */}
      <Label x={332} y={172} anchor="end">↓ 치수 방향</Label>
    </svg>
  )
}

function box(x: number, y: number, w: number, h: number, fill: string, stroke: string) {
  return <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={stroke} strokeWidth={1.2} />
}

function CoxPathway() {
  return (
    <svg viewBox="0 0 360 250" className="h-auto w-full">
      {box(120, 8, 120, 26, '#f1f5f9', '#cbd5e1')}
      <Label x={180} y={25} bold>세포막 인지질</Label>
      <line x1={180} y1={34} x2={180} y2={52} stroke={SUB} strokeWidth={1.5} markerEnd="" />
      <text x={186} y={48} fontSize={9} fill={SUB}>인지질분해효소 A₂</text>
      {box(120, 52, 120, 26, '#fef9c3', '#fde047')}
      <Label x={180} y={69} bold>아라키돈산</Label>
      {/* split */}
      <line x1={150} y1={78} x2={95} y2={104} stroke={SUB} strokeWidth={1.5} />
      <line x1={210} y1={78} x2={265} y2={104} stroke={SUB} strokeWidth={1.5} />
      {box(40, 104, 110, 26, '#ccfbf1', '#5eead4')}
      <Label x={95} y={121} bold>COX-1 (항상)</Label>
      {box(210, 104, 110, 26, '#fee2e2', '#fca5a5')}
      <Label x={265} y={121} bold>COX-2 (유도)</Label>
      <line x1={95} y1={130} x2={95} y2={156} stroke={SUB} strokeWidth={1.5} />
      <line x1={265} y1={130} x2={265} y2={156} stroke={SUB} strokeWidth={1.5} />
      {box(28, 156, 134, 40, '#f0fdfa', '#99f6e4')}
      <text x={95} y={172} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={INK}>생리적 PG</text>
      <text x={95} y={187} textAnchor="middle" fontSize={9} fill={SUB}>위점막 보호·신장 혈류</text>
      {box(198, 156, 134, 40, '#fff1f2', '#fecdd3')}
      <text x={265} y={172} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={INK}>염증성 PG</text>
      <text x={265} y={187} textAnchor="middle" fontSize={9} fill={SUB}>통증·발열·염증</text>
      {/* NSAID block */}
      <line x1={70} y1={142} x2={290} y2={142} stroke="#dc2626" strokeWidth={2} strokeDasharray="5 3" />
      <text x={180} y={138} textAnchor="middle" fontSize={10} fontWeight={700} fill="#dc2626">NSAIDs 차단</text>
      <text x={180} y={216} textAnchor="middle" fontSize={9.5} fill={SUB}>비선택적 NSAID는 COX-1까지 억제 → 위장·신장 부작용</text>
      <text x={180} y={232} textAnchor="middle" fontSize={9.5} fill={SUB}>COX-2 선택적 억제제는 위장장애↓ (심혈관 위험 주의)</text>
    </svg>
  )
}

function IntraoralProjection() {
  const panel = (x0: number, title: string, bisect: boolean) => {
    // 치아(삼각형), 필름(선), 중심선(화살표)
    const apex = [x0 + 70, 36]
    const baseL = [x0 + 48, 108]
    const baseR = [x0 + 92, 108]
    return (
      <g>
        <Label x={x0 + 70} y={20} bold>{title}</Label>
        {/* 치아 */}
        <path d={`M ${apex[0]} ${apex[1]} L ${baseR[0]} ${baseR[1]} L ${baseL[0]} ${baseL[1]} Z`} fill="#fbfcf8" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={x0 + 70} y={100} textAnchor="middle" fontSize={8} fill={SUB}>치아</text>
        {bisect ? (
          <>
            {/* 필름: 치아 장축과 각을 이룸 */}
            <line x1={x0 + 30} y1={116} x2={x0 + 96} y2={70} stroke="#0369a1" strokeWidth={3} />
            <text x={x0 + 26} y={120} textAnchor="end" fontSize={8} fill="#0369a1">필름</text>
            {/* 이등분선 */}
            <line x1={x0 + 70} y1={36} x2={x0 + 50} y2={120} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 2" />
            <text x={x0 + 40} y={132} textAnchor="middle" fontSize={7.5} fill={SUB}>이등분선</text>
            {/* 중심선 ⟂ 이등분선 */}
            <line x1={x0 + 8} y1={44} x2={x0 + 60} y2={78} stroke="#dc2626" strokeWidth={2} markerEnd="url(#arrow)" />
          </>
        ) : (
          <>
            {/* 필름: 치아 장축과 평행(수직 배치) */}
            <line x1={x0 + 96} y1={32} x2={x0 + 96} y2={112} stroke="#0369a1" strokeWidth={3} />
            <text x={x0 + 100} y={112} fontSize={8} fill="#0369a1">필름</text>
            {/* 중심선 ⟂ 치아·필름(수평) */}
            <line x1={x0 + 8} y1={72} x2={x0 + 88} y2={72} stroke="#dc2626" strokeWidth={2} markerEnd="url(#arrow)" />
          </>
        )}
        <text x={x0 + 14} y={64} fontSize={8} fill="#dc2626">중심선</text>
      </g>
    )
  }
  return (
    <svg viewBox="0 0 340 140" className="h-auto w-full">
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#dc2626" />
        </marker>
      </defs>
      {panel(0, '평행촬영법', false)}
      {panel(170, '등각촬영법', true)}
    </svg>
  )
}

function TmjDisc() {
  const panel = (x0: number, title: string, reduced: boolean) => (
    <g>
      <Label x={x0 + 75} y={18} bold>{title}</Label>
      {/* 측두골 관절융기 */}
      <path d={`M ${x0 + 20} 40 Q ${x0 + 70} 38 ${x0 + 90} 64 Q ${x0 + 110} 86 ${x0 + 140} 84`} fill="none" stroke="#cdb888" strokeWidth={6} strokeLinecap="round" />
      <text x={x0 + 30} y={36} fontSize={8} fill={SUB}>관절융기</text>
      {/* 과두 */}
      <circle cx={x0 + 78} cy={104} r={22} fill="#fbfcf8" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={x0 + 78} y={107} textAnchor="middle" fontSize={8} fill={SUB}>과두</text>
      {/* 관절원판 */}
      {reduced ? (
        <ellipse cx={x0 + 78} cy={80} rx={20} ry={7} fill="#f0a6b2" stroke="#dd8593" />
      ) : (
        <ellipse cx={x0 + 52} cy={86} rx={16} ry={7} fill="#f0a6b2" stroke="#dd8593" transform={`rotate(-30 ${x0 + 52} 86)`} />
      )}
      <text x={x0 + 75} y={138} textAnchor="middle" fontSize={8.5} fill={SUB}>
        {reduced ? '개구 시 원판이 과두 위로 정복' : '개구해도 원판이 전방에 잔류'}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full">
      {panel(0, '정복성 변위', true)}
      {panel(165, '비정복성 변위', false)}
    </svg>
  )
}

function RadiationEffects() {
  // x: 선량, y: 영향 — 결정적(역치 후 급증) vs 확률적(역치 없이 선형)
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full">
      {/* 축 */}
      <line x1={40} y1={160} x2={320} y2={160} stroke={SUB} strokeWidth={1.5} />
      <line x1={40} y1={20} x2={40} y2={160} stroke={SUB} strokeWidth={1.5} />
      <text x={180} y={184} textAnchor="middle" fontSize={10} fill={INK}>선량(dose) →</text>
      <text x={16} y={90} fontSize={10} fill={INK} transform="rotate(-90 16 90)">영향 →</text>
      {/* 확률적: 원점에서 선형(역치 없음) */}
      <line x1={40} y1={160} x2={300} y2={48} stroke="#dc2626" strokeWidth={2.5} />
      <text x={250} y={50} fontSize={10} fontWeight={700} fill="#dc2626">확률적</text>
      <text x={196} y={150} fontSize={8.5} fill="#dc2626">역치 없음 · 암·유전</text>
      {/* 결정적: 역치 후 급증 */}
      <path d="M 40 160 L 150 160 Q 175 160 185 120 T 250 40" fill="none" stroke="#0d9488" strokeWidth={2.5} />
      <line x1={150} y1={160} x2={150} y2={168} stroke="#0d9488" strokeWidth={1} />
      <text x={150} y={178} textAnchor="middle" fontSize={8.5} fill="#0d9488">역치</text>
      <text x={250} y={34} fontSize={10} fontWeight={700} fill="#0d9488">결정적</text>
      <text x={196} y={92} fontSize={8.5} fill="#0d9488">역치 후 중증도↑</text>
    </svg>
  )
}

const REGISTRY: Record<FigureKey, () => ReactElement> = {
  'tooth-cross-section': () => <ToothCrossSection />,
  'tooth-development': ToothDevelopment,
  'caries-progression': CariesProgression,
  'periodontium-pocket': PeriodontiumPocket,
  'angle-classification': AngleClassification,
  'black-classification': BlackClassification,
  'enamel-structure': EnamelStructure,
  'cox-pathway': CoxPathway,
  'intraoral-projection': IntraoralProjection,
  'tmj-disc': TmjDisc,
  'radiation-effects': RadiationEffects,
}

export default function Figure({ figure }: { figure: FigureKey }) {
  const Comp = REGISTRY[figure]
  if (!Comp) return null
  return (
    <div className="flex justify-center">
      <Comp />
    </div>
  )
}
