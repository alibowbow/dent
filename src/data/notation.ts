import type { Quadrant } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치아 표기법(Tooth Notation Systems)
// ───────────────────────────────────────────────────────────────────────────

export interface NotationSystem {
  id: 'fdi' | 'universal' | 'palmer'
  nameKo: string
  nameEn: string
  organization: string
  description: string
  howItWorks: string[]
  example: { label: string; value: string }[]
  pros: string[]
  cons: string[]
}

export const NOTATION_SYSTEMS: NotationSystem[] = [
  {
    id: 'fdi',
    nameKo: 'FDI 두 자리 표기법',
    nameEn: 'FDI World Dental Federation Notation (ISO 3950)',
    organization: '세계치과연맹(FDI) · ISO 3950 국제표준',
    description:
      '두 자리 숫자로 표기한다. 첫째 자리는 사분악(quadrant), 둘째 자리는 정중선에서의 치아 위치를 나타낸다. 국제적으로 가장 널리 쓰인다.',
    howItWorks: [
      '첫째 자리(사분악) — 영구치: 1=상악우, 2=상악좌, 3=하악좌, 4=하악우',
      '첫째 자리(사분악) — 유치: 5=상악우, 6=상악좌, 7=하악좌, 8=하악우',
      '둘째 자리(위치) — 정중선에서 1부터, 영구치 1–8 / 유치 1–5',
      '읽을 때는 "일-일"처럼 한 자리씩 읽는다(11 → "원-원").',
    ],
    example: [
      { label: '상악 우측 중절치', value: '11' },
      { label: '하악 좌측 제1대구치', value: '36' },
      { label: '상악 우측 유중절치', value: '51' },
    ],
    pros: ['국제 표준으로 호환성이 높다', '전산 입력·통계에 유리하다', '유치/영구치를 명확히 구분한다'],
    cons: ['직관적 발음이 어렵다', '숫자만으로 치아 종류를 즉시 떠올리기 어렵다'],
  },
  {
    id: 'universal',
    nameKo: 'Universal 표기법',
    nameEn: 'Universal Numbering System',
    organization: '미국치과의사협회(ADA) · 미국에서 표준',
    description:
      '영구치는 1–32, 유치는 A–T의 연속 기호로 표기한다. 상악 우측 제3대구치(1)에서 시작해 시계 방향으로 한 바퀴 돈다.',
    howItWorks: [
      '영구치: 상악 우측 제3대구치=1 → 상악을 가로질러 상악 좌측 제3대구치=16',
      '이어서 하악 좌측 제3대구치=17 → 하악 우측 제3대구치=32',
      '유치: 상악 우측 제2유구치=A → 상악 좌측=J → 하악 좌측=K → 하악 우측=T',
      '1–32 / A–T의 단일 기호이므로 사분악 구분 기호가 없다.',
    ],
    example: [
      { label: '상악 우측 중절치', value: '8' },
      { label: '하악 좌측 제1대구치', value: '19' },
      { label: '상악 우측 제2유구치', value: 'A' },
    ],
    pros: ['하나의 기호로 간결하다', '미국 보험·전산 청구의 표준'],
    cons: ['번호만으로 위치 파악이 직관적이지 않다', '국제 호환성이 낮다'],
  },
  {
    id: 'palmer',
    nameKo: 'Palmer 표기법',
    nameEn: 'Palmer Notation Method (Zsigmondy–Palmer)',
    organization: '교정·구강외과에서 선호',
    description:
      '정중선(세로선)과 교합평면(가로선)으로 이루어진 사분악 괄호 안에 숫자(영구치 1–8) 또는 문자(유치 A–E)를 표기한다. 괄호의 모양이 사분악을 직관적으로 나타낸다.',
    howItWorks: [
      '괄호의 가로선 위치 — 위(상악) / 아래(하악)',
      '괄호의 세로선 위치 — 정중선 쪽(우측 치아는 오른쪽, 좌측 치아는 왼쪽)',
      '숫자는 정중선에서부터 1–8(영구치), 유치는 A–E',
      '예: 상악 우측 중절치 → 1 에 우상악 괄호(┐)',
    ],
    example: [
      { label: '상악 우측 중절치', value: '1┐' },
      { label: '하악 좌측 제1대구치', value: '└6' },
      { label: '상악 우측 유중절치', value: 'A┐' },
    ],
    pros: ['사분악과 위치를 시각적으로 즉시 인지한다', '교정 진단·도해에 직관적'],
    cons: ['키보드 입력·전산화가 어렵다', '괄호 기호 표준 표현이 제한적'],
  },
]

/** Palmer 표기에서 사분악별 괄호가 그려지는 변(border)을 반환한다. */
export function palmerBorders(quadrant: Quadrant): {
  top: boolean
  bottom: boolean
  left: boolean
  right: boolean
} {
  return {
    top: quadrant === 'UR' || quadrant === 'UL',
    bottom: quadrant === 'LR' || quadrant === 'LL',
    right: quadrant === 'UR' || quadrant === 'LR',
    left: quadrant === 'UL' || quadrant === 'LL',
  }
}

/** Palmer 사분악 괄호의 유니코드 박스 문자. */
export function palmerBoxChar(quadrant: Quadrant): string {
  switch (quadrant) {
    case 'UR':
      return '┐'
    case 'UL':
      return '┌'
    case 'LR':
      return '┘'
    case 'LL':
      return '└'
  }
}
