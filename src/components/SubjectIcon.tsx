import {
  Accessibility,
  Activity,
  Crown,
  Microscope,
  Move,
  Pill,
  ScanLine,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Slice,
  Stethoscope,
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
  scan: ScanLine,
  pill: Pill,
  stethoscope: Stethoscope,
  accessibility: Accessibility,
}

export default function SubjectIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = ICONS[icon] ?? Shapes
  return <Icon className={className} />
}
