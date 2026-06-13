import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 구강악안면외과학 (Oral & Maxillofacial Surgery)
// ───────────────────────────────────────────────────────────────────────────

export const SURGERY: Subject = {
  id: 'surgery',
  title: '구강악안면외과학',
  titleEn: 'Oral & Maxillofacial Surgery',
  area: 'clinical',
  icon: 'slice',
  description:
    '발치를 비롯한 구강·악안면 영역의 외과적 처치를 다룬다. 국소마취·발치 술식·매복치 관리와 합병증 예방이 핵심이다.',
  chapters: [
    {
      id: 'extraction',
      title: '발치와 외과 기본',
      summary: '발치의 적응증·금기, 표준 술식과 발치 후 관리·합병증을 정리한다.',
      lessons: [
        {
          id: 'extraction-principles',
          title: '발치의 적응증·금기와 술식',
          minutes: 8,
          objectives: [
            '발치의 적응증과 전신적·국소적 금기를 구분한다.',
            '단순발치의 단계와 발치 후 지혈·주의사항을 설명한다.',
          ],
          blocks: [
            {
              type: 'list',
              items: [
                '**적응증** — 보존 불가 우식·치주염, 치료 불가 파절, 매복·과잉치, 교정·보철 목적.',
                '**국소 금기/주의** — 급성 감염 부위, 방사선 조사 부위(골괴사 위험), 악성종양 의심부.',
                '**전신 금기/주의** — 조절 안 된 당뇨·고혈압, 출혈성 질환·항응고제, 골다공증 BP 제제(MRONJ).',
              ],
            },
            {
              type: 'steps',
              items: [
                '병력·전신상태 평가 및 방사선 확인',
                '국소마취(침윤/전달)',
                '치주인대 절단·치아 탈구(elevator)',
                '겸자(forceps)로 협설·회전운동하며 발거',
                '발치와 소파·압박 지혈, 봉합(필요 시)',
                '거즈 물기·주의사항 교육(출혈·종창·통증 관리)',
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '발치 후 주의',
              items: [
                '발치와 혈병(blood clot) 보호 — 강한 헹굼·흡연·빨대 금지.',
                '혈병 소실 시 **건성발치와(dry socket)** → 심한 통증.',
                '비스포스포네이트 복용력은 반드시 확인(MRONJ 위험).',
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/procedures', label: '발치', desc: 'extraction 시술 단계' }],
            },
          ],
          summary: [
            '발치 적응증: 보존불가 치아·매복·교정/보철 목적.',
            '항응고제·BP 제제·조절 안 된 전신질환은 주의·금기.',
            '발치 후 혈병 보호가 치유의 핵심(건성발치와 예방).',
          ],
          keyTerms: [
            { term: '건성발치와', en: 'dry socket' },
            { term: 'MRONJ' },
          ],
          quizCategory: '시술',
        },
        {
          id: 'impacted-teeth',
          title: '매복치와 합병증',
          minutes: 7,
          objectives: [
            '하악 제3대구치 매복의 분류와 발치 적응증을 설명한다.',
            '하치조신경 손상 등 매복치 발치 합병증을 인지한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '**하악 제3대구치(사랑니)**는 공간 부족으로 매복이 흔하다. 매복 방향(근심·수평·수직·원심)과 깊이에 따라 난이도와 합병증 위험이 달라진다.',
            },
            {
              type: 'callout',
              variant: 'key',
              title: '예방적/치료적 발치 적응증',
              items: [
                '반복되는 지치주위염(pericoronitis).',
                '인접 제2대구치의 우식·치근흡수 유발.',
                '낭종·종양 동반, 교정·보철 계획상 필요.',
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '주요 합병증',
              items: [
                '**하치조신경·설신경 손상** → 하순·혀 감각이상(파노라마/CBCT로 근접 평가).',
                '상악 매복은 상악동 천공·치아 변위 위험.',
                '출혈·감염·인접치 손상·악골 골절(드묾).',
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/teeth', label: '제3대구치 해부', desc: '18·28·38·48 확인' }],
            },
          ],
          summary: [
            '사랑니 매복은 방향·깊이로 난이도가 결정된다.',
            '반복 지치주위염·인접치 손상은 발치 적응증.',
            '하치조신경 손상이 대표 합병증 → 영상 평가 필수.',
          ],
          keyTerms: [
            { term: '지치주위염', en: 'pericoronitis' },
            { term: '하치조신경', en: 'IAN' },
          ],
        },
      ],
    },
    {
      id: 'infection-healing',
      title: '치성감염·신경손상과 창상치유',
      summary: '공간감염의 확산, 발치 후 신경손상·합병증과 봉합·창상치유를 학습한다.',
      lessons: [
        {
          id: 'fascial-infection',
          title: '치성감염과 공간감염',
          minutes: 9,
          objectives: [
            '봉와직염과 농양을 임상적으로 감별한다.',
            'Ludwig angina와 근막간극 감염의 위험성·처치 원칙을 설명한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '봉와직염 vs 농양',
              headers: ['항목', '봉와직염(cellulitis)', '농양(abscess)'],
              rows: [
                ['경계', '미만성(diffuse)', '국한(localized)'],
                ['촉진', 'board-like(판상)', 'fluctuant(파동성)'],
                ['농(pus)', '없음', '있음'],
                ['세균', '호기·혐기 혼합', '혐기성'],
              ],
            },
            {
              type: 'paragraph',
              text: '치성감염은 **급성염증 → 봉와직염 → 농양**으로 진행한다. 봉와직염은 광범위하게 빠르게 확산하므로 농양보다 위중할 수 있다.',
            },
            {
              type: 'callout',
              variant: 'caution',
              title: 'Ludwig angina',
              text: '양측 **이하·악하·설하 간극**이 함께 이환된 봉와직염으로, 구강저 부종이 혀를 거상시켜 **상기도 폐쇄·사망**에 이를 수 있다. 응급 기도 확보가 최우선이다.',
            },
            {
              type: 'callout',
              variant: 'key',
              title: '배농 원칙',
              items: [
                '항생제로 전신상태를 회복시킨 뒤 적절한 시기에 **절개배농(I&D)**·감염원 제거.',
                '구강악안면외과 전원 기준: **급속히 진행하는 감염·호흡곤란·연하곤란**.',
                '항생제는 증상 소실 후에도 2–3일 더 투여한다.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/textbook/pharmacology/antimicrobial-la/antibiotics', label: '항생제 약리', desc: '치성감염 항생제' },
              ],
            },
          ],
          summary: [
            '봉와직염=미만성·판상·농 없음, 농양=국한·파동성·농 있음.',
            'Ludwig angina는 기도폐쇄 위험 → 기도 확보 최우선.',
            '배농은 항생제 후 적절한 시기에 I&D.',
          ],
          keyTerms: [
            { term: 'Ludwig angina' },
            { term: '절개배농', en: 'I&D' },
          ],
          quizCategory: '시술',
        },
        {
          id: 'nerve-suture-healing',
          title: '신경손상·발치 합병증과 창상치유',
          minutes: 9,
          objectives: [
            'Seddon 신경손상 분류와 건성발치와를 설명한다.',
            '봉합사 선택과 창상치유·골이식의 기본 원리를 이해한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: 'Seddon 신경손상 분류',
              headers: ['단계', '병태'],
              rows: [
                ['Neurapraxia', '일과성 전도장애, 조기 완전회복'],
                ['Axonotmesis', '축삭 단열·신경초 유지, 회복 가능'],
                ['Neurotmesis', '신경 완전 단열, 회복 불완전'],
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '건성발치와(dry socket)',
              text: '발치 후 **3–5일**에 시작하는 지연성 동통의 가장 흔한 원인. 화농은 없으나 악취와 강한 방사통이 특징이며, 혈병이 소실된 상태다. **소파술은 금기**(혈병 용해·확산 조장).',
            },
            {
              type: 'list',
              items: [
                '봉합사는 **인장강도 소실 60일**을 기준으로 흡수성/비흡수성으로 나뉜다.',
                '**Silk(견사)** — 다루기 쉽고 자극이 적어 구강내 봉합에 가장 많이 사용.',
                '국소 지혈재: **Gelfoam**(젤라틴 스폰지), **Surgicel**(산화셀룰로오스), 콜라겐 플러그.',
              ],
            },
            {
              type: 'table',
              caption: '골이식재의 생물학적 능력',
              headers: ['이식재', '골형성', '골유도', '골전도'],
              rows: [
                ['자가골', 'O', 'O', 'O'],
                ['동종골', 'X', 'DFDB만', 'O'],
                ['이종·합성골', 'X', 'X', 'O'],
              ],
            },
            {
              type: 'paragraph',
              text: '연조직 창상은 **1차 치유**(날카로운 변연 재접합)와 **2차 치유**(결손·감염 창상, 육아조직·수축·반흔)로 나뉜다. 2차 치유는 재생보다 복원에 가깝다.',
            },
          ],
          summary: [
            'Seddon: neurapraxia<axonotmesis<neurotmesis 순으로 중함.',
            '건성발치와(3–5일, 악취·방사통)는 소파 금기.',
            '자가골만 골형성·유도·전도를 모두 가진다.',
          ],
          keyTerms: [
            { term: '건성발치와', en: 'dry socket' },
            { term: '골유도', en: 'osteoinduction' },
          ],
        },
      ],
    },
  ],
}
