import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Hash,
  Layers,
  LayoutGrid,
  Stethoscope,
} from 'lucide-react'
import { ALL_TEETH } from '@/data/teeth'
import { DISEASES } from '@/data/diseases'
import { PROCEDURES } from '@/data/procedures'
import { GLOSSARY } from '@/data/glossary'
import { QUIZ_QUESTIONS } from '@/data/quiz'

const FEATURES = [
  {
    to: '/anatomy',
    icon: Layers,
    title: '치아 해부학',
    desc: '치관·치근 구조, 4대 경조직, 치주조직, 치면(근심·원심·협·설·교합)과 치아 종류를 체계적으로 학습합니다.',
  },
  {
    to: '/teeth',
    icon: LayoutGrid,
    title: '치아 도감',
    desc: '영구치 32개 + 유치 20개를 인터랙티브 치식도에서 선택해 치근 수·교두·맹출 시기·표기까지 확인합니다.',
  },
  {
    to: '/notation',
    icon: Hash,
    title: '치아 표기법',
    desc: 'FDI·Universal·Palmer 세 체계의 원리를 비교하고, 치아를 선택해 세 표기를 실시간 변환합니다.',
  },
  {
    to: '/odontogram',
    icon: ClipboardList,
    title: '치식도 도구',
    desc: '우식·수복·크라운·임플란트 등 상태를 치아에 직접 차팅하고 요약을 확인하는 인터랙티브 도구입니다.',
  },
  {
    to: '/diseases',
    icon: Activity,
    title: '구강 질환',
    desc: '우식·치주질환·치수질환·부정교합 등 주요 질환의 원인·분류·증상·치료·예방을 정리했습니다.',
  },
  {
    to: '/procedures',
    icon: Stethoscope,
    title: '치과 시술',
    desc: '레진 충전, 근관치료, 발치, 보철, 임플란트, 스케일링 등 진료별 적응증과 단계를 안내합니다.',
  },
  {
    to: '/glossary',
    icon: BookOpen,
    title: '용어집',
    desc: '방향·해부·표기·질환·재료·보철·치주 등 카테고리별 핵심 치의학 용어를 검색합니다.',
  },
  {
    to: '/quiz',
    icon: GraduationCap,
    title: '학습 퀴즈',
    desc: '표기법·해부·질환·시술 영역의 객관식 문제로 학습 내용을 점검하고 즉시 해설을 확인합니다.',
  },
]

function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-brand-50">{label}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-100">
          DENTAL MEDICINE · 치의학 학습 플랫폼
        </p>
        <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
          치아 해부부터 표기법, 치식도, 질환과 시술까지
          <br className="hidden sm:block" /> 체계적으로 익히는 치의학 학습 도구
        </h1>
        <p className="mt-4 max-w-2xl text-brand-50">
          교과 흐름에 맞춘 구조화된 콘텐츠와 인터랙티브 치식도(odontogram)로, 개념을 직접 클릭하며
          학습합니다. 치대생·치위생 전공자·일반 학습자를 위한 통합 학습 환경입니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <StatPill value={`${ALL_TEETH.length}`} label="수록 치아 (영구치+유치)" />
          <StatPill value="3" label="치아 표기 체계" />
          <StatPill value={`${DISEASES.length}`} label="구강 질환" />
          <StatPill value={`${PROCEDURES.length}`} label="치과 시술" />
          <StatPill value={`${GLOSSARY.length}`} label="용어" />
          <StatPill value={`${QUIZ_QUESTIONS.length}`} label="퀴즈 문항" />
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/teeth"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-semibold text-brand-700 shadow-sm transition hover:bg-brand-50"
          >
            치아 도감 둘러보기 <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/odontogram"
            className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10"
          >
            치식도 차팅 시작 <ClipboardList className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-ink-900">학습 모듈</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <Link
                key={f.to}
                to={f.to}
                className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 flex items-center gap-1 font-bold text-ink-900">
                  {f.title}
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{f.desc}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <p className="mt-10 rounded-2xl border border-ink-200 bg-white px-5 py-4 text-sm text-ink-500">
        ⚕️ 본 플랫폼은 <strong className="text-ink-700">교육·학습 목적</strong>의 일반 자료입니다.
        실제 진단과 치료는 반드시 치과의사의 임상 진찰과 판단을 따라야 합니다.
      </p>
    </div>
  )
}
