import type { Arch, Dentition, Quadrant, Side, Tooth, ToothType, SurfaceKey } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치아 데이터 — 영구치 32개 + 유치 20개를 체계적으로 생성한다.
// 위치별/악궁별 해부 정보를 표로 정의하고 생성기로 조합하여 오류 가능성을 줄인다.
// ───────────────────────────────────────────────────────────────────────────

interface ArchSpec {
  roots: number
  rootNames?: string[]
  cusps: number
  canals?: string
  eruption: string
  rootCompletion?: string
  notes?: string
}

interface PositionSpec {
  type: ToothType
  subtypeKo: string
  subtypeEn: string
  hanja?: string
  maxillary: ArchSpec
  mandibular: ArchSpec
}

// 영구치 위치별 정의 (1: 정중선에 가장 가까움 → 8: 제3대구치)
const PERMANENT_POSITIONS: Record<number, PositionSpec> = {
  1: {
    type: 'incisor',
    subtypeKo: '중절치',
    subtypeEn: 'Central Incisor',
    hanja: '中切齒',
    maxillary: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 0,
      canals: '단근관 1개',
      eruption: '7–8세',
      rootCompletion: '10세경',
      notes: '치관 폭이 가장 넓은 전치. 절단연(incisal edge)과 맹출 직후 mamelon이 관찰된다.',
    },
    mandibular: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 0,
      canals: '단근관 1개(드물게 2근관)',
      eruption: '6–7세',
      rootCompletion: '9세경',
      notes: '구강 내에서 가장 작은 치아. 좌우 대칭이 강해 측절치와 감별이 어렵다.',
    },
  },
  2: {
    type: 'incisor',
    subtypeKo: '측절치',
    subtypeEn: 'Lateral Incisor',
    hanja: '側切齒',
    maxillary: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 0,
      canals: '단근관 1개',
      eruption: '8–9세',
      rootCompletion: '11세경',
      notes: '선천적 결손과 왜소치(peg lateral) 호발 부위. 설면 와(lingual pit) 우식 주의.',
    },
    mandibular: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 0,
      canals: '단근관 1개',
      eruption: '7–8세',
      rootCompletion: '10세경',
      notes: '중절치보다 약간 크며 원심으로 약간 회전된 형태.',
    },
  },
  3: {
    type: 'canine',
    subtypeKo: '견치',
    subtypeEn: 'Canine',
    hanja: '犬齒',
    maxillary: {
      roots: 1,
      rootNames: ['단근(최장)'],
      cusps: 1,
      canals: '단근관 1개',
      eruption: '11–12세',
      rootCompletion: '13–15세',
      notes: '구강 내 가장 긴 치아. 견치 유도(canine guidance)의 핵심이며 매복 빈도가 높다.',
    },
    mandibular: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 1,
      canals: '단근관 1개(드물게 2근관)',
      eruption: '9–10세',
      rootCompletion: '12–14세',
      notes: '상악 견치보다 첨두가 덜 발달하고 근심연이 거의 수직이다.',
    },
  },
  4: {
    type: 'premolar',
    subtypeKo: '제1소구치',
    subtypeEn: 'First Premolar',
    hanja: '第一小臼齒',
    maxillary: {
      roots: 2,
      rootNames: ['협측근', '구개측근'],
      cusps: 2,
      canals: '2근관 흔함',
      eruption: '10–11세',
      rootCompletion: '12–13세',
      notes: '협·구개 2교두. 치근이 2개로 분지되는 빈도가 높다(교정 발치 1순위).',
    },
    mandibular: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 2,
      canals: '단근관 1개',
      eruption: '10–12세',
      rootCompletion: '12–13세',
      notes: '협측 교두가 크고 설측 교두는 작다. 횡주융선(transverse ridge) 관찰.',
    },
  },
  5: {
    type: 'premolar',
    subtypeKo: '제2소구치',
    subtypeEn: 'Second Premolar',
    hanja: '第二小臼齒',
    maxillary: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 2,
      canals: '단근관 1개',
      eruption: '10–12세',
      rootCompletion: '12–14세',
      notes: '제1소구치와 유사하나 협·구개 교두 크기가 더 균등하다.',
    },
    mandibular: {
      roots: 1,
      rootNames: ['단근'],
      cusps: 2,
      canals: '단근관 1개',
      eruption: '11–12세',
      rootCompletion: '13–14세',
      notes: '설측 교두가 1개(2교두형) 또는 2개(3교두 Y형)로 변이가 있다.',
    },
  },
  6: {
    type: 'molar',
    subtypeKo: '제1대구치',
    subtypeEn: 'First Molar',
    hanja: '第一大臼齒',
    maxillary: {
      roots: 3,
      rootNames: ['근심협측근', '원심협측근', '구개근'],
      cusps: 4,
      canals: '3–4근관 (MB2 빈발)',
      eruption: '6–7세',
      rootCompletion: '9–10세',
      notes: '최초로 맹출하는 영구치("6세 구치"). 근심설측 교두에 Carabelli 결절이 흔하다.',
    },
    mandibular: {
      roots: 2,
      rootNames: ['근심근', '원심근'],
      cusps: 5,
      canals: '3–4근관',
      eruption: '6–7세',
      rootCompletion: '9–10세',
      notes: '교두 5개(협측3·설측2). 하악에서 가장 큰 치아이며 우식 호발 부위.',
    },
  },
  7: {
    type: 'molar',
    subtypeKo: '제2대구치',
    subtypeEn: 'Second Molar',
    hanja: '第二大臼齒',
    maxillary: {
      roots: 3,
      rootNames: ['근심협측근', '원심협측근', '구개근'],
      cusps: 4,
      canals: '3–4근관',
      eruption: '12–13세',
      rootCompletion: '14–16세',
      notes: '제1대구치와 유사하나 치관이 작고 원심협측 교두가 퇴화 경향.',
    },
    mandibular: {
      roots: 2,
      rootNames: ['근심근', '원심근'],
      cusps: 4,
      canals: '3–4근관',
      eruption: '11–13세',
      rootCompletion: '14–15세',
      notes: '교두 4개의 +(십자)형 교합면. 제1대구치보다 작다.',
    },
  },
  8: {
    type: 'molar',
    subtypeKo: '제3대구치',
    subtypeEn: 'Third Molar',
    hanja: '第三大臼齒',
    maxillary: {
      roots: 3,
      rootNames: ['치근 유합 흔함'],
      cusps: 3,
      canals: '변이 큼(1–4근관)',
      eruption: '17–21세',
      notes: '형태 변이가 가장 크다("사랑니"). 매복·과맹출 빈번.',
    },
    mandibular: {
      roots: 2,
      rootNames: ['치근 유합/만곡 흔함'],
      cusps: 4,
      canals: '변이 큼',
      eruption: '17–21세',
      notes: '수평·근심 매복 호발로 예방적 발치 적응증이 많다.',
    },
  },
}

