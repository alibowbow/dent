// ───────────────────────────────────────────────────────────────────────────
// 치의학 도메인 핵심 타입 정의
// ───────────────────────────────────────────────────────────────────────────

/** 치열: 영구치(permanent) / 유치(primary, 乳齒) */
export type Dentition = 'permanent' | 'primary'

/** 사분악(quadrant): 상악우(UR) · 상악좌(UL) · 하악좌(LL) · 하악우(LR) */
export type Quadrant = 'UR' | 'UL' | 'LL' | 'LR'

/** 악궁: 상악(maxillary) / 하악(mandibular) */
export type Arch = 'maxillary' | 'mandibular'

/** 좌우 */
export type Side = 'right' | 'left'

/** 치아 종류 */
export type ToothType = 'incisor' | 'canine' | 'premolar' | 'molar'

/** 치면(surface) 키 */
export type SurfaceKey =
  | 'mesial'
  | 'distal'
  | 'buccal'
  | 'labial'
  | 'lingual'
  | 'palatal'
  | 'occlusal'
  | 'incisal'

/** 개별 치아 정의 */
export interface Tooth {
  /** FDI(ISO 3950) 두 자리 표기, 예: "11" */
  fdi: string
  /** Universal Numbering System (영구치 1–32, 유치 A–T) */
  universal: string
  /** Palmer 표기의 숫자/문자 (영구치 1–8, 유치 A–E) */
  palmer: string
  quadrant: Quadrant
  arch: Arch
  side: Side
  /** 정중선에서의 위치 (영구치 1–8, 유치 1–5) */
  position: number
  type: ToothType
  /** 세부 명칭(한글), 예: "중절치" */
  subtype: string
  /** 전체 한글 명칭, 예: "상악 우측 중절치" */
  nameKo: string
  /** 영문 명칭, 예: "Maxillary Right Central Incisor" */
  nameEn: string
  /** 한자 표기 */
  hanja?: string
  dentition: Dentition
  /** 평균 치근 수 */
  roots: number
  /** 치근 명칭 */
  rootNames?: string[]
  /** 평균 교두(cusp) 수 */
  cusps: number
  /** 근관(root canal) 정보 */
  canals?: string
  /** 해당 치아에 존재하는 치면 */
  surfaces: SurfaceKey[]
  /** 맹출 시기 */
  eruption: string
  /** 치근 완성 시기 */
  rootCompletion?: string
  /** 특이사항 */
  notes?: string
}

/** 치식도(odontogram)에서 치아에 표시 가능한 임상 상태 */
export interface ToothCondition {
  key: string
  label: string
  shortLabel: string
  description: string
  /** 표시 색상(hex) */
  color: string
  /** 글자/대비 색상 */
  textColor: string
  /** 치아 전체에 적용되는지(true) 혹은 치면 단위인지(false) */
  wholeTooth: boolean
  category: 'normal' | 'pathology' | 'restoration' | 'prosthetic' | 'surgical' | 'preventive'
}

/** 치아 구조(조직) */
export interface ToothStructure {
  key: string
  nameKo: string
  nameEn: string
  hanja?: string
  description: string
  details: string[]
  region: 'crown' | 'root' | 'both' | 'periodontium'
}

/** 치면 정의 */
export interface SurfaceDef {
  key: SurfaceKey
  nameKo: string
  nameEn: string
  hanja?: string
  description: string
  appliesTo: ('anterior' | 'posterior')[]
}

/** 질환 분류 항목 */
export interface ClassificationItem {
  label: string
  description: string
}

/** 구강 질환 */
export interface Disease {
  id: string
  nameKo: string
  nameEn: string
  hanja?: string
  category: string
  summary: string
  causes: string[]
  symptoms: string[]
  /** 분류/단계 */
  classification?: { title: string; items: ClassificationItem[] }
  treatment: string[]
  prevention?: string[]
  severity: 'low' | 'medium' | 'high'
}

/** 치과 시술/진료 */
export interface Procedure {
  id: string
  nameKo: string
  nameEn: string
  category: string
  summary: string
  /** 적응증 */
  indications: string[]
  /** 시술 단계 */
  steps: string[]
  /** 관련 재료/기구 */
  materials?: string[]
  /** 주의/합병증 */
  notes?: string[]
  /** 연관 치식도 상태 키 */
  relatedConditions?: string[]
}

/** 용어집 항목 */
export interface GlossaryEntry {
  term: string
  termEn: string
  hanja?: string
  category: string
  definition: string
}

/** 퀴즈 문항 */
export interface QuizQuestion {
  id: string
  category: string
  question: string
  choices: string[]
  /** 정답 인덱스 */
  answer: number
  explanation: string
}

// ───────────────────────────────────────────────────────────────────────────
// 교재(커리큘럼) — 과목(Subject) → 장(Chapter) → 단원(Lesson) → 본문 블록
// ───────────────────────────────────────────────────────────────────────────

/** 도해(figure) 키 — FigureRegistry에 등록된 시각자료와 매핑된다. */
export type FigureKey =
  | 'tooth-cross-section'
  | 'tooth-development'
  | 'caries-progression'
  | 'periodontium-pocket'
  | 'angle-classification'
  | 'black-classification'
  | 'enamel-structure'
  | 'cox-pathway'
  | 'intraoral-projection'
  | 'tmj-disc'
  | 'radiation-effects'

/** 단원 본문을 구성하는 콘텐츠 블록(판별 유니온) */
export type LessonBlock =
  /** 소제목 */
  | { type: 'heading'; text: string }
  /** 본문 단락 — `**굵게**` 인라인 강조 지원 */
  | { type: 'paragraph'; text: string }
  /** 글머리/번호 목록 — 각 항목에 `**굵게**` 지원 */
  | { type: 'list'; ordered?: boolean; items: string[] }
  /** 표 */
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  /** 절차(번호 단계) */
  | { type: 'steps'; items: string[] }
  /** 강조 박스 */
  | {
      type: 'callout'
      variant: 'key' | 'clinical' | 'mnemonic' | 'caution' | 'compare'
      title?: string
      text?: string
      items?: string[]
    }
  /** 용어 정의 묶음 */
  | { type: 'definition'; items: { term: string; en?: string; def: string }[] }
  /** 도해 삽입 */
  | { type: 'figure'; figure: FigureKey; caption?: string }
  /** 앱 내 다른 모듈로의 상호 참조 링크 */
  | { type: 'crossref'; links: { to: string; label: string; desc?: string }[] }

/** 단원(Lesson) — 교재의 최소 학습 단위 */
export interface Lesson {
  id: string
  title: string
  /** 예상 학습 시간(분) */
  minutes: number
  /** 학습 목표 */
  objectives: string[]
  /** 본문 */
  blocks: LessonBlock[]
  /** 한 줄 정리 */
  summary?: string[]
  /** 핵심 용어 */
  keyTerms?: { term: string; en?: string }[]
  /** 연관 퀴즈 카테고리(있으면 단원 하단에 연결) */
  quizCategory?: string
}

/** 장(Chapter) */
export interface Chapter {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
}

/** 과목 영역 */
export type SubjectArea = 'basic' | 'clinical' | 'public'

/** 과목(Subject) */
export interface Subject {
  id: string
  title: string
  titleEn: string
  area: SubjectArea
  /** lucide 아이콘 키(SUBJECT_ICONS와 매핑) */
  icon: string
  description: string
  chapters: Chapter[]
}
