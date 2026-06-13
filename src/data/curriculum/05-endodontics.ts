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
    {
      id: 'canal-anatomy-irrigation',
      title: '근관 해부·세정·충전',
      summary: '근관계 형태와 근관장 측정, 세정·충전과 근관내 감염을 심화 학습한다.',
      lessons: [
        {
          id: 'canal-anatomy',
          title: '근관 해부와 근관장 측정',
          minutes: 9,
          objectives: [
            '근관계의 일반 형태와 치아별 해부 변이를 설명한다.',
            '근관와동 형성 원칙과 근관장 측정법을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '근관계는 치관·치근의 외형을 반영하며 대부분 **협설 방향으로 만곡**되어 일반 방사선으로 확인이 어렵다. 한 치근의 협설 폭이 넓을수록 근관이 2개로 갈라지는 경향이 있다.',
            },
            {
              type: 'table',
              caption: '치아별 근관 해부 요점',
              headers: ['치아', '특징'],
              rows: [
                ['상악 제1대구치', '근심협측근의 **MB2 근관**(60–80%)을 놓치기 쉬움'],
                ['상악 제1소구치', '2근관 다수(협·구개), 치근 함요'],
                ['하악 절치', '설측근관(2근관 30–40%)을 놓치지 않도록'],
                ['하악 제2대구치', 'C자형 근관(C-shape) 호발'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '근관와동(access) 형성 원칙',
              items: [
                '우식 제거 후 건전 치질을 보존하고 치수강 지붕을 완전히 제거한다.',
                '**모든 근관 입구를 확보**하고 치근단까지 직선 접근로(straight-line access)를 만든다.',
                '**CEJ**는 치수강저·근관 입구를 찾는 가장 일관된 랜드마크다.',
              ],
            },
            {
              type: 'definition',
              items: [
                { term: '치근단 협착부', en: 'apical constriction', def: '근관 내 최소 직경 부위. 성형·세정·충전의 치근단 종지부.' },
                { term: '치근단공', en: 'apical foramen', def: '근관이 치근 표면으로 열리는 구멍. 해부학적 치근첨과 0.5–3mm 이격.' },
              ],
            },
            {
              type: 'list',
              items: [
                '**방사선법** — 가장 일반적인 근관장 측정.',
                '**전자근관장측정기(EAL)** — 치근단 조직의 전기저항이 일정하다는 원리.',
                'paper point의 출혈 지점은 근관장을 초과했다는 신호다.',
              ],
            },
          ],
          summary: [
            '근관은 협설 만곡이 흔해 방사선 확인이 어렵다.',
            'MB2(상악 1대구치)·C자형(하악 2대구치) 등 변이에 주의.',
            'access는 모든 근관입구 확보 + 직선 접근, CEJ가 랜드마크.',
          ],
          keyTerms: [
            { term: 'MB2 근관' },
            { term: '전자근관장측정기', en: 'EAL' },
          ],
        },
        {
          id: 'irrigation-obturation',
          title: '근관 세정·충전과 근관내 감염',
          minutes: 9,
          objectives: [
            '주요 세정액의 작용과 사용 순서의 원리를 설명한다.',
            '근관내 biofilm 감염과 거타퍼차 충전의 특성을 이해한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '근관 세정액',
              headers: ['세정액', '작용'],
              rows: [
                ['NaOCl(2.5–5.25%)', '유기질(치수조직) 용해·세균 박멸(1차 선택)'],
                ['EDTA(17%)', 'smear layer(무기질) 제거'],
                ['CHX(2%)', 'E. faecalis·biofilm 제거(조직 용해는 못 함)'],
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '세정 순서 주의',
              text: 'NaOCl과 CHX가 직접 만나면 불용성 침전물(**PCA, parachloroaniline**)이 생겨 상아세관을 막는다. 두 용액 사이에는 반드시 **생리식염수로 중간 세척**한다.',
            },
            {
              type: 'list',
              items: [
                '근관내 감염의 약 80%는 **biofilm** 형태로, 항생제 전신 투여로는 제거가 어렵다.',
                '**E. faecalis**는 상아세관 깊이 침투하고 proton pump로 고pH에 저항해 **2차(지속) 감염**의 주범이다.',
                '치료 목표는 잔사의 완전 제거가 아니라 **소독(disinfection) + 밀폐(sealing)**로 재감염을 차단하는 것.',
              ],
            },
            {
              type: 'paragraph',
              text: '**거타퍼차(gutta-percha)**는 가열 시 용융되며, 가압에 적합한 **β상**과 흐름성이 좋은 **α상**으로 상전이한다. 상아질 접착력이 없어 **실러(sealer)**가 결합제·충전제·윤활제 역할을 한다.',
            },
            {
              type: 'crossref',
              links: [
                { to: '/textbook/cariology/caries-process/caries-etiology', label: '우식의 세균학', desc: 'biofilm과 산생성' },
                { to: '/procedures', label: '근관치료', desc: '술식 단계' },
              ],
            },
          ],
          summary: [
            'NaOCl=유기질 용해, EDTA=무기질 smear, CHX=biofilm.',
            'NaOCl↔CHX 사이 생리식염수 세척(PCA 침전 방지).',
            'E. faecalis·biofilm이 재감염 주범, 목표는 소독+밀폐.',
          ],
          keyTerms: [
            { term: 'NaOCl' },
            { term: 'E. faecalis' },
            { term: '거타퍼차', en: 'gutta-percha' },
          ],
        },
      ],
    },
  ],
}
