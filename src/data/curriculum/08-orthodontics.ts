import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치과교정학 (Orthodontics)
// ───────────────────────────────────────────────────────────────────────────

export const ORTHODONTICS: Subject = {
  id: 'orthodontics',
  title: '치과교정학',
  titleEn: 'Orthodontics',
  area: 'clinical',
  icon: 'move',
  description:
    '치아·악골의 부정교합을 진단하고 치아 이동·악정형으로 교합과 안모를 개선하는 분야. Angle 분류와 교정력의 생물학을 다룬다.',
  chapters: [
    {
      id: 'malocclusion',
      title: '부정교합과 진단',
      summary: 'Angle 분류와 부정교합의 용어·진단 자료를 정리한다.',
      lessons: [
        {
          id: 'angle-classification',
          title: 'Angle 분류와 부정교합',
          minutes: 9,
          objectives: [
            '제1대구치 관계를 기준으로 한 Angle Class I·II·III를 설명한다.',
            'overjet·overbite·교차교합 등 부정교합 용어를 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: 'Angle 분류는 **상악 제1대구치의 근심협측 교두**와 하악 제1대구치의 관계를 기준으로 교합을 3급으로 나눈다.',
            },
            {
              type: 'figure',
              figure: 'angle-classification',
              caption: 'Angle 분류 — Class I(정상관계) · II(하악 후퇴) · III(하악 전돌)',
            },
            {
              type: 'table',
              caption: 'Angle 분류',
              headers: ['Class', '대구치 관계', '특징'],
              rows: [
                ['I급', '정상 근원심 관계', '대구치 정상, 다른 부정(총생 등) 동반 가능'],
                ['II급', '하악이 후방(원심)', '상악 전돌 양상, 1류(순측경사)·2류(설측경사)'],
                ['III급', '하악이 전방(근심)', '하악 전돌·반대교합 경향'],
              ],
            },
            {
              type: 'definition',
              items: [
                { term: 'Overjet', def: '상하악 전치의 수평 피개량(전후 거리).' },
                { term: 'Overbite', def: '상하악 전치의 수직 피개량.' },
                { term: '교차교합', en: 'crossbite', def: '상하 치열의 협설 관계가 뒤바뀐 상태.' },
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/diseases', label: '부정교합', desc: 'malocclusion 상세' }],
            },
          ],
          summary: [
            'Angle 분류 기준 = 상악 제1대구치 MB 교두.',
            'I급 정상관계, II급 하악 후퇴, III급 하악 전돌.',
            'overjet=수평, overbite=수직 피개량.',
          ],
          keyTerms: [
            { term: 'Angle 분류' },
            { term: 'Overjet · Overbite' },
          ],
          quizCategory: '질환',
        },
      ],
    },
    {
      id: 'ortho-treatment',
      title: '교정치료',
      summary: '교정 장치와 치아 이동의 생물학적 원리를 학습한다.',
      lessons: [
        {
          id: 'ortho-mechanics',
          title: '교정 장치와 치아 이동의 원리',
          minutes: 8,
          objectives: [
            '고정성·가철성·투명교정 장치의 차이를 설명한다.',
            '교정력에 의한 골개조(압박측·견인측)를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치아에 지속적인 약한 힘이 가해지면 치주인대를 통해 골개조가 일어나 치아가 이동한다. **압박측은 골흡수, 견인측은 골침착**이 일어난다.',
            },
            {
              type: 'table',
              caption: '교정 장치 분류',
              headers: ['장치', '특징'],
              rows: [
                ['고정성(브라켓·와이어)', '3차원 정밀 이동, 대부분의 증례'],
                ['가철성', '단순 이동·습관 교정, 성장기 보조'],
                ['투명교정(clear aligner)', '심미·탈착 편의, 적응증 제한'],
                ['악정형 장치', '성장기 악골 성장 조절(헤드기어·기능적 장치)'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '치아 이동의 생물학',
              text: '**가볍고 지속적인 힘**이 이상적이다. 과도한 힘은 초자양변성(hyalinization)·치근흡수를 유발해 오히려 이동을 지연시킨다.',
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '유지(retention)',
              text: '교정 후에는 재발(relapse) 경향이 있어 **유지장치(retainer)**가 필수다. 치주·골 개조가 안정화될 때까지 유지가 필요하다.',
            },
            {
              type: 'crossref',
              links: [{ to: '/procedures', label: '교정치료', desc: 'orthodontics 개요' }],
            },
          ],
          summary: [
            '교정력 → 압박측 골흡수·견인측 골침착으로 치아 이동.',
            '가볍고 지속적인 힘이 이상적(과도한 힘은 치근흡수).',
            '교정 후 재발 방지를 위한 유지장치 필수.',
          ],
          keyTerms: [
            { term: '골개조', en: 'bone remodeling' },
            { term: '유지장치', en: 'retainer' },
          ],
        },
      ],
    },
  ],
}
