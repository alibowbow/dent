import type { SurfaceDef, ToothStructure, ToothType } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치아 해부학 — 치면(surface), 치아 구조(조직), 치주조직, 치아 종류
// ───────────────────────────────────────────────────────────────────────────

export const SURFACES: SurfaceDef[] = [
  {
    key: 'mesial',
    nameKo: '근심면',
    nameEn: 'Mesial',
    hanja: '近心面',
    description: '정중선(midline)에 가까운 쪽의 인접면. 인접치와 접촉한다.',
    appliesTo: ['anterior', 'posterior'],
  },
  {
    key: 'distal',
    nameKo: '원심면',
    nameEn: 'Distal',
    hanja: '遠心面',
    description: '정중선에서 먼 쪽의 인접면. 인접치와 접촉한다.',
    appliesTo: ['anterior', 'posterior'],
  },
  {
    key: 'labial',
    nameKo: '순면',
    nameEn: 'Labial',
    hanja: '脣面',
    description: '전치부에서 입술(lip)을 향하는 바깥 면.',
    appliesTo: ['anterior'],
  },
  {
    key: 'buccal',
    nameKo: '협면',
    nameEn: 'Buccal',
    hanja: '頰面',
    description: '구치부에서 뺨(cheek)을 향하는 바깥 면.',
    appliesTo: ['posterior'],
  },
  {
    key: 'lingual',
    nameKo: '설면',
    nameEn: 'Lingual',
    hanja: '舌面',
    description: '혀(tongue)를 향하는 면. 주로 하악에서 사용한다.',
    appliesTo: ['anterior', 'posterior'],
  },
  {
    key: 'palatal',
    nameKo: '구개면',
    nameEn: 'Palatal',
    hanja: '口蓋面',
    description: '상악에서 구개(palate)를 향하는 안쪽 면. 상악의 설면에 해당한다.',
    appliesTo: ['anterior', 'posterior'],
  },
  {
    key: 'occlusal',
    nameKo: '교합면',
    nameEn: 'Occlusal',
    hanja: '咬合面',
    description: '구치부에서 대합치와 맞닿아 씹는 면. 교두와 열구로 구성된다.',
    appliesTo: ['posterior'],
  },
  {
    key: 'incisal',
    nameKo: '절단연',
    nameEn: 'Incisal',
    hanja: '切端',
    description: '전치부의 음식을 끊는 모서리(절단 모서리).',
    appliesTo: ['anterior'],
  },
]

export const STRUCTURES: ToothStructure[] = [
  {
    key: 'enamel',
    nameKo: '법랑질',
    nameEn: 'Enamel',
    hanja: '琺瑯質',
    region: 'crown',
    description: '치관 표면을 덮는 인체에서 가장 단단한 조직.',
    details: [
      '약 96%가 무기질(하이드록시아파타이트)로 구성되어 가장 단단하다.',
      '법랑모세포(ameloblast)가 형성하며, 형성 후에는 세포가 소실되어 재생되지 않는다.',
      '신경·혈관이 없어 통증을 느끼지 못한다(무세포·무혈관).',
      '산(pH 5.5 이하)에 의해 탈회되며 이것이 우식의 시작점이다.',
    ],
  },
  {
    key: 'dentin',
    nameKo: '상아질',
    nameEn: 'Dentin',
    hanja: '象牙質',
    region: 'both',
    description: '치아 부피의 대부분을 차지하는 황백색의 석회화 조직.',
    details: [
      '약 70% 무기질로 법랑질보다 무르고 탄력이 있다.',
      '상아모세포(odontoblast)가 평생에 걸쳐 형성한다.',
      '상아세관(dentinal tubule)을 통해 자극이 전달되어 시리거나 아플 수 있다.',
      '1차·2차·3차(반응성) 상아질로 구분되며 자극에 반응해 추가 형성된다.',
    ],
  },
  {
    key: 'pulp',
    nameKo: '치수',
    nameEn: 'Pulp',
    hanja: '齒髓',
    region: 'both',
    description: '치아 중심의 연조직으로 신경·혈관·결합조직을 포함한다.',
    details: [
      '치수강(pulp chamber)과 근관(root canal)에 위치한다.',
      '신경·혈관·림프관·상아모세포를 포함해 치아에 영양과 감각을 공급한다.',
      '염증이 진행되면 치수염 → 치수괴사로 이어지며 근관치료의 대상이 된다.',
      '나이가 들수록 2차 상아질 침착으로 치수강이 좁아진다.',
    ],
  },
  {
    key: 'cementum',
    nameKo: '백악질',
    nameEn: 'Cementum',
    hanja: '白堊質',
    region: 'root',
    description: '치근 표면을 덮으며 치주인대가 부착되는 석회화 조직.',
    details: [
      '약 45–50% 무기질로 골과 유사하나 혈관이 없다.',
      '치주인대의 Sharpey 섬유가 매립되어 치아를 치조골에 고정한다.',
      '평생 천천히 형성되어 치근단부에서 두꺼워진다(과백악질증 가능).',
      '법랑질과 만나는 백악-법랑 경계(CEJ)는 치주 평가의 기준선이다.',
    ],
  },
  {
    key: 'gingiva',
    nameKo: '치은',
    nameEn: 'Gingiva',
    region: 'periodontium',
    description: '치아 경부와 치조골을 덮는 잇몸 점막.',
    details: [
      '유리치은(free gingiva)·부착치은(attached gingiva)·치간유두로 구성된다.',
      '치은열구(gingival sulcus)의 정상 깊이는 1–3mm이다.',
      '건강한 치은은 산호색(coral pink)이며 점몰(stippling)이 관찰된다.',
      '염증 시 발적·부종·출혈이 나타난다(치은염).',
    ],
  },
  {
    key: 'pdl',
    nameKo: '치주인대',
    nameEn: 'Periodontal Ligament (PDL)',
    region: 'periodontium',
    description: '백악질과 치조골을 연결하는 섬유성 결합조직.',
    details: [
      '두께 0.15–0.38mm의 교원섬유 다발로 치아를 매달아 고정한다.',
      '저작압을 흡수·분산하는 완충(shock absorber) 기능을 한다.',
      '고유수용감각(proprioception)으로 교합력을 인지한다.',
      '염증·외상 시 폭이 넓어져 동요도(mobility)가 증가한다.',
    ],
  },
  {
    key: 'alveolar-bone',
    nameKo: '치조골',
    nameEn: 'Alveolar Bone',
    hanja: '齒槽骨',
    region: 'periodontium',
    description: '치아를 수용하는 치조와(socket)를 형성하는 골조직.',
    details: [
      '고유치조골(lamina dura)과 지지치조골로 구성된다.',
      '치아가 상실되면 흡수되어 높이·폭이 감소한다.',
      '치주염에서 골소실 양상(수평형·수직형)이 예후를 결정한다.',
      '교정력·교합력에 반응해 재형성(remodeling)된다.',
    ],
  },
]

