import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="mb-8 animate-fade-in">
      {eyebrow && (
        <p className="mb-1.5 text-sm font-semibold uppercase tracking-wide text-brand-600">
          {eyebrow}
        </p>
      )}
      <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{title}</h1>
      {description && <p className="mt-2 max-w-3xl text-ink-600">{description}</p>}
      {children && <div className="mt-4">{children}</div>}
    </header>
  )
}