// 유치 위치별 정의 (1: 유중절치 → 5: 제2유구치)
const PRIMARY_POSITIONS: Record<number, PositionSpec> = {
  1: {
    type: 'incisor',
    subtypeKo: '유중절치',
    subtypeEn: 'Primary Central Incisor',
    hanja: '乳中切齒',
    maxillary: {
      roots: 1,
      cusps: 0,
      eruption: '8–12개월',
      notes: '법랑질이 얇고 치수강이 상대적으로 커 우식 진행이 빠르다.',
    },
    mandibular: {
      roots: 1,
      cusps: 0,
      eruption: '6–10개월',
      notes: '가장 먼저 맹출하는 치아. 탈락은 6–7세경.',
    },
  },
  2: {
    type: 'incisor',
    subtypeKo: '유측절치',
    subtypeEn: 'Primary Lateral Incisor',
    hanja: '乳側切齒',
    maxillary: {
      roots: 1,
      cusps: 0,
      eruption: '9–13개월',
      notes: '상악 유전치는 우유병 우식(nursing caries) 호발 부위.',
    },
    mandibular: {
      roots: 1,
      cusps: 0,
      eruption: '10–16개월',
      notes: '탈락 7–8세경.',
    },
  },
  3: {
    type: 'canine',
    subtypeKo: '유견치',
    subtypeEn: 'Primary Canine',
    hanja: '乳犬齒',
    maxillary: {
      roots: 1,
      cusps: 1,
      eruption: '16–22개월',
      notes: '탈락 10–12세경. 영구 견치 맹출 공간 유지에 중요.',
    },
    mandibular: {
      roots: 1,
      cusps: 1,
      eruption: '17–23개월',
      notes: '조기 상실 시 정중선 변위 주의.',
    },
  },
  4: {
    type: 'molar',
    subtypeKo: '제1유구치',
    subtypeEn: 'Primary First Molar',
    hanja: '第一乳臼齒',
    maxillary: {
      roots: 3,
      rootNames: ['근심협측근', '원심협측근', '구개근'],
      cusps: 4,
      eruption: '13–19개월',
      notes: '독특한 치관 형태(영구치와 닮지 않음). 공간 유지가 중요.',
    },
    mandibular: {
      roots: 2,
      rootNames: ['근심근', '원심근'],
      cusps: 4,
      eruption: '14–18개월',
      notes: '탈락 9–11세경. 하방에 제1소구치 치배 존재.',
    },
  },
  5: {
    type: 'molar',
    subtypeKo: '제2유구치',
    subtypeEn: 'Primary Second Molar',
    hanja: '第二乳臼齒',
    maxillary: {
      roots: 3,
      rootNames: ['근심협측근', '원심협측근', '구개근'],
      cusps: 4,
      eruption: '25–33개월',
      notes: '영구 제1대구치 맹출 유도. "leeway space" 형성에 기여.',
    },
    mandibular: {
      roots: 2,
      rootNames: ['근심근', '원심근'],
      cusps: 5,
      eruption: '23–31개월',
      notes: '영구 제1대구치와 형태가 유사하다. 탈락 10–12세경.',
    },
  },
}

