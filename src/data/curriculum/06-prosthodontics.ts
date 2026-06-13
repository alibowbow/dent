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
    {
      id: 'preparation-occlusion',
      title: '지대치 형성·교합과 국소의치',
      summary: '지대치 형성·변연, 교합양식과 가철성 국소의치(RPD)의 원리를 심화한다.',
      lessons: [
        {
          id: 'tooth-preparation',
          title: '지대치 형성과 변연',
          minutes: 8,
          objectives: [
            '유지형태·저항형태의 원리를 설명한다.',
            '변연형태의 종류와 생물학적 폭경의 의미를 이해한다.',
          ],
          blocks: [
            {
              type: 'definition',
              items: [
                { term: '유지형태', en: 'retention form', def: '축방향 탈락 저항. 경사도(taper)가 작고 축면이 길수록 유리.' },
                { term: '저항형태', en: 'resistance form', def: '측방력에 의한 회전 탈락 저항. box·groove로 부여.' },
              ],
            },
            {
              type: 'table',
              caption: '변연형태(margin)',
              headers: ['형태', '특징·적응'],
              rows: [
                ['Chamfer', '주조 수복물에 이상적, 응력 적음, 시멘트 배출 용이'],
                ['Shoulder(90°)', 'PFM에 사용, 변연 명확·도재 지지'],
                ['Beveled shoulder', 'PFM, 유지·적합 우수(금속 collar 노출 주의)'],
                ['Knife edge', '치질 보존, 변연 불분명·주조 어려움'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '생물학적 폭경(biologic width)',
              text: '**접합상피 약 1mm + 결합조직 부착 약 2mm**로, 치조정에서 약 3mm를 확보해야 한다. 수복물 변연이 이를 침범하면 치은 염증·골흡수가 생긴다.',
            },
            {
              type: 'paragraph',
              text: '금속도재관(PFM)의 금속–도재 결합은 **화학적 결합 + 기계적 결합 + 압축응력**으로 이루어지며, 합금의 열팽창계수가 도재보다 약간 커야 잔류 압축응력으로 결합이 유리하다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/textbook/histology/hard-tissue-histology/pulp-periodontium', label: '치주조직 조직학', desc: '생물학적 폭경의 기초' },
              ],
            },
          ],
          summary: [
            '유지형태=축방향 탈락 저항(taper 작게), 저항형태=회전 저항(box·groove).',
            '변연: chamfer(주조)·shoulder/beveled shoulder(PFM).',
            '생물학적 폭경(약 3mm) 침범 시 치은염·골흡수.',
          ],
          keyTerms: [
            { term: '생물학적 폭경', en: 'biologic width' },
            { term: 'chamfer · shoulder' },
          ],
          quizCategory: '시술',
        },
        {
          id: 'occlusion-rpd',
          title: '교합학과 가철성 국소의치',
          minutes: 9,
          objectives: [
            '중심위·중심교합과 3대 교합양식을 구분한다.',
            'Kennedy 분류와 RPD의 지지·안정·유지 요소를 설명한다.',
          ],
          blocks: [
            {
              type: 'definition',
              items: [
                { term: '중심위', en: 'centric relation', def: '치아 접촉과 무관한, 과두가 관절융기 후방경사면 전상방에 있는 하악의 기준 위치.' },
                { term: '중심교합', en: 'centric occlusion', def: '하악이 중심위에 있을 때의 교합. 최대교두간접촉위와 일치할 수도 있다.' },
              ],
            },
            {
              type: 'table',
              caption: '교합양식',
              headers: ['양식', '적용'],
              rows: [
                ['양측성 균형교합(BBO)', '총의치 — 작업·균형측 모두 접촉으로 안정'],
                ['군기능(group function)', '자연치 수복 — 작업측 다수 치아 접촉'],
                ['견치유도(상호보호)', '자연치열 — 측방 시 견치가 구치 이개'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Kennedy 분류** — 무치악 부위에 따른 RPD 분류(I 양측 후방연장, II 편측 후방연장, III 중간 결손, IV 전방 결손).',
                'RPD의 3대 요소: **지지(rest)·안정(guiding plane 등)·유지(clasp)**.',
                '임플란트 식립으로 후방연장(Class I/II)을 중간결손(Class III)형으로 전환해 안정성을 높일 수 있다.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: 'RPI clasp와 후방연장 의치',
              text: '후방연장 국소의치는 조직 침하로 지대치에 회전력을 준다. **RPI(근심 rest·proximal plate·I-bar)**는 기능 시 I-bar가 빠지며 지대치 스트레스를 줄여(Class 1 → Class 2 lever) 지대치를 보호한다.',
            },
          ],
          summary: [
            '중심위=과두 기준 위치, 중심교합=중심위에서의 교합.',
            '교합양식: BBO(총의치)·군기능·견치유도(자연치).',
            'RPD 3요소(지지·안정·유지), 후방연장은 RPI로 지대치 보호.',
          ],
          keyTerms: [
            { term: '중심위', en: 'centric relation' },
            { term: 'Kennedy 분류' },
            { term: 'RPI clasp' },
          ],
        },
      ],
    },
  ],
}
