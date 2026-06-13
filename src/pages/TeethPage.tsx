import { useState } from 'react'
import PageHeader from '@/components/PageHeader'
import Odontogram from '@/components/Odontogram'
import ToothInfoCard from '@/components/ToothInfoCard'
import { getToothByFdi } from '@/data/teeth'
import type { Dentition } from '@/types'

const DEFAULT_FDI: Record<Dentition, string> = { permanent: '11', primary: '51' }

export default function TeethPage() {
  const [dentition, setDentition] = useState<Dentition>('permanent')
  const [labelMode, setLabelMode] = useState<'fdi' | 'universal' | 'palmer'>('fdi')
  const [selectedFdi, setSelectedFdi] = useState<string>(DEFAULT_FDI.permanent)

  const switchDentition = (d: Dentition) => {
    setDentition(d)
    setSelectedFdi(DEFAULT_FDI[d])
  }

  const tooth = getToothByFdi(selectedFdi)

  return (
    <div>
      <PageHeader
        eyebrow="Tooth Catalog"
        title="치아 도감"
        description="영구치 32개와 유치 20개를 인터랙티브 치식도에서 선택해 표기법·치근·교두·맹출 시기 등 상세 정보를 확인합니다."
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <ToggleGroup
          value={dentition}
          onChange={(v) => switchDentition(v as Dentition)}
          options={[
            { value: 'permanent', label: '영구치 (32)' },
            { value: 'primary', label: '유치 (20)' },
          ]}
        />
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-ink-500">표기:</span>
          <ToggleGroup
            value={labelMode}
            onChange={(v) => setLabelMode(v as typeof labelMode)}
            options={[
              { value: 'fdi', label: 'FDI' },
              { value: 'universal', label: 'Univ' },
              { value: 'palmer', label: 'Palmer' },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Odontogram
            dentition={dentition}
            selectedFdi={selectedFdi}
            onSelect={setSelectedFdi}
            labelMode={labelMode}
          />
          <p className="mt-3 text-center text-sm text-ink-500">
            치아를 클릭하면 오른쪽에 상세 정보가 표시됩니다.
          </p>
        </div>
        <div className="lg:col-span-2">
          {tooth ? (
            <ToothInfoCard tooth={tooth} />
          ) : (
            <div className="card p-6 text-center text-ink-500">치아를 선택하세요.</div>
          )}
        </div>
      </div>
    </div>
  )
}

export function ToggleGroup({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="inline-flex rounded-xl border border-ink-200 bg-white p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            value === o.value ? 'bg-brand-600 text-white shadow-sm' : 'text-ink-600 hover:bg-ink-100'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