// FDI → Universal 매핑 (영구치)
const FDI_TO_UNIVERSAL_PERMANENT: Record<string, string> = {
  '18': '1', '17': '2', '16': '3', '15': '4', '14': '5', '13': '6', '12': '7', '11': '8',
  '21': '9', '22': '10', '23': '11', '24': '12', '25': '13', '26': '14', '27': '15', '28': '16',
  '38': '17', '37': '18', '36': '19', '35': '20', '34': '21', '33': '22', '32': '23', '31': '24',
  '41': '25', '42': '26', '43': '27', '44': '28', '45': '29', '46': '30', '47': '31', '48': '32',
}

// FDI → Universal 매핑 (유치, 문자 A–T)
const FDI_TO_UNIVERSAL_PRIMARY: Record<string, string> = {
  '55': 'A', '54': 'B', '53': 'C', '52': 'D', '51': 'E',
  '61': 'F', '62': 'G', '63': 'H', '64': 'I', '65': 'J',
  '75': 'K', '74': 'L', '73': 'M', '72': 'N', '71': 'O',
  '81': 'P', '82': 'Q', '83': 'R', '84': 'S', '85': 'T',
}

// FDI 사분악 코드
const QUADRANTS: Record<Dentition, { code: string; quadrant: Quadrant; arch: Arch; side: Side }[]> = {
  permanent: [
    { code: '1', quadrant: 'UR', arch: 'maxillary', side: 'right' },
    { code: '2', quadrant: 'UL', arch: 'maxillary', side: 'left' },
    { code: '3', quadrant: 'LL', arch: 'mandibular', side: 'left' },
    { code: '4', quadrant: 'LR', arch: 'mandibular', side: 'right' },
  ],
  primary: [
    { code: '5', quadrant: 'UR', arch: 'maxillary', side: 'right' },
    { code: '6', quadrant: 'UL', arch: 'maxillary', side: 'left' },
    { code: '7', quadrant: 'LL', arch: 'mandibular', side: 'left' },
    { code: '8', quadrant: 'LR', arch: 'mandibular', side: 'right' },
  ],
}

const ARCH_KO: Record<Arch, string> = { maxillary: '상악', mandibular: '하악' }
const ARCH_EN: Record<Arch, string> = { maxillary: 'Maxillary', mandibular: 'Mandibular' }
const SIDE_KO: Record<Side, string> = { right: '우측', left: '좌측' }
const SIDE_EN: Record<Side, string> = { right: 'Right', left: 'Left' }
const PALMER_PRIMARY = ['', 'A', 'B', 'C', 'D', 'E']

