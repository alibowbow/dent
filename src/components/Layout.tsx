import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  Activity,
  BookMarked,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Hash,
  Home,
  Layers,
  LayoutGrid,
  Menu,
  Stethoscope,
  X,
} from 'lucide-react'

interface NavItem {
  to: string
  label: string
  icon: typeof Home
  desc: string
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '홈', icon: Home, desc: '개요' },
  { to: '/textbook', label: '교재', icon: BookMarked, desc: '체계적 커리큘럼 학습' },
  { to: '/anatomy', label: '치아 해부학', icon: Layers, desc: '구조·치면·치주' },
  { to: '/teeth', label: '치아 도감', icon: LayoutGrid, desc: '52개 치아 상세' },
  { to: '/notation', label: '치아 표기법', icon: Hash, desc: 'FDI·Universal·Palmer' },
  { to: '/odontogram', label: '치식도 도구', icon: ClipboardList, desc: '인터랙티브 차팅' },
  { to: '/diseases', label: '구강 질환', icon: Activity, desc: '원인·분류·치료' },
  { to: '/procedures', label: '치과 시술', icon: Stethoscope, desc: '적응증·단계' },
  { to: '/glossary', label: '용어집', icon: BookOpen, desc: '핵심 용어' },
  { to: '/quiz', label: '학습 퀴즈', icon: GraduationCap, desc: '실력 점검' },
]

function ToothMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 13c-6 0-9 3-13 3-4 0-6-2-9-1-3 1-4 5-3 11 1 5 2 9 4 15 2 5 4 9 7 9 3 0 4-5 6-9 1-3 2-5 4-5s3 2 4 5c2 4 3 9 6 9 3 0 5-4 7-9 2-6 3-10 4-15 1-6 0-10-3-11-3-1-5 1-9 1-6 0-9-3-15-3z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navList = (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
            <span className="flex flex-col">
              <span>{item.label}</span>
              <span className="text-[11px] font-normal opacity-70">{item.desc}</span>
            </span>
          </NavLink>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-ink-200 bg-white px-4 py-5 lg:flex lg:h-screen lg:sticky lg:top-0">
        <div className="flex items-center gap-2.5 px-2 pb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <ToothMark className="h-6 w-6" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-bold text-ink-900">DentEdu</p>
            <p className="text-xs text-ink-500">치의학 학습 플랫폼</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">{navList}</div>
        <p className="px-2 pt-4 text-[11px] leading-relaxed text-ink-400">
          교육용 자료입니다. 실제 진단·치료는 치과의사의 임상 판단을 따르세요.
        </p>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-ink-200 bg-white/90 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <ToothMark className="h-5 w-5" />
          </span>
          <span className="font-bold text-ink-900">DentEdu</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg p-2 text-ink-600 hover:bg-ink-100"
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-b border-ink-200 bg-white px-4 py-3 lg:hidden">{navList}</div>
      )}

      {/* Main content */}
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
