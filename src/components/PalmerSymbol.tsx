import { palmerBorders } from '@/data/notation'
import type { Quadrant } from '@/types'

interface PalmerSymbolProps {
  quadrant: Quadrant
  value: string
  size?: 'sm' | 'md' | 'lg'
}

const SIZE: Record<NonNullable<PalmerSymbolProps['size']>, string> = {
  sm: 'h-6 min-w-[1.5rem] text-sm',
  md: 'h-8 min-w-[2rem] text-base',
  lg: 'h-12 min-w-[3rem] text-2xl',
}

/** Palmer 표기법의 사분악 괄호를 CSS border로 그려 숫자/문자를 감싼다. */
export default function PalmerSymbol({ quadrant, value, size = 'md' }: PalmerSymbolProps) {
  const b = palmerBorders(quadrant)
  return (
    <span
      className={`inline-flex items-center justify-center px-1 font-mono font-semibold leading-none text-ink-800 ${SIZE[size]}`}
      style={{
        borderColor: '#0f766e',
        borderTopWidth: b.top ? 2 : 0,
        borderBottomWidth: b.bottom ? 2 : 0,
        borderLeftWidth: b.left ? 2 : 0,
        borderRightWidth: b.right ? 2 : 0,
      }}
    >
      {value}
    </span>
  )
}