function surfacesFor(type: ToothType, arch: Arch): SurfaceKey[] {
  const isAnterior = type === 'incisor' || type === 'canine'
  const tongueSide: SurfaceKey = arch === 'maxillary' ? 'palatal' : 'lingual'
  if (isAnterior) {
    return ['mesial', 'distal', 'labial', tongueSide, 'incisal']
  }
  return ['mesial', 'distal', 'buccal', tongueSide, 'occlusal']
}

function buildDentition(dentition: Dentition): Tooth[] {
  const positions = dentition === 'permanent' ? PERMANENT_POSITIONS : PRIMARY_POSITIONS
  const maxPos = dentition === 'permanent' ? 8 : 5
  const universalMap = dentition === 'permanent' ? FDI_TO_UNIVERSAL_PERMANENT : FDI_TO_UNIVERSAL_PRIMARY
  const teeth: Tooth[] = []

  for (const q of QUADRANTS[dentition]) {
    for (let pos = 1; pos <= maxPos; pos++) {
      const spec = positions[pos]
      const archSpec = q.arch === 'maxillary' ? spec.maxillary : spec.mandibular
      const fdi = `${q.code}${pos}`
      teeth.push({
        fdi,
        universal: universalMap[fdi],
        palmer: dentition === 'permanent' ? String(pos) : PALMER_PRIMARY[pos],
        quadrant: q.quadrant,
        arch: q.arch,
        side: q.side,
        position: pos,
        type: spec.type,
        subtype: spec.subtypeKo,
        nameKo: `${ARCH_KO[q.arch]} ${SIDE_KO[q.side]} ${spec.subtypeKo}`,
        nameEn: `${ARCH_EN[q.arch]} ${SIDE_EN[q.side]} ${spec.subtypeEn}`,
        hanja: spec.hanja,
        dentition,
        roots: archSpec.roots,
        rootNames: archSpec.rootNames,
        cusps: archSpec.cusps,
        canals: archSpec.canals,
        surfaces: surfacesFor(spec.type, q.arch),
        eruption: archSpec.eruption,
        rootCompletion: archSpec.rootCompletion,
        notes: archSpec.notes,
      })
    }
  }
  return teeth
}

export const PERMANENT_TEETH: Tooth[] = buildDentition('permanent')
export const PRIMARY_TEETH: Tooth[] = buildDentition('primary')
export const ALL_TEETH: Tooth[] = [...PERMANENT_TEETH, ...PRIMARY_TEETH]

const TEETH_BY_FDI: Record<string, Tooth> = Object.fromEntries(ALL_TEETH.map((t) => [t.fdi, t]))

export function getToothByFdi(fdi: string): Tooth | undefined {
  return TEETH_BY_FDI[fdi]
}

export function teethByDentition(dentition: Dentition): Tooth[] {
  return dentition === 'permanent' ? PERMANENT_TEETH : PRIMARY_TEETH
}

/**
 * 치식도(odontogram) 표시 순서.
 * 술자가 환자를 마주본 시점 기준 — 환자의 우측이 화면 좌측에 온다.
 * 각 악궁을 좌우 절반으로 나누어 반환한다.
 */
export function odontogramRows(dentition: Dentition): {
  upper: { right: string[]; left: string[] }
  lower: { right: string[]; left: string[] }
} {
  if (dentition === 'permanent') {
    return {
      upper: {
        right: ['18', '17', '16', '15', '14', '13', '12', '11'],
        left: ['21', '22', '23', '24', '25', '26', '27', '28'],
      },
      lower: {
        right: ['48', '47', '46', '45', '44', '43', '42', '41'],
        left: ['31', '32', '33', '34', '35', '36', '37', '38'],
      },
    }
  }
  return {
    upper: {
      right: ['55', '54', '53', '52', '51'],
      left: ['61', '62', '63', '64', '65'],
    },
    lower: {
      right: ['85', '84', '83', '82', '81'],
      left: ['71', '72', '73', '74', '75'],
    },
  }
}

export const TOOTH_TYPE_LABELS: Record<ToothType, { ko: string; en: string }> = {
  incisor: { ko: '절치', en: 'Incisor' },
  canine: { ko: '견치', en: 'Canine' },
  premolar: { ko: '소구치', en: 'Premolar' },
  molar: { ko: '대구치', en: 'Molar' },
}
