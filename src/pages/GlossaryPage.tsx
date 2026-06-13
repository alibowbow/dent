import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { GLOSSARY, GLOSSARY_CATEGORIES } from '@/data/glossary'

export default function GlossaryPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('전체')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GLOSSARY.filter((g) => {
      const matchCat = category === '전체' || g.category === category
      const matchQuery =
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.termEn.toLowerCase().includes(q) ||
        (g.hanja ?? '').includes(q) ||
        g.definition.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [query, category])

  return (
    <div>
      <PageHeader
        eyebrow="Glossary"
        title="치의학 용어집"
        description="방향·해부·표기·질환·재료·보철·치주 등 카테고리별 핵심 용어를 검색하고 정의를 확인합니다."
      />

      <div className="mb-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="용어·영문·정의 검색…"
            className="w-full rounded-xl border border-ink-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {['전체', ...GLOSSARY_CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              category === c
                ? 'bg-brand-600 text-white'
                : 'border border-ink-200 bg-white text-ink-600 hover:bg-ink-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mb-3 text-sm text-ink-500">{filtered.length}개 용어</p>

      {filtered.length === 0 ? (
        <div className="card p-8 text-center text-ink-500">검색 결과가 없습니다.</div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((g) => (
            <div key={g.term} className="card p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-bold text-ink-900">{g.term}</h3>
                <span className="badge bg-brand-50 text-brand-700">{g.category}</span>
              </div>
              <p className="text-xs text-ink-400">
                {g.termEn}
                {g.hanja ? ` · ${g.hanja}` : ''}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{g.definition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
