import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 구강악안면방사선학 (Oral & Maxillofacial Radiology)
// ───────────────────────────────────────────────────────────────────────────

export const RADIOLOGY: Subject = {
  id: 'radiology',
  title: '구강악안면방사선학',
  titleEn: 'Oral & Maxillofacial Radiology',
  area: 'clinical',
  icon: 'scan',
  description:
    'X선의 물리·생물학적 기초와 방어, 구내·구외 촬영법, 디지털·CBCT 영상과 악골 병소의 방사선학적 판독을 다룬다. 보이지 않는 곳을 진단하는 영상 진단의 토대다.',
  chapters: [
    {
      id: 'physics-safety',
      title: '방사선 물리와 방어',
      summary: 'X선의 발생·성질, 선량 단위, 생물학적 영향과 방어 3원칙을 정리한다.',
      lessons: [
        {
          id: 'xray-physics',
          title: 'X선의 발생과 성질, 선량 단위',
          minutes: 8,
          objectives: [
            '일반방사선(제동방사선)과 특성방사선의 발생 원리를 구분한다.',
            '조사선량·흡수선량·유효선량의 단위와 의미를 연결한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: 'X선은 가속된 전자가 표적(타깃)과 상호작용하며 발생한다. 발생 방식에 따라 **일반방사선**과 **특성방사선**으로 나뉜다.',
            },
            {
              type: 'definition',
              items: [
                {
                  term: '일반방사선(제동방사선)',
                  en: 'bremsstrahlung',
                  def: '가속 전자가 표적 원자핵 근처에서 감속하며 에너지를 잃어 방출하는 X선. 발생 X선의 대부분을 차지한다.',
                },
                {
                  term: '특성방사선',
                  en: 'characteristic radiation',
                  def: '가속 전자가 표적 원자의 내각 전자를 이탈시킬 때 발생. 전자 에너지가 결합에너지 이상일 때만 생긴다.',
                },
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: 'X선의 성질',
              items: [
                '필름·검출기를 감광시킨다.',
                '가시광선보다 파장이 **짧다**.',
                '**간접 전리방사선**이다.',
                '전기장·자기장에 의해 **굴절되지 않는다**.',
              ],
            },
            {
              type: 'table',
              caption: '방사선 선량의 단위',
              headers: ['대상', '선량', '의미', '단위'],
              rows: [
                ['공기', '조사선량', '공기를 전리시키는 정도', 'C/kg, R(뢴트겐)'],
                ['물질', '흡수선량', '물질에 흡수된 에너지', 'Gy(그레이)'],
                ['인체(전신)', '유효선량', '전신에 대한 영향', 'Sv(시버트)'],
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/glossary', label: '용어집', desc: '영상·방사선 용어' }],
            },
          ],
          summary: [
            '일반(제동)방사선이 X선의 대부분, 특성방사선은 내각 전자 이탈 시 발생.',
            'X선은 간접 전리방사선이며 전·자기장에 굴절되지 않는다.',
            '단위: 조사선량 C/kg·R, 흡수선량 Gy, 유효선량 Sv.',
          ],
          keyTerms: [
            { term: '제동방사선', en: 'bremsstrahlung' },
            { term: '유효선량', en: 'effective dose (Sv)' },
          ],
        },
        {
          id: 'radiation-biology',
          title: '방사선의 생물학적 영향과 방어',
          minutes: 8,
          objectives: [
            '결정적 영향과 확률적 영향을 역치 유무로 구분한다.',
            '방사선 방어 3원칙(정당화·최적화·선량한도)을 설명한다.',
          ],
          blocks: [
            {
              type: 'figure',
              figure: 'radiation-effects',
              caption: '결정적 영향(역치 후 중증도 증가) vs 확률적 영향(역치 없는 선형)',
            },
            {
              type: 'table',
              caption: '결정적 vs 확률적 영향',
              headers: ['구분', '결정적 영향', '확률적 영향'],
              rows: [
                ['역치선량', '있음', '없음(LNT)'],
                ['선량과 관계', '선량 ↑ → 중증도 ↑', '선량 ↑ → 발생 확률 ↑(중증도 무관)'],
                ['예', '불임·백내장·피부변화', '암·백혈병·유전영향'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: '방사선 방어 3원칙',
              items: [
                '**정당화(Justification)** — 꼭 필요한 검사인가.',
                '**방어 최적화(ALARA)** — 진단 질을 해치지 않는 한 가장 낮은 선량으로.',
                '**선량한도(Dose limit)** — 종사자 선량 제한.',
              ],
            },
            {
              type: 'paragraph',
              text: 'ALARA는 **As Low As Reasonably Achievable**의 약자다. 방어의 주목적은 **암 발생 방지**이며, 진단 영역에서 환자의 선량한도는 따로 두지 않되 항상 최소화한다. 임신부도 복부 차폐 후 필요한 촬영이 가능하다.',
            },
          ],
          summary: [
            '결정적 영향=역치 있음·중증도 비례, 확률적 영향=역치 없음·확률 비례.',
            '방어 3원칙: 정당화·최적화(ALARA)·선량한도.',
            '방어의 주목적은 암 발생 방지, 임신부는 차폐 후 촬영 가능.',
          ],
          keyTerms: [
            { term: 'ALARA' },
            { term: '확률적 영향', en: 'stochastic effect' },
          ],
        },
      ],
    },
    {
      id: 'projection',
      title: '구내·구외 촬영법',
      summary: '평행법·등각법·교익·교합 촬영과 파노라마의 원리·영상 특성을 학습한다.',
      lessons: [
        {
          id: 'intraoral',
          title: '구내 촬영법',
          minutes: 8,
          objectives: [
            '평행촬영법과 등각촬영법의 원리 차이를 설명한다.',
            '교익·교합 촬영의 적응증과 SLOB 원칙을 이해한다.',
          ],
          blocks: [
            {
              type: 'figure',
              figure: 'intraoral-projection',
              caption: '평행촬영법(중심선⟂치아·필름)과 등각촬영법(중심선⟂이등분선)',
            },
            {
              type: 'list',
              items: [
                '**평행촬영법** — 필름을 치아 장축과 평행하게 두고 중심선을 치아·필름에 수직 조사 → 왜곡·확대가 작다(권장).',
                '**등각촬영법** — 치아와 필름이 이루는 각의 **이등분선에 수직**으로 중심선 조사.',
                '**교익촬영(bitewing)** — 초기 인접면 우식·이차우식·치수강·수복물 치은연 평가에 유용.',
                '**교합촬영(occlusal)** — 넓은 부위 관찰, 절단면 교합촬영은 **악하선 타석** 탐지에 사용.',
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: 'SLOB 원칙',
              text: '**SLOB = Same Lingual, Opposite Buccal**. 관구를 이동한 방향으로 구조물이 **같이 움직이면 설측(lingual)**, 반대로 움직이면 협측(buccal)에 위치한다. 협·설 위치 판별과 근관·매복치 정위에 쓰인다.',
            },
          ],
          summary: [
            '평행법은 왜곡이 작아 권장, 등각법은 이등분선에 수직 조사.',
            '교익=인접면 우식·이차우식, 절단면 교합=악하선 타석.',
            'SLOB: 같이 움직이면 설측, 반대면 협측.',
          ],
          keyTerms: [{ term: 'SLOB 원칙' }, { term: '교익촬영', en: 'bitewing' }],
        },
        {
          id: 'panorama',
          title: '파노라마 촬영',
          minutes: 8,
          objectives: [
            '파노라마의 단층+주사 원리와 초점층(focal trough) 개념을 설명한다.',
            '실상·허상·이중상의 형성 위치와 특징을 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '파노라마는 **단층촬영(tomography)**과 **주사촬영(scanography)** 원리를 결합한다. 관구와 필름이 회전하면서 **초점층(focal trough)** 상의 구조만 선명하게, 벗어난 구조는 흐리게 나타난다.',
            },
            {
              type: 'table',
              caption: '실상·허상·이중상',
              headers: ['구분', '피사체 위치', '특징'],
              rows: [
                ['실상(real)', '회전중심~필름 사이', '정상 위치의 상'],
                ['허상(ghost)', '회전중심~X선원 사이', '반대측 상방에 확대·흐림으로 출현'],
                ['이중상(double)', '안면 정중부', '좌우 한 쌍으로 출현(설골·경추·경구개·기도·후두덮개)'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '확대·편위',
              items: [
                '수직적으로는 확대만 발생 — X선원에 가까울수록 수직 확대 증가.',
                '한쪽 악골이 확대되면 그 **반대쪽으로 편위**된 것.',
                '설측 구조물은 파노라마에서 상대적으로 더 높게 표시된다.',
              ],
            },
          ],
          summary: [
            '파노라마 = 단층(tomography) + 주사(scanography) 원리.',
            '초점층 상의 구조만 선명, 벗어나면 흐림.',
            '허상은 반대측 상방에 확대·흐림, 이중상은 정중부 구조가 좌우 쌍으로.',
          ],
          keyTerms: [
            { term: '초점층', en: 'focal trough' },
            { term: '허상', en: 'ghost image' },
          ],
        },
      ],
    },
    {
      id: 'digital-cbct',
      title: '디지털·CBCT와 판독',
      summary: '디지털 검출기와 CBCT의 원리·장단점, 악골 병소의 판독을 학습한다.',
      lessons: [
        {
          id: 'cbct',
          title: '디지털 영상과 CBCT',
          minutes: 9,
          objectives: [
            'DR·CR 디지털 검출기의 차이를 설명한다.',
            'CT와 CBCT의 빔·검출기 차이, 장단점, 인공음영을 이해한다.',
          ],
          blocks: [
            {
              type: 'list',
              items: [
                '**DR(직접 디지털)** — CCD·CMOS·flat panel, 별도 판독장치 없이 즉시 영상화.',
                '**CR(간접 디지털)** — 영상판(IP)을 레이저 판독장치로 한 번 더 읽는다.',
              ],
            },
            {
              type: 'table',
              caption: 'CT vs CBCT',
              headers: ['', 'CT', 'CBCT'],
              rows: [
                ['X선속', '부채꼴(fan beam)', '원뿔(cone beam)'],
                ['검출기', '선형(1D)', '평면(2D)'],
                ['회전', '다회전', '180°↑ 1회 회전'],
                ['연조직 대조도', '우수', '낮음(경조직 위주)'],
              ],
            },
            {
              type: 'callout',
              variant: 'key',
              title: 'CBCT 장단점',
              items: [
                '장점: **공간해상도 높음**, 왜곡 없는 정확한 크기, 절단면 영상 제공.',
                '단점: 산란선으로 **연조직 대조도(contrast)가 낮음** → 연조직은 의료용 CT가 유리.',
                '인공음영: 금속 주위 **빔 경화(beam hardening)**, 산란, 환자 움직임, 링 아티팩트.',
              ],
            },
            {
              type: 'table',
              caption: 'PA · 파노라마 · CBCT 비교',
              headers: ['항목', 'PA(치근단)', '파노라마', 'CBCT'],
              rows: [
                ['해상도', '양호', '낮음', '우수'],
                ['절단면 영상', '✗', '✗', '○'],
                ['상 중첩', '많음', '중간', '적음'],
                ['크기 정확도', '왜곡', '왜곡', '정확'],
              ],
            },
            {
              type: 'crossref',
              links: [{ to: '/procedures', label: '임플란트', desc: 'CBCT 기반 식립 평가' }],
            },
          ],
          summary: [
            'DR=즉시 영상, CR=영상판을 레이저로 재판독.',
            'CT=fan beam·선형검출기, CBCT=cone beam·평면검출기·1회 회전.',
            'CBCT는 공간해상도·정확도 우수하나 연조직 대조도가 낮다.',
          ],
          keyTerms: [
            { term: 'CBCT' },
            { term: '빔 경화', en: 'beam hardening' },
          ],
        },
        {
          id: 'interpretation',
          title: '악골 병소의 방사선학적 판독',
          minutes: 9,
          objectives: [
            '병소를 악성·양성·염증성으로 감별하는 판독 원칙을 설명한다.',
            '대표적 치성 낭종·종양과 MRONJ의 방사선 소견을 구분한다.',
          ],
          blocks: [
            {
              type: 'steps',
              items: [
                '병소의 **위치**를 파악한다.',
                '**악성/양성/염증성** 반응 양상을 감별한다(가장 중요).',
                '특이 소견을 종합해 진단명을 추정한다.',
              ],
            },
            {
              type: 'callout',
              variant: 'caution',
              title: '악성 시사 소견',
              items: [
                '경계가 불명확하고 파괴적인 골흡수.',
                '**치조백선(lamina dura) 소실**, 부유치(floating teeth).',
                '피질골 파괴와 치근 흡수.',
              ],
            },
            {
              type: 'table',
              caption: '대표 치성 낭종·종양의 방사선 소견',
              headers: ['병소', '특징적 소견'],
              rows: [
                ['함치성낭', '미맹출치 **치관**을 CEJ에서 둘러싼 단방성 투과상'],
                ['치성각화낭(OKC)', '악골 장축 따라 성장, 다방성, 치근흡수 적음, 재발률 높음'],
                ['법랑모세포종', '**비누거품/벌집** 다방성, 치근흡수·치아변위 동반'],
                ['선양치성종양(AOT)', '매복치 전체를 둘러쌈, 석회화(snowflake) 가능, 상악 전치부 호발'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: 'MRONJ의 방사선 소견',
              items: [
                '치조백선 소실, 치주인대강 소실·확장.',
                '치유되지 않은 **오래된 발치와**, 골경화·골흡수.',
                '**부골(sequestrum)** 형성.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/procedures', label: '발치·외과', desc: 'MRONJ 위험 약물 확인' },
              ],
            },
          ],
          summary: [
            '판독 순서: 위치 → 악성/양성/염증 감별 → 진단 추정.',
            '악성: 경계 불명확·파괴적 골흡수·치조백선 소실·부유치.',
            'MRONJ: 치조백선 소실·미치유 발치와·부골.',
          ],
          keyTerms: [
            { term: '치조백선', en: 'lamina dura' },
            { term: '부골', en: 'sequestrum' },
            { term: '법랑모세포종', en: 'ameloblastoma' },
          ],
          quizCategory: '질환',
        },
      ],
    },
  ],
}
