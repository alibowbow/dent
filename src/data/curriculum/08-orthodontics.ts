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
    {
      id: 'diagnosis-clinical',
      title: '교정 진단과 임상',
      summary: '두부규격·모형 분석과 고정원·치아이동·유지의 임상 원리를 심화한다.',
      lessons: [
        {
          id: 'cephalometric',
          title: '두부규격분석과 모형분석',
          minutes: 9,
          objectives: [
            'SNA·SNB·ANB 등 전후방 분석 지표를 해석한다.',
            '모형분석(치아 크기·공간)과 성장 평가의 원리를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '교정 진단은 **두부규격방사선(cephalometric)** 분석으로 골격 부조화를, **모형분석**으로 치열 공간 문제를 평가한다.',
            },
            {
              type: 'definition',
              items: [
                { term: 'SNA · SNB', def: '상악(SNA)·하악(SNB)의 전후방 위치.' },
                { term: 'ANB', def: 'SNA − SNB. 크면(+) 골격성 2급, 음수면 골격성 3급 경향.' },
                { term: 'Wits 분석', def: '교합평면에 내린 A·B점 수선(AO·BO)의 전후 관계로 전후방 부조화 평가.' },
              ],
            },
            {
              type: 'list',
              items: [
                '**Bolton 분석** — 상·하악 치아 폭경 비로 치아 크기 부조화를 평가(전치부 비 약 77%).',
                '**공간분석** — 가용공간 − 필요공간. 부족량이 클수록(약 10mm↑) 발치 경향.',
                '성장 평가 — 수완부 방사선의 **종자뼈(sesamoid) 출현**이 사춘기 성장급증의 신호.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              text: 'ANB·Wits로 전후방(2급/3급), ODI 등으로 수직(과개/개방교합) 경향을 함께 본 뒤 발치·비발치를 결정한다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/textbook/radiology/projection/panorama', label: '두부규격·파노라마', desc: '영상 진단' },
              ],
            },
          ],
          summary: [
            'ANB(+)=2급, ANB(−)=3급, Wits로 보완.',
            'Bolton(치아 크기)·공간분석(발치 결정)으로 모형 평가.',
            '종자뼈 출현은 사춘기 성장급증의 지표.',
          ],
          keyTerms: [
            { term: 'ANB · Wits' },
            { term: 'Bolton 분석' },
          ],
        },
        {
          id: 'anchorage-retention',
          title: '고정원·치아이동과 유지',
          minutes: 8,
          objectives: [
            '교정력의 원리와 치근흡수 위험요인을 설명한다.',
            '고정원(TAD)과 투명교정의 적응, 유지·재발을 이해한다.',
          ],
          blocks: [
            {
              type: 'list',
              items: [
                '이상적 교정력은 **약하고 지속적인 힘**이다(강한 힘은 치근흡수·괴사 유발).',
                '치아 이동 시 **압박측 골흡수·긴장측 골침착**이 일어난다.',
                '치근흡수 위험요인: 압하(intrusion), 치체이동보다 경사이동, 긴 이동거리, 악간 고무줄.',
              ],
            },
            {
              type: 'definition',
              items: [
                { term: '고정원', en: 'anchorage', def: '교정력의 반작용에 저항하는 단위.' },
                { term: '골성 고정원(TAD)', en: 'mini-screw', def: '치조골에 식립하는 미니스크류. 절대 고정원으로 압하 등에 유리.' },
              ],
            },
            {
              type: 'table',
              caption: '투명교정(clear aligner)',
              headers: ['적응', '비적응'],
              rows: [
                ['순·설측 경사이동, 마무리', '전치 정출, 30°↑ 회전'],
                ['경미한 배열', '치근 토크 조절, 구치부 반대교합'],
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '유지와 재발',
              text: '교정 후 치아는 원래 위치로 돌아가려 하므로 **유지장치(retainer)**가 필수다. 안정 요소로 약간의 **과교정(overcorrection)**을 주며, 치주·골 재형성에는 수개월~1년 이상이 걸린다.',
            },
          ],
          summary: [
            '약하고 지속적인 힘 → 압박측 흡수·긴장측 침착.',
            'TAD(미니스크류)는 절대 고정원, 투명교정은 적응 제한.',
            '교정 후 재발 방지를 위해 유지장치·과교정.',
          ],
          keyTerms: [
            { term: '고정원', en: 'anchorage' },
            { term: '골성 고정원', en: 'TAD' },
          ],
        },
      ],
    },
  ],
}
