import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치주학 (Periodontology)
// ───────────────────────────────────────────────────────────────────────────

export const PERIODONTOLOGY: Subject = {
  id: 'periodontology',
  title: '치주학',
  titleEn: 'Periodontology',
  area: 'clinical',
  icon: 'activity',
  description:
    '치아를 지지하는 치주조직의 질환(치은염·치주염)의 병태·진단·치료를 다룬다. 성인 치아상실의 주요 원인을 관리하는 핵심 임상 영역이다.',
  chapters: [
    {
      id: 'perio-disease',
      title: '치주조직과 치주질환',
      summary: '건강한 치주조직, 치은염과 치주염의 병태·분류를 정리한다.',
      lessons: [
        {
          id: 'gingivitis',
          title: '건강한 치주조직과 치은염',
          minutes: 8,
          objectives: [
            '건강한 치은의 임상 소견과 정상 열구 깊이를 설명한다.',
            '치은염의 가역성과 치주염으로의 진행 가능성을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '건강한 치은은 **산호색(coral pink)**·점몰(stippling)을 보이고 열구 깊이는 **1–3mm**이다. 치면세균막이 축적되면 **치은염(gingivitis)** — 가역적 염증이 생긴다.',
            },
            {
              type: 'figure',
              figure: 'periodontium-pocket',
              caption: '건강한 치은열구(좌)와 치주낭(우)의 비교 — 부착소실의 유무',
            },
            {
              type: 'table',
              caption: '건강 vs 치은염',
              headers: ['소견', '건강', '치은염'],
              rows: [
                ['색', '산호색', '발적(붉음)'],
                ['형태', '날카로운 치간유두', '부종·둥글어짐'],
                ['출혈(BOP)', '없음', '탐침 시 출혈'],
                ['부착소실', '없음', '없음(가역적)'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '핵심 — 가역성',
              text: '치은염은 **부착소실이 없어** 세균막 제거(스케일링·구강위생)로 완전히 회복된다. 그러나 방치 시 일부가 치주염으로 진행한다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/diseases', label: '치은염', desc: 'gingivitis 상세' },
                { to: '/procedures', label: '스케일링', desc: '치면세균막·치석 제거' },
              ],
            },
          ],
          summary: [
            '건강한 치은: 산호색·점몰·열구 1–3mm·BOP 없음.',
            '치은염 = 부착소실 없는 가역적 염증.',
            '세균막 제거로 회복되나 방치 시 치주염 진행.',
          ],
          keyTerms: [
            { term: '탐침 시 출혈', en: 'BOP' },
            { term: '점몰', en: 'stippling' },
          ],
          quizCategory: '질환',
        },
        {
          id: 'periodontitis',
          title: '치주염 — 병태와 진단',
          minutes: 9,
          objectives: [
            '치주염에서 치주낭·부착소실·골소실의 관계를 설명한다.',
            '치주낭 측정·방사선 등 진단 지표를 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치주염은 치은염이 진행해 **부착소실(CAL)**과 **치조골 흡수**가 일어난 비가역적 질환이다. 결합조직 부착이 무너지며 **치주낭(periodontal pocket)**이 형성된다.',
            },
            {
              type: 'definition',
              items: [
                { term: '치주낭 깊이', en: 'PD', def: '치은연정~낭저 깊이. 4mm 이상이면 병적 가능성.' },
                { term: '임상부착수준', en: 'CAL', def: 'CEJ~낭저 거리. 실제 조직 파괴량을 반영(진단의 핵심).' },
                { term: '동요도', en: 'mobility', def: '골소실·PDL 손상으로 치아가 흔들리는 정도.' },
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '진단 지표',
              items: [
                '6점 치주낭 측정(probing) + BOP로 활성도 평가.',
                '방사선으로 골소실 양상(수평형/수직형)과 정도 확인.',
                '2017 분류: Stage(중증도 I–IV) × Grade(진행속도 A–C)로 기술.',
              ],
            },
            {
              type: 'callout',
              variant: 'compare',
              title: '치은염 vs 치주염',
              items: [
                '치은염: 부착소실 ✗, **가역적**.',
                '치주염: 부착소실·골소실 ✓, **비가역적**(치료는 진행 정지·유지).',
              ],
            },
          ],
          summary: [
            '치주염 = 부착소실 + 골흡수 + 치주낭(비가역).',
            'CAL이 실제 조직 파괴를 반영하는 핵심 지표.',
            '2017 분류는 Stage × Grade로 기술.',
          ],
          keyTerms: [
            { term: '치주낭', en: 'periodontal pocket' },
            { term: '임상부착수준', en: 'CAL' },
          ],
          quizCategory: '질환',
        },
      ],
    },
    {
      id: 'perio-treatment',
      title: '치주치료',
      summary: '비외과·외과·유지치주치료의 단계와 목표를 학습한다.',
      lessons: [
        {
          id: 'perio-therapy',
          title: '치주치료의 단계',
          minutes: 8,
          objectives: [
            '치주치료의 4단계(원인제거–교정–외과–유지)를 순서대로 설명한다.',
            'SRP의 목표와 유지치주치료(SPT)의 중요성을 이해한다.',
          ],
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**1단계(원인제거)** — 구강위생교육, 스케일링·치근활택(SRP)으로 세균막·치석 제거.',
                '**2단계(교정·재평가)** — 치료 반응 재평가, 교합조정·수복.',
                '**3단계(외과)** — 잔존 낭·골결손에 치주판막·골이식·재생술(GTR).',
                '**4단계(유지, SPT)** — 정기 내원으로 재발 방지, 장기 예후의 핵심.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: 'SRP의 목표',
              text: '치근면의 세균막·치석·내독소를 제거해 **생물학적으로 적합한 치근면**을 만들고 치은의 염증을 해소하는 것. 대부분의 경도·중등도 치주염은 비외과적 SRP로 관리된다.',
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '주의',
              text: '치주치료의 성패는 결국 **환자의 자가 구강위생과 정기 유지관리**에 달려 있다. 유지치주치료를 소홀히 하면 재발한다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '스케일링·치주수술', desc: 'scaling · periodontal-surgery' },
              ],
            },
          ],
          summary: [
            '치주치료 4단계: 원인제거(SRP) → 재평가 → 외과 → 유지(SPT).',
            '대부분의 치주염은 비외과적 SRP로 관리.',
            '장기 예후는 자가 위생 + 정기 유지에 좌우.',
          ],
          keyTerms: [
            { term: '치근활택', en: 'SRP' },
            { term: '유지치주치료', en: 'SPT' },
          ],
          quizCategory: '시술',
        },
      ],
    },
  ],
}
