import {
  Activity,
  Crown,
  Microscope,
  Move,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Slice,
  Syringe,
  type LucideIcon,
} from 'lucide-react'

// 과목 데이터의 icon 키 → lucide 아이콘 매핑
const ICONS: Record<string, LucideIcon> = {
  shapes: Shapes,
  microscope: Microscope,
  'shield-alert': ShieldAlert,
  activity: Activity,
  syringe: Syringe,
  crown: Crown,
  slice: Slice,
  move: Move,
  'shield-check': ShieldCheck,
}

export default function SubjectIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = ICONS[icon] ?? Shapes
  return <Icon className={className} />
}
