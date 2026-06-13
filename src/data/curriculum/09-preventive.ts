import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 예방치학·공중구강보건 (Preventive & Public Health Dentistry)
// ───────────────────────────────────────────────────────────────────────────

export const PREVENTIVE: Subject = {
  id: 'preventive',
  title: '예방치학·공중구강보건',
  titleEn: 'Preventive & Public Health Dentistry',
  area: 'public',
  icon: 'shield-check',
  description:
    '질병 발생 전에 개입하는 예방의 원리(불소·실란트·세균막 관리)와 인구집단 단위의 구강건강 증진을 다룬다.',
  chapters: [
    {
      id: 'caries-prevention',
      title: '우식 예방',
      summary: '불소·실란트·식이조절 등 우식 예방의 핵심 수단을 정리한다.',
      lessons: [
        {
          id: 'fluoride',
          title: '불소와 치아우식 예방',
          minutes: 8,
          objectives: [
            '불소의 우식 예방 기전(재광화·내산성·항균)을 설명한다.',
            '전신적·국소적 불소 적용법과 과량의 위험을 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '불소는 ① 법랑질을 **내산성 플루오라파타이트**로 전환하고 ② 초기 병소의 **재광화**를 촉진하며 ③ 세균의 산 생성을 억제해 우식을 예방한다.',
            },
            {
              type: 'table',
              caption: '불소 적용 방법',
              headers: ['구분', '방법'],
              rows: [
                ['전신적', '수돗물 불소화, 불소 정제(현재는 국소 강조)'],
                ['국소적(전문가)', '불소 바니시·겔·폼(고농도, 정기 도포)'],
                ['국소적(자가)', '불소 치약·가글(일상 사용)'],
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '과량의 위험',
              items: [
                '발육기 만성 과량 → **치아 불소증**(법랑질 반점·착색).',
                '급성 과량 섭취(소아) → 오심·구토 등 중독 → 보관·용량 주의.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              text: '현대 불소 예방의 주된 기전은 “전신(섭취)”보다 **국소(치면 접촉)에 의한 재광화·내산성**으로 이해된다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '불소도포·실란트', desc: 'fluoride · sealant' },
                { to: '/diseases', label: '치아우식증', desc: '예방 항목' },
              ],
            },
          ],
          summary: [
            '불소: 내산성↑·재광화↑·세균 산생성↓.',
            '전신(수돗물) + 국소(치약·바니시) 병용.',
            '발육기 과량은 불소증, 급성 과량은 중독 위험.',
          ],
          keyTerms: [
            { term: '플루오라파타이트', en: 'fluorapatite' },
            { term: '불소증', en: 'fluorosis' },
          ],
          quizCategory: '시술',
        },
        {
          id: 'sealant-diet',
          title: '치면열구전색과 식이조절',
          minutes: 6,
          objectives: [
            '실란트의 적응증과 작용 원리를 설명한다.',
            '우식 예방을 위한 식이 지도의 핵심을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '**치면열구전색(sealant)**은 우식이 호발하는 구치 교합면의 깊은 소와열구를 미리 메워 세균·기질의 정체를 차단하는 예방술이다.',
            },
            {
              type: 'list',
              items: [
                '**적응증** — 깊은 소와열구를 가진 (유)구치, 특히 맹출 직후 제1대구치.',
                '**원리** — 열구를 물리적으로 폐쇄해 세균막 형성·산 정체를 차단.',
                '**식이** — 설탕 섭취 “양”보다 **빈도**가 더 중요(잦은 간식 = 잦은 산 노출).',
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상 포인트',
              items: [
                '맹출 직후 우식 위험이 가장 높은 시기에 적용 효과가 크다.',
                '불소(평활면) + 실란트(소와열구)는 상호보완적이다.',
                '음용수·간식 빈도 조절과 자일리톨 등 대체감미료 활용.',
              ],
            },
          ],
          summary: [
            '실란트는 구치 소와열구를 물리적으로 폐쇄해 예방.',
            '불소(평활면)와 실란트(열구)는 상호보완.',
            '식이는 당의 양보다 섭취 빈도가 더 중요.',
          ],
          keyTerms: [
            { term: '치면열구전색', en: 'sealant' },
            { term: '자일리톨', en: 'xylitol' },
          ],
        },
      ],
    },
    {
      id: 'oral-hygiene',
      title: '치면세균막 관리',
      summary: '칫솔질·치간관리 등 자가 구강위생의 원리를 학습한다.',
      lessons: [
        {
          id: 'plaque-control',
          title: '치면세균막 관리와 구강위생',
          minutes: 7,
          objectives: [
            '치면세균막이 우식·치주질환의 공통 원인임을 설명한다.',
            '올바른 칫솔질법과 치간 청결의 중요성을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치면세균막(plaque biofilm)은 우식과 치주질환 **공통의 1차 원인**이다. 따라서 기계적 제거(칫솔질·치간세정)가 예방의 기본이다.',
            },
            {
              type: 'list',
              items: [
                '**칫솔질** — 치경부·치은연을 향한 방법(예: 바스법)으로 하루 2회 이상.',
                '**치간 청결** — 칫솔이 닿지 않는 인접면은 치실·치간칫솔로 보완.',
                '**보조** — 불소 치약 사용, 필요 시 항균 가글(보조적).',
                '**점검** — 세균막 착색제로 잔존 부위를 확인·교육.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              text: '아무리 좋은 술식·보철도 **환자의 일상 세균막 관리**가 따라오지 않으면 우식·치주질환이 재발한다. 예방의 주체는 결국 환자다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '스케일링', desc: '전문가 세균막·치석 제거' },
                { to: '/quiz', label: '학습 퀴즈', desc: '예방·시술 영역 점검' },
              ],
            },
          ],
          summary: [
            '치면세균막 = 우식·치주질환 공통 원인.',
            '칫솔질 + 치간세정으로 기계적 제거가 기본.',
            '예방의 최종 주체는 환자의 일상 관리.',
          ],
          keyTerms: [
            { term: '바스법', en: 'Bass technique' },
            { term: '치간칫솔' },
          ],
        },
      ],
    },
  ],
}
