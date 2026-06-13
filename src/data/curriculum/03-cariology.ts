import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치아우식·보존학 (Cariology & Operative Dentistry)
// ───────────────────────────────────────────────────────────────────────────

export const CARIOLOGY: Subject = {
  id: 'cariology',
  title: '치아우식·보존학',
  titleEn: 'Cariology & Operative Dentistry',
  area: 'clinical',
  icon: 'shield-alert',
  description:
    '치아우식증의 발생 기전·분류·진단과 와동 형성·직접 수복의 원리를 다룬다. 가장 흔한 치과 질환을 예방·치료하는 임상의 출발점이다.',
  chapters: [
    {
      id: 'caries-process',
      title: '치아우식증의 발생과 진단',
      summary: '우식의 다요인 발생 기전, 진행 양상, 분류와 진단법을 정리한다.',
      lessons: [
        {
          id: 'caries-etiology',
          title: '우식의 발생 기전 — 4요인설',
          minutes: 9,
          objectives: [
            'Keyes의 4요인(숙주·세균·기질·시간)으로 우식 발생을 설명한다.',
            '탈회–재광화 균형과 임계 pH 개념을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치아우식은 **치면세균막(plaque biofilm)** 내 세균이 당을 발효해 산을 만들고, 그 산이 법랑질을 **탈회(demineralization)**하면서 시작된다. 발생에는 네 요인이 모두 필요하다.',
            },
            {
              type: 'definition',
              items: [
                { term: '숙주', en: 'host', def: '치아·타액. 법랑질 질, 타액 완충능·유출량이 저항성을 좌우.' },
                { term: '세균', en: 'microorganism', def: 'S. mutans(개시), Lactobacillus(진행) 등 산생성·내산성 균.' },
                { term: '기질', en: 'substrate', def: '발효성 탄수화물(자당 등). 섭취 빈도가 산 노출 시간을 결정.' },
                { term: '시간', en: 'time', def: '산 노출이 반복·지속되는 시간. 정체 부위일수록 위험.' },
              ],
            },
            {
              type: 'figure',
              figure: 'caries-progression',
              caption: '우식의 진행 — 초기 탈회(백색반점) → 법랑질 → 상아질 → 치수',
            },
            {
              type: 'callout',
              variant: 'key',
              title: '탈회 vs 재광화',
              text: '구강 pH가 **임계 pH 5.5** 이하로 떨어지면 탈회가, 타액이 완충·재광화하면 회복이 일어난다. 이 균형이 탈회 쪽으로 기울 때 우식이 진행한다. 초기 백색반점(white spot)은 재광화로 가역적이다.',
            },
            {
              type: 'callout',
              variant: 'mnemonic',
              items: ['4요인 = 치아(숙주) + 세균 + 당(기질) + 시간 → 네 원이 겹치는 곳에서 우식.'],
            },
            {
              type: 'crossref',
              links: [
                { to: '/diseases', label: '치아우식증', desc: '원인·분류·치료·예방 요약' },
                { to: '/procedures', label: '불소도포·실란트', desc: '예방 시술' },
              ],
            },
          ],
          summary: [
            '우식 4요인: 숙주·세균·기질·시간(모두 필요).',
            '임계 pH 5.5 이하에서 탈회, 타액이 재광화.',
            '초기 백색반점은 재광화로 회복 가능(비가역 아님).',
          ],
          keyTerms: [
            { term: '치면세균막', en: 'plaque biofilm' },
            { term: '임계 pH', en: 'critical pH' },
            { term: 'S. mutans' },
          ],
          quizCategory: '질환',
        },
        {
          id: 'caries-classification',
          title: '우식의 분류와 진단',
          minutes: 8,
          objectives: [
            '부위·진행 속도·발생 양상에 따른 우식 분류를 구분한다.',
            '시진·탐침·방사선·우식탐지의 진단 원리와 한계를 이해한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '우식의 분류',
              headers: ['기준', '분류'],
              rows: [
                ['부위', '교합면(소와열구) · 인접면 · 평활면 · 치근 우식'],
                ['진행 속도', '급성(acute, 습성) · 만성(chronic, 건성)'],
                ['발생', '일차 우식 · 이차(재발) 우식 · 방사선성/우유병 우식'],
              ],
            },
            {
              type: 'list',
              items: [
                '**소와열구 우식** — 교합면 깊은 열구. 시진으로 놓치기 쉬워 실란트 예방이 효과적.',
                '**인접면 우식** — 접촉점 하방. **교익 방사선(bitewing)**으로 진단.',
                '**치근 우식** — 치은퇴축·노년층에서 백악질·상아질 노출 부위에 발생.',
                '**이차 우식** — 기존 수복물 변연의 재발 우식, 수복 실패의 주원인.',
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '진단 포인트',
              items: [
                '날카로운 탐침으로 초기 병소를 “찔러” 확인하면 표면을 파괴할 수 있어 권장되지 않는다.',
                '인접면·재발 우식은 교익 방사선이 표준.',
                'ICDAS 등 시각적 기준으로 활성도·심도를 단계화한다.',
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/odontogram', label: '치식도 차팅', desc: '우식 위치를 치면 단위로 기록' }],
            },
          ],
          summary: [
            '우식 분류: 부위·속도(급/만성)·발생(일차/이차).',
            '인접면·이차 우식은 교익 방사선으로 진단.',
            '초기 병소는 날카로운 탐침으로 찌르지 않는다.',
          ],
          keyTerms: [
            { term: '교익 방사선', en: 'bitewing' },
            { term: '이차 우식', en: 'secondary caries' },
          ],
        },
      ],
    },
    {
      id: 'operative',
      title: '와동 형성과 직접 수복',
      summary: 'G.V. Black 와동 분류와 직접 수복재료의 특성·술식을 학습한다.',
      lessons: [
        {
          id: 'black-classification',
          title: 'G.V. Black 와동 분류',
          minutes: 8,
          objectives: [
            'Black의 와동 분류(Class I–VI)를 부위별로 설명한다.',
            '와동 형성의 기본 원칙(저항형·유지형)을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: 'G.V. Black은 우식 호발 부위에 따라 와동을 **Class I–V(+VI)**로 분류했다. 수복 설계·기록의 공통 언어다.',
            },
            {
              type: 'figure',
              figure: 'black-classification',
              caption: 'Black 와동 분류 — 발생 부위에 따른 Class I~V',
            },
            {
              type: 'table',
              caption: 'Black 와동 분류',
              headers: ['Class', '부위'],
              rows: [
                ['I', '구치 교합면 소와열구, 전치 설면 와'],
                ['II', '구치 인접면(+교합면)'],
                ['III', '전치 인접면(절단연 미포함)'],
                ['IV', '전치 인접면 + 절단연 포함'],
                ['V', '모든 치아 치경부 1/3(순·협·설)'],
                ['VI', '교두정·절단연(마모부) — Black 보완 분류'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '와동 형성 원칙',
              items: [
                '**외형형** — 우식·이환 조직 모두 포함.',
                '**저항형** — 수복물·치질이 교합력에 견디는 형태.',
                '**유지형** — 수복물이 빠지지 않도록.',
                '**편의형/마무리** — 접근성 확보 후 변연 정리.',
              ],
            },
          ],
          summary: [
            'Class I=교합면 소와열구, II=구치 인접면, III=전치 인접면.',
            'IV=전치 인접면+절단연, V=치경부.',
            '와동 형성 = 외형·저항·유지·편의형의 균형.',
          ],
          keyTerms: [{ term: 'Black 와동 분류' }, { term: '저항형·유지형' }],
          quizCategory: '시술',
        },
        {
          id: 'restorative-materials',
          title: '직접 수복재료와 술식',
          minutes: 8,
          objectives: [
            '복합레진·아말감·글래스아이오노머의 장단점과 적응증을 비교한다.',
            '산부식–접착(etching–bonding) 술식의 원리를 설명한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '직접 수복재료 비교',
              headers: ['재료', '장점', '한계/주의'],
              rows: [
                ['복합레진', '심미 우수, 치질 보존, 접착', '중합수축·기술 민감, 방습 필수'],
                ['아말감', '강도·내구성, 술식 관용도', '비심미, 비접착(유지형 와동 필요)'],
                ['글래스아이오노머', '불소 유리, 화학적 접착', '강도 낮음 → 비교합·치경부에 적합'],
              ],
            },
            {
              type: 'steps',
              items: [
                '국소마취 후 우식 제거·와동 형성',
                '러버댐 방습(레진은 습기에 민감)',
                '산부식(법랑질 30초 내외) → 수세·건조',
                '상아질 접착제 도포·광중합',
                '레진 적층 충전·광중합으로 중합수축 보상',
                '교합 조정 및 연마',
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상 포인트',
              items: [
                '깊은 와동은 치수 보호(라이닝/베이스) 후 수복.',
                '레진은 방습 실패 시 변연 누출·이차 우식 위험 ↑.',
                '글래스아이오노머의 불소 유리는 고위험 환자·치경부에 유리.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '복합레진 충전', desc: 'composite-restoration' },
                { to: '/glossary', label: '재료 용어', desc: '수복·접착 용어 검색' },
              ],
            },
          ],
          summary: [
            '레진=심미·접착·치질보존, 아말감=강도·관용도, GIC=불소유리.',
            '레진 수복은 방습과 산부식–접착이 성패를 좌우.',
            '깊은 와동은 치수 보호 후 수복.',
          ],
          keyTerms: [
            { term: '산부식', en: 'acid etching' },
            { term: '중합수축', en: 'polymerization shrinkage' },
          ],
        },
      ],
    },
  ],
}