export interface ToothTypeInfo {
  type: ToothType
  nameKo: string
  nameEn: string
  countPermanent: string
  countPrimary: string
  function: string
  features: string[]
}

export const TOOTH_TYPE_INFO: ToothTypeInfo[] = [
  {
    type: 'incisor',
    nameKo: '절치(앞니)',
    nameEn: 'Incisor',
    countPermanent: '8개 (악궁당 4개)',
    countPrimary: '8개 (악궁당 4개)',
    function: '음식을 끊고(cutting) 발음·심미를 담당한다.',
    features: [
      '편평한 끌(chisel) 모양의 절단연을 가진다.',
      '단근(1개 치근)이며 치관은 근원심으로 좁다.',
      '중절치·측절치로 구분되며 상악 중절치가 가장 크다.',
    ],
  },
  {
    type: 'canine',
    nameKo: '견치(송곳니)',
    nameEn: 'Canine',
    countPermanent: '4개 (악궁당 2개)',
    countPrimary: '4개 (악궁당 2개)',
    function: '음식을 찢고(tearing) 측방운동 시 교합을 유도한다.',
    features: [
      '뾰족한 1개의 첨두(cusp tip)를 가진다.',
      '구강에서 가장 긴 치근으로 안정성이 높다.',
      '견치 유도(canine guidance) 교합의 핵심이며 매복이 잦다.',
    ],
  },
  {
    type: 'premolar',
    nameKo: '소구치(작은어금니)',
    nameEn: 'Premolar',
    countPermanent: '8개 (악궁당 4개)',
    countPrimary: '없음 (유치에는 소구치가 없다)',
    function: '음식을 부수고(crushing) 갈기를 보조한다.',
    features: [
      '대개 2개의 교두(협·설)를 가진다(이첨치, bicuspid).',
      '제1·제2소구치로 구분되며 상악 제1소구치는 치근이 2개인 경우가 많다.',
      '유구치가 빠진 자리에 맹출하는 계승치이다.',
    ],
  },
  {
    type: 'molar',
    nameKo: '대구치(큰어금니)',
    nameEn: 'Molar',
    countPermanent: '12개 (악궁당 6개)',
    countPrimary: '8개 (악궁당 4개, 유구치)',
    function: '음식을 갈고(grinding) 저작의 대부분을 담당한다.',
    features: [
      '4–5개의 교두와 넓은 교합면을 가진다.',
      '상악은 3치근, 하악은 2치근이 전형적이다.',
      '제1대구치가 가장 먼저 맹출하며 저작의 중심이 된다.',
    ],
  },
]

export interface DentitionOverview {
  dentition: 'permanent' | 'primary'
  nameKo: string
  nameEn: string
  total: number
  formula: string
  composition: { label: string; count: number }[]
  eruptionPeriod: string
  notes: string[]
}

export const DENTITION_OVERVIEW: DentitionOverview[] = [
  {
    dentition: 'primary',
    nameKo: '유치 (젖니)',
    nameEn: 'Primary / Deciduous Dentition',
    total: 20,
    formula: '2-1-0-2 (악궁 1/2당: 절치2·견치1·소구치0·대구치2)',
    composition: [
      { label: '절치', count: 8 },
      { label: '견치', count: 4 },
      { label: '유구치', count: 8 },
    ],
    eruptionPeriod: '생후 6개월 ~ 약 30개월에 맹출, 6–12세에 영구치로 교환',
    notes: [
      '소구치가 없으며 총 20개이다.',
      '법랑질·상아질이 얇고 치수강이 커 우식 진행이 빠르다.',
      '공간 유지자(space maintainer) 역할로 영구치 배열에 중요하다.',
    ],
  },
  {
    dentition: 'permanent',
    nameKo: '영구치 (간니)',
    nameEn: 'Permanent Dentition',
    total: 32,
    formula: '2-1-2-3 (악궁 1/2당: 절치2·견치1·소구치2·대구치3)',
    composition: [
      { label: '절치', count: 8 },
      { label: '견치', count: 4 },
      { label: '소구치', count: 8 },
      { label: '대구치', count: 12 },
    ],
    eruptionPeriod: '6세(제1대구치) ~ 21세(제3대구치)에 걸쳐 맹출',
    notes: [
      '제3대구치를 제외하면 28개이다.',
      '제1대구치가 6세경 가장 먼저 맹출하여 교합의 기준이 된다.',
      '한 번 상실되면 재생되지 않으므로 보존이 중요하다.',
    ],
  },
]
