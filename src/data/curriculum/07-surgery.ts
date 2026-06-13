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
  ],
}
