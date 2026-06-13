import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치수·근관치료학 (Endodontics)
// ───────────────────────────────────────────────────────────────────────────

export const ENDODONTICS: Subject = {
  id: 'endodontics',
  title: '치수·근관치료학',
  titleEn: 'Endodontics',
  area: 'clinical',
  description:
    '치수·치근단 질환의 진단과 근관치료(신경치료)의 원리·술식을 다룬다. 자연치를 보존하는 마지막 보루다.',
  icon: 'syringe',
  chapters: [
    {
      id: 'pulp-disease',
      title: '치수·근단 질환',
      summary: '치수염·치수괴사·근단치주염의 병태와 진단법을 정리한다.',
      lessons: [
        {
          id: 'pulp-diagnosis',
          title: '치수질환의 분류와 진단',
          minutes: 9,
          objectives: [
            '가역성·비가역성 치수염과 치수괴사를 임상 증상으로 구분한다.',
            '치수 생활력 검사(온도·전기)와 타진의 의미를 설명한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치수 염증은 자극 제거 시 회복되는 **가역성 치수염**과, 자발통·지속통을 보이는 **비가역성 치수염**으로 나뉜다. 진행하면 **치수괴사 → 근단치주염**으로 이어진다.',
            },
            {
              type: 'table',
              caption: '치수·근단 질환의 감별',
              headers: ['상태', '통증 양상', '검사'],
              rows: [
                ['가역성 치수염', '자극 시 짧은 통증, 제거 시 소실', '냉검사 양성·과민하지 않음'],
                ['비가역성 치수염', '자발통·지속통, 야간통, 방산통', '냉검사 과장·지속'],
                ['치수괴사', '온도검사 무반응', '전기·온도검사 음성'],
                ['급성 근단농양', '타진 심한 통증, 종창', '타진 양성, 방사선 근단 병소'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '진단 포인트',
              items: [
                '**자발통·야간통 = 비가역성** → 근관치료 적응증.',
                '온도검사는 치수 생활력, 타진은 근단 치주조직 상태를 평가.',
                '방사선상 근단 투과상은 만성 근단치주염을 시사.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/diseases', label: '치수염·근단농양', desc: 'pulpitis · periapical-abscess' },
              ],
            },
          ],
          summary: [
            '가역성=자극 시 일시 통증, 비가역성=자발·지속통.',
            '온도검사=치수 생활력, 타진=근단 상태.',
            '비가역성 치수염·괴사는 근관치료 대상.',
          ],
          keyTerms: [
            { term: '비가역성 치수염', en: 'irreversible pulpitis' },
            { term: '근단치주염', en: 'apical periodontitis' },
          ],
          quizCategory: '질환',
        },
      ],
    },
    {
      id: 'rct',
      title: '근관치료',
      summary: '근관치료의 목표와 표준 술식, 성공 요건을 학습한다.',
      lessons: [
        {
          id: 'rct-steps',
          title: '근관치료의 원리와 단계',
          minutes: 9,
          objectives: [
            '근관치료의 3대 원칙(세정·성형·충전)을 설명한다.',
            '근관장 측정·근관 충전·치관 수복까지의 흐름을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '근관치료는 감염된 치수를 제거하고 근관을 **세정·성형(cleaning & shaping)** 한 뒤 **밀폐 충전**하여 재감염을 막는 치료다. 목표는 자연치의 보존이다.',
            },
            {
              type: 'steps',
              items: [
                '국소마취 후 러버댐 격리(타액 오염 차단)',
                '치수강 개방·근관 입구 탐색',
                '근관장 측정(전자근관장측정기·방사선)',
                '근관 성형 + 차아염소산나트륨(NaOCl) 세정',
                '거타퍼차 + 실러로 3차원 밀폐 충전',
                '치관부 영구 수복(필요 시 크라운)으로 보강',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '성공의 3요소',
              items: [
                '**완전한 세정** — 세균·괴사조직 제거(NaOCl 화학세정 포함).',
                '**적절한 성형** — 충전이 가능한 연속적 테이퍼.',
                '**치밀한 충전 + 치관 밀폐** — 재감염(coronal leakage) 차단.',
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '예후 주의',
              text: '근관치료된 치아는 치질이 약화되어 파절에 취약하다. 특히 구치는 교두 보호를 위한 **크라운 수복**이 권장된다. MB2 등 놓친 근관은 실패의 흔한 원인이다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '근관치료·크라운', desc: 'root-canal-treatment · crown' },
                { to: '/teeth', label: '근관 해부', desc: '치아별 근관 수 확인' },
              ],
            },
          ],
          summary: [
            '근관치료 = 세정·성형·충전으로 재감염 차단.',
            'NaOCl 화학세정과 거타퍼차 밀폐가 핵심.',
            '치료 후 구치는 크라운으로 파절 예방.',
          ],
          keyTerms: [
            { term: '거타퍼차', en: 'gutta-percha' },
            { term: '근관장', en: 'working length' },
          ],
          quizCategory: '시술',
        },
      ],
    },
  ],
}
