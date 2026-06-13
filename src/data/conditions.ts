import type { ToothCondition } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치식도(odontogram) 임상 상태 — 색상 코드로 구분되는 치아 상태
// ───────────────────────────────────────────────────────────────────────────

export const CONDITIONS: ToothCondition[] = [
  {
    key: 'sound',
    label: '정상',
    shortLabel: '정상',
    description: '건전한 자연치. 병변이나 수복물이 없는 상태.',
    color: '#ffffff',
    textColor: '#334155',
    wholeTooth: true,
    category: 'normal',
  },
  {
    key: 'caries',
    label: '우식 (충치)',
    shortLabel: '우식',
    description: '세균에 의한 경조직 탈회·붕괴 병변. 수복 치료가 필요하다.',
    color: '#ef4444',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'pathology',
  },
  {
    key: 'filling',
    label: '수복 (충전)',
    shortLabel: '수복',
    description: '레진·아말감·GIC 등으로 결손부를 충전한 상태.',
    color: '#3b82f6',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'restoration',
  },
  {
    key: 'rootcanal',
    label: '근관치료',
    shortLabel: '근관',
    description: '치수를 제거하고 근관을 충전한 신경치료 완료 치아.',
    color: '#8b5cf6',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'restoration',
  },
  {
    key: 'crown',
    label: '크라운 (보철)',
    shortLabel: '크라운',
    description: '치관 전체를 인공 보철물로 씌운 상태.',
    color: '#f59e0b',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'prosthetic',
  },
  {
    key: 'implant',
    label: '임플란트',
    shortLabel: '임플란트',
    description: '치근 대신 식립한 인공 매식체(fixture)와 보철.',
    color: '#475569',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'prosthetic',
  },
  {
    key: 'sealant',
    label: '치면열구전색 (실란트)',
    shortLabel: '실란트',
    description: '교합면 열구를 메워 우식을 예방하는 처치.',
    color: '#22c55e',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'preventive',
  },
  {
    key: 'extraction',
    label: '발치 대상',
    shortLabel: '발치',
    description: '보존이 불가능해 발치가 적응되는 치아.',
    color: '#b91c1c',
    textColor: '#ffffff',
    wholeTooth: true,
    category: 'surgical',
  },
  {
    key: 'missing',
    label: '상실',
    shortLabel: '상실',
    description: '이미 발거되었거나 선천적으로 결손된 치아.',
    color: '#cbd5e1',
    textColor: '#475569',
    wholeTooth: true,
    category: 'surgical',
  },
]

export const CONDITION_MAP: Record<string, ToothCondition> = Object.fromEntries(
  CONDITIONS.map((c) => [c.key, c]),
)

export const CATEGORY_LABELS: Record<ToothCondition['category'], string> = {
  normal: '정상',
  pathology: '병변',
  restoration: '수복/근관',
  prosthetic: '보철',
  surgical: '외과',
  preventive: '예방',
}
