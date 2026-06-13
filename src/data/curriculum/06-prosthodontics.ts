import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치과보철학 (Prosthodontics)
// ───────────────────────────────────────────────────────────────────────────

export const PROSTHODONTICS: Subject = {
  id: 'prosthodontics',
  title: '치과보철학',
  titleEn: 'Prosthodontics',
  area: 'clinical',
  icon: 'crown',
  description:
    '손상되거나 상실된 치아를 인공 보철물로 회복하는 분야. 고정성(크라운·브리지)·가철성(의치)·임플란트 보철의 원리와 적응증을 다룬다.',
  chapters: [
    {
      id: 'fixed',
      title: '고정성 보철',
      summary: '크라운과 고정성 가공의치(브리지)의 적응증·설계를 정리한다.',
      lessons: [
        {
          id: 'crown-bridge',
          title: '크라운과 브리지',
          minutes: 8,
          objectives: [
            '크라운의 적응증과 지대치 형성의 원칙을 설명한다.',
            '브리지의 구성(지대치·가공치)과 한계를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '**크라운(전부피개관)**은 치질이 광범위하게 손상된 치아를 전체적으로 덮어 보호·수복한다. **브리지(고정성 가공의치)**는 결손부 양옆 치아를 지대치로 삼아 가공치를 연결한다.',
            },
            {
              type: 'definition',
              items: [
                { term: '지대치', en: 'abutment', def: '보철물을 지지하는 기둥 치아.' },
                { term: '가공치', en: 'pontic', def: '결손 부위를 채우는 인공 치아(브리지의 중간부).' },
                { term: '변연 적합', en: 'marginal fit', def: '보철물 변연과 치아의 적합도. 부적합 시 이차우식·치주염.' },
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '크라운 적응증',
              items: [
                '근관치료 후 구치(교두 보호).',
                '광범위 우식·파절로 직접수복이 어려운 치아.',
                '심한 변색·형태이상의 심미 개선, 브리지·국소의치의 지대치.',
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '브리지의 한계',
              text: '건전한 지대치를 삭제해야 하고, 결손 범위가 넓으면 지대치 부담이 커진다. 이런 경우 **임플란트**가 인접치 보존 측면에서 유리하다.',
            },
            {
              type: 'crossref',
              links: [{ to: '/procedures', label: '크라운', desc: 'crown 시술 단계' }],
            },
          ],
          summary: [
            '크라운=전부피개로 치아 보호, 근관치료 후 구치에 권장.',
            '브리지=지대치+가공치로 결손 수복(인접치 삭제 필요).',
            '변연 적합 불량은 이차우식·치주염의 원인.',
          ],
          keyTerms: [
            { term: '지대치', en: 'abutment' },
            { term: '가공치', en: 'pontic' },
          ],
          quizCategory: '시술',
        },
      ],
    },
    {
      id: 'removable-implant',
      title: '가철성 보철과 임플란트',
      summary: '의치(총의치·국소의치)와 임플란트의 원리·적응증을 비교한다.',
      lessons: [
        {
          id: 'denture-implant',
          title: '의치와 임플란트',
          minutes: 9,
          objectives: [
            '총의치·국소의치의 지지 방식 차이를 설명한다.',
            '임플란트의 골유착 원리와 장단점을 이해한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '결손 수복 옵션 비교',
              headers: ['옵션', '지지', '특징'],
              rows: [
                ['총의치', '점막·치조제', '무치악 전체 수복, 적응 기간 필요'],
                ['국소의치(RPD)', '잔존치 + 점막', '가철성, 클래스프 유지, 경제적'],
                ['브리지', '지대치(고정)', '고정성, 인접치 삭제'],
                ['임플란트', '골유착(고정)', '인접치 보존, 골량·전신상태 의존'],
              ],
            },
            {
              type: 'definition',
              items: [
                {
                  term: '골유착',
                  en: 'osseointegration',
                  def: '티타늄 픽스처 표면과 골이 직접 결합하는 현상. 임플란트 성공의 생물학적 기반.',
                },
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임플란트 포인트',
              items: [
                '인접치를 삭제하지 않고 단독 수복이 가능.',
                '충분한 골량·골질과 전신 건강(당뇨 조절·비흡연)이 예후에 중요.',
                '임플란트 주위염(peri-implantitis)은 치주염과 유사하게 관리.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '임플란트', desc: 'implant 시술 단계' },
                { to: '/odontogram', label: '치식도 차팅', desc: '결손·임플란트 상태 기록' },
              ],
            },
          ],
          summary: [
            '총의치=점막지지, 국소의치=치아+점막, 임플란트=골유착.',
            '임플란트는 인접치 보존이 장점이나 골량·전신상태 의존.',
            '임플란트 주위염 관리가 장기 유지의 관건.',
          ],
          keyTerms: [
            { term: '골유착', en: 'osseointegration' },
            { term: '국소의치', en: 'RPD' },
          ],
        },
      ],
    },
  ],
}
