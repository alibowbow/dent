import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 구강내과학 (Oral Medicine)
// ───────────────────────────────────────────────────────────────────────────

export const ORAL_MEDICINE: Subject = {
  id: 'oral-medicine',
  title: '구강내과학',
  titleEn: 'Oral Medicine',
  area: 'clinical',
  icon: 'stethoscope',
  description:
    '구강점막질환, 타액선질환, 구강안면통증과 측두하악장애 등 외과적 절제 외의 방법으로 진단·관리하는 구강 영역을 다룬다. 전신질환의 구강 발현을 읽어내는 내과적 진료다.',
  chapters: [
    {
      id: 'mucosal',
      title: '구강점막질환',
      summary: '점막 병변의 형태 용어, 면역매개·전암·감염성 질환을 정리한다.',
      lessons: [
        {
          id: 'lesion-terms',
          title: '점막 병변의 형태와 면역매개 질환',
          minutes: 9,
          objectives: [
            'macule·papule·vesicle·bulla·ulcer 등 병변 형태 용어를 구분한다.',
            '아프타·편평태선·천포창/유천포창의 임상 특징을 비교한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '기본 병변 형태 용어',
              headers: ['용어', '정의', '크기'],
              rows: [
                ['반점(macule)', '편평, 융기 없음', '< 1cm'],
                ['구진(papule)', '경계 뚜렷한 고형 융기', '< 1cm'],
                ['소포(vesicle)', '맑은 액체 함유 융기', '< 1cm'],
                ['대수포(bulla)', '액체 함유 큰 융기', '≥ 1cm'],
                ['궤양(ulcer)', '상피 소실로 결합조직 노출', '—'],
              ],
            },
            {
              type: 'list',
              items: [
                '**재발성 아프타성 궤양** — 가장 흔한 면역매개 점막질환. **비각화 점막**에 5mm 이하 얕은 궤양, 10–14일 내 반흔 없이 치유. 헤르페스(각화 점막)와 감별.',
                '**편평태선** — 협점막에 망상 백색선(**Wickham 선조**), 양측성, 위축형은 박리성 치은염 유발.',
                '**천포창 vs 유천포창** — 천포창은 상피내(데스모글레인 항체)·**Nikolsky 징후(+)**, 유천포창은 상피하(노인 호발).',
              ],
            },
            {
              type: 'callout',
              variant: 'compare',
              title: '박리성 치은염 3대 질환',
              text: '**편평태선·천포창·유천포창**이 박리성 치은염을 유발한다. 면봉으로 문질러 상피가 벗겨지는 **Nikolsky 징후**는 천포창에서 양성이다.',
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '베체트병',
              text: '재발성 구강궤양에 더해 **생식기 궤양·포도막염·피부병변**이 동반되면 베체트병을 의심한다. Pathergy 검사가 진단에 쓰인다.',
            },
          ],
          summary: [
            '병변 크기 위계: macule<patch, papule<nodule, vesicle<bulla.',
            '아프타=비각화 점막·반흔 없이 치유, 헤르페스=각화 점막.',
            '천포창은 상피내·Nikolsky(+), 유천포창은 상피하·노인.',
          ],
          keyTerms: [
            { term: 'Nikolsky 징후' },
            { term: 'Wickham 선조' },
          ],
          quizCategory: '질환',
        },
        {
          id: 'precancer-candida',
          title: '전암병소·구강암과 칸디다증',
          minutes: 8,
          objectives: [
            '백반증의 형태별 악성전환 경향과 전암병소를 설명한다.',
            '구강암의 임상 소견과 구강 칸디다증의 분류를 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '**백반증(leukoplakia)**은 닦아도 벗겨지지 않는 백색 각화반으로, 형태에 따라 악성전환 위험이 다르다: **얼룩형(speckled) > 우췌상(verrucous) > 균일형(homogeneous)**. 구강저·혀 복면·입술이 고위험 부위다.',
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '구강암 시사 소견',
              items: [
                '경계 불명확, 변연 융기, 불규칙한 모양.',
                '무통성이나 출혈·**경결감(induration)**.',
                '악골 침범 시 피질골 파괴·치근 흡수·부유치.',
              ],
            },
            {
              type: 'list',
              items: [
                '전암병소: 백반증·홍반증, 상피이형성, 상피내암, 구강점막하섬유증, 흡연각화증.',
                '**구강 칸디다증** — 급성 위막성(아구창, 닦이면 제거)·급성/만성 위축성(의치성 구내염)·만성 증식성(전암성).',
                '칸디다증은 위막이 **제거되면** 진단, 제거 안 되면 백반증·편평태선과 감별.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '치료',
              text: '구강 칸디다증은 국소 **나이스타틴**, 전신 **azole계** 항진균제로 치료한다. 의심되는 전암·악성 병변은 **조직검사**로 확진한다.',
            },
          ],
          summary: [
            '백반증 악성전환: 얼룩형>우췌상>균일형.',
            '구강암: 경계 불명확·경결감·무통성 출혈.',
            '칸디다증은 위막 제거 여부로 감별, 항진균제로 치료.',
          ],
          keyTerms: [
            { term: '백반증', en: 'leukoplakia' },
            { term: '경결감', en: 'induration' },
          ],
          quizCategory: '질환',
        },
        {
          id: 'viral',
          title: '바이러스성 구강감염',
          minutes: 7,
          objectives: [
            'HSV·VZV·콕사키 바이러스 감염의 호발 부위와 특징을 구분한다.',
            '원발성 헤르페스 감염의 경과와 관리 원칙을 설명한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '주요 바이러스성 구강감염',
              headers: ['바이러스', '질환', '특징'],
              rows: [
                ['단순포진(HSV)', '원발/재발성 포진성 치은구내염', '각화 치은·입술·경구개, 다발 수포→궤양'],
                ['수두대상포진(VZV)', '수두·대상포진', '편측 피부분절 분포'],
                ['콕사키', '포진성 구협염·수족구', '구강 **후방부**, 연하곤란'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '원발성 헤르페스 감염',
              items: [
                '주로 소아, 전구증상(발열·권태) 후 다발성 수포·통증성 궤양.',
                '대부분 **10–14일 후 자연치유** → 휴식·수분·영양 대증요법.',
                '**스테로이드 금기**(면역억제로 확산), 소아 해열은 아세트아미노펜(Reye 증후군 회피).',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              text: '항바이러스제 **아시클로버**는 바이러스의 티미딘 키나제로 활성화되어 선택적으로 작용하며, **전구기·초기**에 사용해야 효과적이다.',
            },
            {
              type: 'crossref',
              links: [{ to: '/textbook/pharmacology/antimicrobial-la/la-sedation', label: '항바이러스제 약리', desc: '아시클로버 기전' }],
            },
          ],
          summary: [
            'HSV=각화 점막, 콕사키=구강 후방부.',
            '원발성 헤르페스는 소아·자연치유, 스테로이드 금기.',
            '아시클로버는 초기 사용 시 효과적.',
          ],
          keyTerms: [
            { term: '단순포진', en: 'HSV' },
            { term: '아시클로버', en: 'acyclovir' },
          ],
        },
      ],
    },
    {
      id: 'salivary',
      title: '타액선과 구강건조',
      summary: '타액선 해부·질환과 구강건조증·쇼그렌증후군을 학습한다.',
      lessons: [
        {
          id: 'salivary-xerostomia',
          title: '타액선 질환과 구강건조증',
          minutes: 9,
          objectives: [
            '3대 타액선의 분비 특성과 타석증의 호발 부위를 설명한다.',
            '구강건조증의 주요 원인과 쇼그렌증후군의 특징을 이해한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '주요 타액선',
              headers: ['타액선', '분비', '도관'],
              rows: [
                ['이하선(parotid)', '장액성', 'Stensen 관'],
                ['악하선(submandibular)', '혼합(장액 우세)', 'Wharton 관'],
                ['설하선(sublingual)', '혼합(점액 우세)', 'Rivinus/Bartholin 관'],
              ],
            },
            {
              type: 'list',
              items: [
                '**타석증** — **악하선에서 80–90%** 발생(점액성 타액, 중력 거스르는 긴 도관). 식사 시 악하부 종창·동통.',
                '**점액류(mucocele)** — 외상으로 도관 파열, 하순에 푸른색 무통성 종창. 구강저의 큰 것은 **하마종(ranula)**.',
                '**구강건조증** — 가장 흔한 원인은 **약물**(항콜린·항히스타민·이뇨제 등), 그 외 방사선치료·쇼그렌.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '쇼그렌증후군',
              text: '만성 자가면역질환으로 구강건조·양측 이하선 종대·다발성 우식을 유발한다. 우식 예방은 **불소도포**, 타액 분비 촉진은 **필로카핀**(천식·녹내장 금기)이 쓰인다.',
            },
            {
              type: 'callout',
              variant: 'clinical',
              text: '방사선치료는 **장액선(이하선)**을 먼저 비가역적으로 파괴하고, 쇼그렌은 초기에 **점액선(악하선)**부터 침범하는 경향이 있다.',
            },
          ],
          summary: [
            '타석증은 악하선에 호발(긴 도관·점액성).',
            '구강건조의 가장 흔한 원인은 약물.',
            '쇼그렌: 불소도포(예방)+필로카핀(분비촉진).',
          ],
          keyTerms: [
            { term: '타석증', en: 'sialolithiasis' },
            { term: '쇼그렌증후군', en: "Sjögren's syndrome" },
          ],
        },
      ],
    },
    {
      id: 'orofacial-pain',
      title: '구강안면통증과 측두하악장애',
      summary: '통증의 분류, 측두하악장애, 신경병성·근막 통증을 학습한다.',
      lessons: [
        {
          id: 'pain-classification',
          title: '구강안면통증의 분류와 비치성 치통',
          minutes: 8,
          objectives: [
            '체성통(근골격·내장)·신경병성 통증을 구분한다.',
            '비치성 치통의 특징과 흔한 원인을 설명한다.',
          ],
          blocks: [
            {
              type: 'table',
              caption: '통증의 기원별 특징',
              headers: ['기원', '특징'],
              rows: [
                ['근골격(근막·치주)', '운동 시 유발, 발통점, 자극에 비례'],
                ['내장(치수·상악동)', '위치 표현 곤란, 자극에 비례하지 않음'],
                ['신경병성(삼차신경통 등)', '이질통·통각과민, 조직손상 없이 발생'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '비치성 치통',
              text: '치통 유발 자극(냉·온·교합)에 무반응이고, 여러 치아가 아프며, **마취해도 통증이 소실되지 않으면** 비치성 치통을 의심한다. 흔한 원인은 **근막통증·신경병성 통증·상악동/비점막 통증**이다.',
            },
            {
              type: 'definition',
              items: [
                { term: '이질통', en: 'allodynia', def: '정상적으로 통증을 유발하지 않는 약한 자극에 느끼는 통증(예: 삼차신경통).' },
                { term: '연관통', en: 'referred pain', def: '실제 원인부와 다른 부위에서 느껴지는 통증.' },
              ],
            },
          ],
          summary: [
            '통증 기원: 근골격(운동 유발·발통점)·내장(위치 불명확)·신경병성(이질통).',
            '비치성 치통은 자극 무반응·다수치아·마취 무효.',
            '이질통은 약한 자극에 통증(삼차신경통).',
          ],
          keyTerms: [
            { term: '이질통', en: 'allodynia' },
            { term: '연관통', en: 'referred pain' },
          ],
        },
        {
          id: 'tmd',
          title: '측두하악장애(TMD)',
          minutes: 9,
          objectives: [
            'TMD의 3대 증상과 관절·근육 질환 분류를 설명한다.',
            '정복성·비정복성 관절원판 변위를 구분하고 보존적 치료 원칙을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '측두하악장애(TMD)의 3대 증상은 **통증·관절잡음·개구제한**이다. 크게 **관절 질환**(관절통·골관절염·관절원판 변위)과 **근육 질환**(근막동통 등)으로 나뉜다.',
            },
            {
              type: 'figure',
              figure: 'tmj-disc',
              caption: '관절원판 변위 — 정복성(개구 시 정복)과 비정복성(개구해도 전방 잔류)',
            },
            {
              type: 'table',
              caption: '관절원판 변위',
              headers: ['구분', '개구 시', '종말감·잡음'],
              rows: [
                ['정복성(with reduction)', '원판이 과두 위로 정복', 'soft end feel · click(+)'],
                ['비정복성(closed lock)', '원판이 전방에 잔류', 'hard end feel · click(−)·개구제한'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '치료 원칙',
              items: [
                'TMD는 대개 **자기제한적** → **보존적·가역적** 처치를 우선한다.',
                '1차: 물리·운동요법, 행동요법, 약물, **교합안정장치(견치유도형)**.',
                '비정복성 변위 확진은 **MRI**, 가장 먼저 시도하는 처치는 도수정복.',
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              text: '**골관절염**은 염발음(crepitus)과 과두의 편평화를 보이며, 진행 시 전치부 개방교합을 유발할 수 있다.',
            },
          ],
          summary: [
            'TMD 3대 증상: 통증·관절잡음·개구제한.',
            '정복성=click·soft end feel, 비정복성=개구제한·hard end feel.',
            '보존적 치료 우선, 비정복성 변위 확진은 MRI.',
          ],
          keyTerms: [
            { term: '관절원판 변위', en: 'disc displacement' },
            { term: '교합안정장치' },
          ],
          quizCategory: '질환',
        },
        {
          id: 'neuralgia-bms',
          title: '삼차신경통·근막통증·구강작열감증후군',
          minutes: 8,
          objectives: [
            '삼차신경통의 임상 특징과 1차 약물을 설명한다.',
            '근막통증의 발통점-연관통과 구강작열감증후군을 이해한다.',
          ],
          blocks: [
            {
              type: 'list',
              items: [
                '**삼차신경통** — 수 초~2분의 **발작성·전기충격 같은 편측 통증**, 일상 자극(세안·양치)에 유발, **수면 중 통증 없음**. 1차 약물은 **카바마제핀**.',
                '**근막통증** — 단단한 과민성 띠의 **발통점**과 **연관통**. 아픈 치아를 마취해도 통증이 남고, 원인 근육을 풀어야 소실. 발통점 주사·분사신장요법.',
                '**구강작열감증후군(BMS)** — 폐경기 여성, 양측 대칭성 화끈거림, 점막 소견 없음. 1차 약물은 국소 **클로나제팜**.',
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '감별 포인트',
              items: [
                '삼차신경통은 상악신경 전달마취로 통증이 소실(비치성 치통의 예외).',
                '카바마제핀은 골수억제 부작용 → 정기 혈액검사.',
                '근막통증의 연관통은 마취통증검사로 원인 근육을 확인.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/textbook/pharmacology/analgesics/nsaids', label: '진통제 약리', desc: '통증 약물 선택' },
              ],
            },
          ],
          summary: [
            '삼차신경통: 발작성 편측통·수면 중 무통, 1차약 카바마제핀.',
            '근막통증: 발통점·연관통, 원인 근육 치료.',
            'BMS: 폐경기 여성·점막정상, 국소 클로나제팜.',
          ],
          keyTerms: [
            { term: '삼차신경통', en: 'trigeminal neuralgia' },
            { term: '구강작열감증후군', en: 'BMS' },
            { term: '발통점', en: 'trigger point' },
          ],
        },
      ],
    },
  ],
}
