import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Stethoscope, Brain, AlertTriangle, GitCompare, KeyRound } from 'lucide-react'
import type { LessonBlock } from '@/types'
import Figure from '@/components/figures/CurriculumFigures'

// `**굵게**` 인라인 마크업을 React 노드로 변환
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-ink-900">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

const CALLOUTS = {
  key: { icon: KeyRound, ring: 'border-brand-200 bg-brand-50', title: 'text-brand-800', dot: 'bg-brand-500' },
  clinical: { icon: Stethoscope, ring: 'border-sky-200 bg-sky-50', title: 'text-sky-800', dot: 'bg-sky-500' },
  mnemonic: { icon: Brain, ring: 'border-violet-200 bg-violet-50', title: 'text-violet-800', dot: 'bg-violet-500' },
  caution: { icon: AlertTriangle, ring: 'border-amber-200 bg-amber-50', title: 'text-amber-800', dot: 'bg-amber-500' },
  compare: { icon: GitCompare, ring: 'border-ink-200 bg-ink-50', title: 'text-ink-800', dot: 'bg-ink-400' },
} as const

const CALLOUT_DEFAULT_TITLE: Record<keyof typeof CALLOUTS, string> = {
  key: '핵심 정리',
  clinical: '임상 포인트',
  mnemonic: '암기 팁',
  caution: '주의',
  compare: '비교',
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="mt-7 text-lg font-bold text-ink-900">{block.text}</h3>

    case 'paragraph':
      return <p className="leading-relaxed text-ink-700">{renderInline(block.text)}</p>

    case 'list':
      return block.ordered ? (
        <ol className="ml-1 list-inside list-decimal space-y-1.5 text-ink-700 marker:font-semibold marker:text-brand-600">
          {block.items.map((it, i) => (
            <li key={i} className="leading-relaxed">
              {renderInline(it)}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="space-y-1.5 text-ink-700">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              <span>{renderInline(it)}</span>
            </li>
          ))}
        </ul>
      )

    case 'steps':
      return (
        <ol className="space-y-2">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed text-ink-700">{renderInline(it)}</span>
            </li>
          ))}
        </ol>
      )

    case 'table':
      return (
        <figure className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    className="border-b-2 border-brand-200 bg-brand-50 px-3 py-2 text-left font-semibold text-brand-800"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="even:bg-ink-50/60">
                  {row.map((cell, c) => (
                    <td key={c} className="border-b border-ink-100 px-3 py-2 align-top text-ink-700">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && (
            <figcaption className="mt-2 text-center text-xs text-ink-400">{block.caption}</figcaption>
          )}
        </figure>
      )

    case 'definition':
      return (
        <dl className="space-y-2.5">
          {block.items.map((it, i) => (
            <div key={i} className="rounded-xl border border-ink-200 bg-white px-4 py-3">
              <dt className="flex flex-wrap items-baseline gap-2">
                <span className="font-bold text-ink-900">{it.term}</span>
                {it.en && <span className="text-xs font-medium text-brand-600">{it.en}</span>}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-600">{renderInline(it.def)}</dd>
            </div>
          ))}
        </dl>
      )

    case 'callout': {
      const c = CALLOUTS[block.variant]
      const Icon = c.icon
      const title = block.title ?? CALLOUT_DEFAULT_TITLE[block.variant]
      return (
        <aside className={`rounded-2xl border px-4 py-3.5 ${c.ring}`}>
          <p className={`flex items-center gap-2 text-sm font-bold ${c.title}`}>
            <Icon className="h-4 w-4" />
            {title}
          </p>
          {block.text && (
            <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{renderInline(block.text)}</p>
          )}
          {block.items && (
            <ul className="mt-2 space-y-1.5">
              {block.items.map((it, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
                  <span>{renderInline(it)}</span>
                </li>
              ))}
            </ul>
          )}
        </aside>
      )
    }

    case 'figure':
      return (
        <figure className="rounded-2xl border border-ink-200 bg-white p-4">
          <Figure figure={block.figure} />
          {block.caption && (
            <figcaption className="mt-3 text-center text-xs leading-relaxed text-ink-500">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'crossref':
      return (
        <div className="rounded-2xl border border-dashed border-brand-300 bg-brand-50/50 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700">
            <ArrowRight className="h-3.5 w-3.5" /> 연관 모듈
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {block.links.map((link, i) => (
              <Link
                key={i}
                to={link.to}
                className="group flex items-start gap-2 rounded-xl bg-white px-3 py-2 shadow-sm transition hover:shadow"
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-semibold text-brand-700">
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-0.5 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </p>
                  {link.desc && <p className="text-xs text-ink-500">{link.desc}</p>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )

    default:
      return null
  }
}

export default function LessonContent({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  )
}
