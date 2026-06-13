import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치아형태학 (Dental Morphology)
// ───────────────────────────────────────────────────────────────────────────

export const MORPHOLOGY: Subject = {
  id: 'morphology',
  title: '치아형태학',
  titleEn: 'Dental Morphology',
  area: 'basic',
  icon: 'shapes',
  description:
    '치아의 외형·내부 구조, 방향·치면 용어, 치아 종류별 형태 특징과 치열·교합의 기초를 다룬다. 모든 임상 과목의 해부학적 토대다.',
  chapters: [
    {
      id: 'intro',
      title: '치아형태학 총론',
      summary: '치아의 구성, 방향·치면 용어, 치아 종류와 치식(dental formula)을 정리한다.',
      lessons: [
        {
          id: 'tooth-components',
          title: '치아의 구성과 경조직',
          minutes: 8,
          objectives: [
            '치관·치경·치근의 구분과 백악-법랑 경계(CEJ)의 의미를 설명한다.',
            '법랑질·상아질·백악질·치수의 위치와 특성을 비교한다.',
            '임상치관과 해부학적 치관의 차이를 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치아는 구강에 노출된 **치관(crown)**, 잇몸 선 부위의 **치경(cervix)**, 치조골에 매립된 **치근(root)**으로 나뉜다. 치관과 치근의 경계는 법랑질과 백악질이 만나는 **백악-법랑 경계(CEJ, cervical line)**이다.',
            },
            {
              type: 'definition',
              items: [
                { term: '해부학적 치관', en: 'anatomical crown', def: '법랑질로 덮인 부분 전체. CEJ를 기준으로 고정된다.' },
                { term: '임상치관', en: 'clinical crown', def: '실제 구강에 노출되어 보이는 부분. 치은 퇴축 시 길어진다.' },
                { term: 'CEJ', en: 'cemento-enamel junction', def: '법랑질–백악질 경계선. 치주 부착수준 측정의 해부학적 기준.' },
              ],
            },
            {
              type: 'figure',
              figure: 'tooth-cross-section',
              caption: '단근치의 종단면 — 법랑질·상아질·치수·백악질·치주조직의 위치 관계',
            },
            {
              type: 'table',
              caption: '치아 경조직 4종 비교',
              headers: ['조직', '무기질 함량', '형성 세포', '특징'],
              rows: [
                ['법랑질', '약 96%', '법랑모세포', '인체 최경조직, 형성 후 재생 불가, 무세포·무신경'],
                ['상아질', '약 70%', '상아모세포', '치아 부피의 대부분, 상아세관으로 감각 전달, 평생 형성'],
                ['백악질', '약 45–50%', '백악모세포', '치근 표면, 치주인대 부착, 혈관 없음'],
                ['치수', '연조직', '— ', '신경·혈관·결합조직, 영양·감각·방어 담당'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상 포인트',
              items: [
                '법랑질은 신경이 없어 초기 우식은 통증이 없다 → 정기검진·시진의 중요성.',
                '상아세관이 노출되면(치경부 마모, 치은퇴축) 지각과민이 발생한다.',
                'CEJ 기준 치주낭 깊이·부착소실(CAL)이 치주 진단의 핵심 지표다.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/anatomy', label: '치아 해부학', desc: '경조직·치주조직을 인터랙티브 단면도로 학습' },
              ],
            },
          ],
          summary: [
            '치아 = 치관 + 치경 + 치근, 경계는 CEJ.',
            '경조직은 법랑질 > 상아질 > 백악질 순으로 단단하다.',
            '법랑질은 무신경, 상아질·치수는 통증을 전달한다.',
          ],
          keyTerms: [
            { term: '백악-법랑 경계', en: 'CEJ' },
            { term: '법랑질', en: 'enamel' },
            { term: '상아세관', en: 'dentinal tubule' },
          ],
          quizCategory: '해부',
        },
        {
          id: 'directional-terms',
          title: '방향 용어와 치면(surface)',
          minutes: 7,
          objectives: [
            '근심·원심·협(순)·설(구개)·교합(절단) 등 방향 용어를 정확히 사용한다.',
            '전치부와 구치부에서 치면 명칭이 어떻게 달라지는지 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치면(surface)은 치아를 바라보는 **방향**으로 이름 붙인다. 정중선(midline)을 기준으로 가까운 쪽이 **근심(mesial)**, 먼 쪽이 **원심(distal)**이다.',
            },
            {
              type: 'table',
              caption: '치면 명칭 — 전치부 vs 구치부',
              headers: ['방향', '전치부', '구치부'],
              rows: [
                ['정중선 쪽', '근심면(mesial)', '근심면(mesial)'],
                ['정중선 반대', '원심면(distal)', '원심면(distal)'],
                ['바깥(볼/입술)', '순면(labial)', '협면(buccal)'],
                ['안쪽(혀/입천장)', '설면 / 구개면', '설면 / 구개면'],
                ['씹는 면', '절단연(incisal)', '교합면(occlusal)'],
              ],
            },
            {
              type: 'callout',
              variant: 'mnemonic',
              title: '암기 팁',
              items: [
                '상악 안쪽 = **구개면(palatal)**, 하악 안쪽 = **설면(lingual)**.',
                '전치는 “자르는” 절단연, 구치는 “씹는” 교합면.',
                '인접면(근심·원심) = 옆 치아와 접촉하는 면 → 인접면 우식 호발.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/anatomy', label: '치면 인터랙티브 학습', desc: '근심·원심·협·설·교합면을 그림으로 확인' },
              ],
            },
          ],
          summary: [
            '근심=정중선 쪽, 원심=먼 쪽.',
            '바깥면은 전치 순면/구치 협면, 안쪽면은 상악 구개·하악 설면.',
            '씹는 면은 전치 절단연·구치 교합면.',
          ],
          keyTerms: [
            { term: '근심', en: 'mesial' },
            { term: '원심', en: 'distal' },
            { term: '교합면', en: 'occlusal' },
          ],
        },
        {
          id: 'tooth-types-formula',
          title: '치아의 종류와 치식(dental formula)',
          minutes: 8,
          objectives: [
            '절치·견치·소구치·대구치의 기능과 형태 차이를 설명한다.',
            '영구치·유치의 치식과 총 개수를 암기한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치아는 기능에 따라 4종류로 나뉜다. 앞에서 뒤로 갈수록 **절단 → 찢기 → 분쇄**로 역할이 바뀐다.',
            },
            {
              type: 'list',
              items: [
                '**절치(앞니)** — 음식을 끊음, 편평한 절단연, 단근.',
                '**견치(송곳니)** — 음식을 찢음, 1개의 뾰족한 첨두, 구강에서 가장 긴 치근.',
                '**소구치(작은어금니)** — 분쇄 보조, 보통 2교두(이첨치), 유치에는 없음.',
                '**대구치(큰어금니)** — 분쇄의 중심, 4–5교두, 넓은 교합면.',
              ],
            },
            {
              type: 'definition',
              items: [
                {
                  term: '영구치 치식',
                  en: '2-1-2-3',
                  def: '악궁 1/4분악당 절치2·견치1·소구치2·대구치3 → 총 32개.',
                },
                {
                  term: '유치 치식',
                  en: '2-1-0-2',
                  def: '분악당 절치2·견치1·소구치0·유구치2 → 총 20개(소구치 없음).',
                },
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '핵심 숫자',
              items: ['영구치 32개(사랑니 제외 28개)', '유치 20개', '제1대구치 = “6세 구치”, 가장 먼저 나는 영구치'],
            },
            {
              type: 'crossref',
              links: [
                { to: '/teeth', label: '치아 도감', desc: '52개 치아를 치식도에서 선택해 상세 확인' },
                { to: '/notation', label: '치아 표기법', desc: 'FDI·Universal·Palmer 비교' },
              ],
            },
          ],
          summary: [
            '치아 4종: 절치·견치·소구치·대구치(기능 순으로 분화).',
            '영구치 32개(치식 2-1-2-3), 유치 20개(2-1-0-2).',
            '유치에는 소구치가 없고 유구치가 그 자리를 대신한다.',
          ],
          keyTerms: [
            { term: '치식', en: 'dental formula' },
            { term: '이첨치', en: 'bicuspid' },
          ],
          quizCategory: '해부',
        },
      ],
    },
    {
      id: 'anterior',
      title: '전치부 형태 (절치·견치)',
      summary: '절치와 견치의 외형·치근·기능적 특징과 임상적 의의를 학습한다.',
      lessons: [
        {
          id: 'incisors',
          title: '절치의 형태',
          minutes: 7,
          objectives: [
            '상·하악 중절치·측절치의 크기 순서와 형태 차이를 설명한다.',
            'mamelon, 설면결절, 사절흔 등 절치의 형태 구조를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '절치는 끌(chisel) 모양의 단근치로, **상악 중절치**가 가장 크고 **하악 중절치**가 구강에서 가장 작다.',
            },
            {
              type: 'table',
              caption: '절치 4종 크기·특징',
              headers: ['치아', '특징'],
              rows: [
                ['상악 중절치', '치관 폭이 가장 넓음, 심미의 중심, 맹출 직후 mamelon'],
                ['상악 측절치', '왜소치(peg lateral)·선천결손 호발, 설면 와 우식 주의'],
                ['하악 중절치', '구강에서 가장 작고 좌우 대칭, 측절치와 감별 어려움'],
                ['하악 측절치', '중절치보다 약간 크고 원심으로 회전'],
              ],
            },
            {
              type: 'definition',
              items: [
                { term: 'Mamelon', def: '맹출 직후 절단연에 보이는 3개의 결절. 마모로 사라진다.' },
                { term: '설면결절', en: 'cingulum', def: '전치 설면 치경부의 융기. 측절치에서 깊은 설면 와를 형성하기도 한다.' },
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/teeth', label: '도감에서 절치 보기', desc: '11·21·31·41 등 선택' }],
            },
          ],
          summary: [
            '크기: 상악 중절치 > 상악 측절치 > 하악 측절치 > 하악 중절치.',
            '상악 측절치는 형태 변이(왜소치)·선천결손이 잦다.',
            'mamelon은 맹출 직후 절단연의 정상 구조다.',
          ],
          keyTerms: [
            { term: '설면결절', en: 'cingulum' },
            { term: '왜소치', en: 'peg lateral' },
          ],
        },
        {
          id: 'canines',
          title: '견치의 형태',
          minutes: 6,
          objectives: [
            '견치의 형태적 특징과 “구강에서 가장 긴 치아”인 이유를 설명한다.',
            '견치 유도(canine guidance)의 기능적 의의를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '견치는 1개의 뾰족한 **첨두(cusp tip)**와 가장 긴 단근을 가져, 측방운동 시 교합을 유도하고 다른 치아를 보호한다(**견치 유도**).',
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상적 의의',
              items: [
                '치근이 길고 골 지지가 좋아 “코너스톤(주춧돌)”으로 불린다.',
                '매복 빈도가 높아(특히 상악) 교정·외과적 견인의 대상이 된다.',
                '견치 유도가 상실되면 구치에 측방력이 집중되어 교모·파절 위험이 커진다.',
              ],
            },
          ],
          summary: [
            '견치 = 1첨두·최장 치근, 측방운동 시 교합 유도.',
            '상악 견치는 매복 빈도가 높다.',
          ],
          keyTerms: [{ term: '견치 유도', en: 'canine guidance' }],
        },
      ],
    },
    {
      id: 'posterior',
      title: '구치부 형태 (소구치·대구치)',
      summary: '소구치·대구치의 교두·치근·교합면 구조와 임상 의의를 학습한다.',
      lessons: [
        {
          id: 'premolars',
          title: '소구치의 형태',
          minutes: 7,
          objectives: [
            '상·하악 소구치의 교두·치근 수 차이를 설명한다.',
            '상악 제1소구치가 교정 발치 1순위가 되는 형태적 이유를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '소구치는 보통 협·설 **2교두**를 가진 이첨치다. 상악 제1소구치는 치근이 **협·구개 2개**로 분지되는 경우가 많다.',
            },
            {
              type: 'table',
              caption: '소구치 비교',
              headers: ['치아', '치근', '교두'],
              rows: [
                ['상악 제1소구치', '2근(협·구개) 흔함', '협>설, 근심협측 함요'],
                ['상악 제2소구치', '단근', '협·설 교두 크기 균등'],
                ['하악 제1소구치', '단근', '협측 교두 큼, 횡주융선'],
                ['하악 제2소구치', '단근', '2교두형 또는 3교두 Y형 변이'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              items: ['상악 제1소구치 = 2근관 흔함 + 교정 발치 1순위(중간 위치·기능 손실 최소).'],
            },
          ],
          summary: [
            '소구치 = 이첨치(협·설 2교두).',
            '상악 제1소구치는 2치근(협·구개)이 흔하다.',
            '하악 제2소구치는 교두 수 변이(2/3교두)가 있다.',
          ],
          keyTerms: [{ term: '횡주융선', en: 'transverse ridge' }],
        },
        {
          id: 'molars',
          title: '대구치의 형태',
          minutes: 8,
          objectives: [
            '상악(3근)·하악(2근) 대구치의 치근·교두 구성을 비교한다.',
            'Carabelli 결절, MB2 근관 등 임상적으로 중요한 형태 변이를 설명한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '대구치는 넓은 교합면과 다수의 교두·치근을 가져 저작의 중심이 된다. **상악은 3근(2협측·1구개)**, **하악은 2근(근심·원심)**이 전형적이다.',
            },
            {
              type: 'table',
              caption: '제1대구치 비교',
              headers: ['', '상악 제1대구치', '하악 제1대구치'],
              rows: [
                ['치근', '3근(MB·DB·구개)', '2근(근심·원심)'],
                ['교두', '4교두 + Carabelli', '5교두(협3·설2)'],
                ['근관', '3–4 (MB2 빈발)', '3–4'],
                ['맹출', '6–7세', '6–7세'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상 포인트',
              items: [
                '상악 제1대구치 근심협측근의 **MB2 근관**은 놓치기 쉬운 추가 근관 → 근관치료 실패 원인.',
                '제1대구치는 가장 먼저 맹출하고 우식 호발 → 실란트 1순위 대상.',
                'Carabelli 결절은 상악 대구치 근심설측 교두의 정상 변이다.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '근관치료·실란트', desc: '관련 시술 단계 확인' },
                { to: '/teeth', label: '도감에서 16·36 보기' },
              ],
            },
          ],
          summary: [
            '상악 대구치 3근, 하악 대구치 2근.',
            '하악 제1대구치는 5교두로 하악 최대 치아.',
            'MB2 근관·Carabelli 결절은 대표적 형태 변이.',
          ],
          keyTerms: [
            { term: 'Carabelli 결절', en: 'cusp of Carabelli' },
            { term: 'MB2 근관' },
          ],
          quizCategory: '해부',
        },
      ],
    },
  ],
}
