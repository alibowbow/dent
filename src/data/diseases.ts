import type { Disease } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 구강 질환 (Oral Diseases)
// ───────────────────────────────────────────────────────────────────────────

export const DISEASES: Disease[] = [
  {
    id: 'dental-caries',
    nameKo: '치아우식증',
    nameEn: 'Dental Caries',
    hanja: '齒牙齲蝕症',
    category: '경조직 질환',
    severity: 'high',
    summary:
      '치면세균막(plaque)의 세균이 당을 분해해 만든 산이 치아 경조직을 탈회시켜 발생하는 감염성·다인자성 질환. 흔히 "충치"라 한다.',
    causes: [
      '우식 원인균(Streptococcus mutans, Lactobacillus 등)',
      '발효성 탄수화물(특히 자당)의 잦은 섭취',
      '감수성이 높은 치질과 청결하지 못한 구강 환경',
      '타액 분비 감소(구강 건조증)',
    ],
    symptoms: [
      '초기에는 백색 반점(white spot)으로 무증상',
      '진행 시 갈색·검은 변색과 실질 결손(와동)',
      '찬 것·단 것에 시린 증상',
      '치수 근접 시 자발통·야간통',
    ],
    classification: {
      title: '진행 단계에 따른 분류',
      items: [
        { label: '법랑질 우식 (C1)', description: '법랑질에 국한, 통증이 거의 없다.' },
        { label: '상아질 우식 (C2)', description: '상아질까지 진행, 자극 시 시린 증상.' },
        { label: '치수 근접 우식 (C3)', description: '치수에 근접·노출되어 치수염 유발, 심한 통증.' },
        { label: '잔존 치근 (C4)', description: '치관이 대부분 붕괴되어 치근만 남은 상태.' },
      ],
    },
    treatment: [
      '초기 병변: 불소도포·재광화 유도(비외과적)',
      '와동 형성 시: 레진·아말감·GIC 충전',
      '광범위 결손: 인레이/온레이·크라운 수복',
      '치수 침범: 근관치료 후 수복',
    ],
    prevention: [
      '올바른 칫솔질과 치실·치간칫솔 사용',
      '불소 치약·불소도포, 치면열구전색(실란트)',
      '당 섭취 빈도 줄이기',
      '정기 검진과 스케일링',
    ],
  },
  {
    id: 'gingivitis',
    nameKo: '치은염',
    nameEn: 'Gingivitis',
    hanja: '齒齦炎',
    category: '치주질환',
    severity: 'low',
    summary:
      '치면세균막에 의해 잇몸(치은)에 국한되어 발생하는 가역적 염증. 치조골 소실은 동반하지 않아 적절한 관리로 회복된다.',
    causes: ['치면세균막·치석 축적', '불량한 구강위생', '호르몬 변화(임신·사춘기)', '일부 전신질환·약물'],
    symptoms: ['잇몸 발적과 부종', '칫솔질 시 출혈', '치은 가려움·불쾌감', '구취'],
    classification: {
      title: '관련 개념',
      items: [
        { label: '가역성', description: '치주염과 달리 부착소실·골소실이 없어 회복 가능하다.' },
        { label: '치은연하 vs 연상', description: '치석의 위치에 따라 염증 양상이 달라진다.' },
      ],
    },
    treatment: ['전문가 치석제거(스케일링)', '구강위생 교육(TBI)', '원인 자극 제거'],
    prevention: ['매일 정확한 칫솔질·치실', '정기 스케일링', '금연'],
  },
  {
    id: 'periodontitis',
    nameKo: '치주염',
    nameEn: 'Periodontitis',
    hanja: '齒周炎',
    category: '치주질환',
    severity: 'high',
    summary:
      '치은염이 진행되어 치주인대와 치조골 등 치아 지지조직이 파괴되는 비가역적 만성 염증. 성인 발치의 주요 원인이다.',
    causes: ['장기간의 치면세균막·치석', '치주병원균(P. gingivalis 등)', '흡연', '당뇨 등 전신질환·유전적 감수성'],
    symptoms: ['치주낭 형성과 부착소실', '치조골 흡수', '치아 동요·이동', '잇몸 퇴축과 치근 노출', '농 배출·구취'],
    classification: {
      title: '2017 신분류 (Staging & Grading)',
      items: [
        { label: 'Stage I–IV', description: '중증도·복잡성(부착소실·골소실·치아상실)에 따른 병기.' },
        { label: 'Grade A–C', description: '진행 속도와 위험요소(흡연·당뇨)에 따른 등급.' },
        { label: '범위', description: '국소형(<30%) / 광범위형(≥30%) / 구치-절치형.' },
      ],
    },
    treatment: [
      '1단계: 치은연하 치석제거·치근활택술(SRP)',
      '2단계: 재평가 후 치주수술(판막·골이식·재생)',
      '유지치주치료(SPT)로 정기 관리',
      '진행 치아는 발치 후 보철·임플란트',
    ],
    prevention: ['철저한 치면세균막 관리', '금연·혈당 조절', '정기 치주검사'],
  },
  {
    id: 'pulpitis',
    nameKo: '치수염',
    nameEn: 'Pulpitis',
    hanja: '齒髓炎',
    category: '치수·치근단 질환',
    severity: 'medium',
    summary: '우식·외상·열자극 등으로 치수에 발생한 염증. 가역성과 비가역성으로 나뉜다.',
    causes: ['깊은 우식을 통한 세균 감염', '치아 외상·균열', '수복 처치의 열·화학적 자극', '반복적 교합외상'],
    symptoms: ['찬 것·단 것에 일시적 통증(가역성)', '지속적·자발적 박동성 통증(비가역성)', '야간통과 방사통'],
    classification: {
      title: '가역성에 따른 분류',
      items: [
        { label: '가역성 치수염', description: '자극 제거 시 회복. 자극 후 짧게 시리다 사라진다.' },
        { label: '비가역성 치수염', description: '회복 불가, 자발통·지속통. 근관치료가 필요하다.' },
        { label: '치수괴사', description: '치수가 괴사한 무수치 상태. 근단 병변으로 진행한다.' },
      ],
    },
    treatment: [
      '가역성: 원인 제거 후 수복, 치수 보호',
      '비가역성·괴사: 근관치료(신경치료)',
      '광범위 손상: 발치 고려',
    ],
    prevention: ['우식 조기 치료', '외상 예방(마우스가드)', '정기 검진'],
  },
  {
    id: 'periapical-abscess',
    nameKo: '치근단 농양',
    nameEn: 'Periapical (Apical) Abscess',
    hanja: '齒根端膿瘍',
    category: '치수·치근단 질환',
    severity: 'high',
    summary: '치수괴사 후 치근단부에 세균 감염과 농이 축적된 급성/만성 병변. 심하면 연조직 간극으로 파급된다.',
    causes: ['치수괴사·근단성 치주염의 급성화', '실패한 근관치료', '치주-치수 복합 병변'],
    symptoms: ['타진통·교합통(씹을 때 통증)', '치아 정출감(뜬 느낌)', '잇몸 부종·누공(고름길)', '심하면 안면부종·발열·림프절 종대'],
    classification: {
      title: '경과에 따른 구분',
      items: [
        { label: '급성 근단농양', description: '심한 통증·종창·전신증상을 동반한다.' },
        { label: '만성 근단농양', description: '누공을 통해 배농되며 통증이 경미할 수 있다.' },
      ],
    },
    treatment: [
      '배농 및 감염원 제거(근관치료)',
      '필요 시 절개 배농·항생제',
      '보존 불가 시 발치, 광범위 병변은 치근단 절제술',
    ],
    prevention: ['치수염 단계의 조기 치료', '근관치료 후 적절한 수복'],
  },
  {
    id: 'malocclusion',
    nameKo: '부정교합',
    nameEn: 'Malocclusion',
    hanja: '不正咬合',
    category: '교합·교정',
    severity: 'medium',
    summary: '치아 배열이나 상하악 교합관계가 정상에서 벗어난 상태. 심미·기능·청결에 영향을 준다.',
    causes: ['유전적 골격 부조화', '유치 조기상실·만기잔존', '구강 악습관(손가락 빨기·구호흡)', '외상'],
    symptoms: ['치아 총생·공극·전위', '과개교합·반대교합·개방교합', '저작·발음 장애', '악관절 증상'],
    classification: {
      title: 'Angle 분류 (제1대구치 기준)',
      items: [
        { label: 'Class I (중성교합)', description: '구치 관계는 정상이나 치열에 총생·공극 등이 있다.' },
        { label: 'Class II (원심교합)', description: '하악이 후방. 상악 전돌(2급). 1류/2류로 세분.' },
        { label: 'Class III (근심교합)', description: '하악이 전방(반대교합, "주걱턱" 경향).' },
      ],
    },
    treatment: ['고정식 교정장치(브라켓)', '투명 교정장치(aligner)', '성장기 악정형 치료', '골격성은 악교정수술 병행'],
    prevention: ['악습관 조기 차단', '유치 우식·조기상실 관리', '적절한 시기의 교정 검진'],
  },
  {
    id: 'dentin-hypersensitivity',
    nameKo: '상아질 지각과민증',
    nameEn: 'Dentin Hypersensitivity',
    category: '경조직 질환',
    severity: 'low',
    summary: '노출된 상아세관을 통해 자극이 전달되어 짧고 날카로운 통증이 발생하는 상태.',
    causes: ['잇몸 퇴축에 의한 치근 노출', '과도한 칫솔질로 인한 마모', '산 침식(erosion)', '치아 균열'],
    symptoms: ['찬 공기·찬물·단 음식에 순간적 시림', '칫솔질 시 통증', '자극이 사라지면 통증도 소실'],
    treatment: ['지각과민 처치제(질산칼륨·불소바니시) 도포', '저마모 칫솔질 교육', '노출 치근 수복', '원인(교합·산) 조절'],
    prevention: ['부드러운 칫솔·올바른 칫솔질', '산성 음식 섭취 후 즉시 칫솔질 자제', '정기 검진'],
  },
  {
    id: 'tooth-wear',
    nameKo: '치아 마모·침식',
    nameEn: 'Tooth Wear (Attrition·Abrasion·Erosion·Abfraction)',
    category: '경조직 질환',
    severity: 'medium',
    summary: '세균 외 원인으로 치질이 점진적으로 소실되는 비우식성 병변의 총칭.',
    causes: ['이갈이·이악물기(교모)', '잘못된 칫솔질·이쑤시개(마모)', '산성 음식·역류(침식)', '교합응력 집중(abfraction)'],
    symptoms: ['교합면·절단연 평탄화', '치경부 쐐기 모양 결손', '상아질 노출과 시림', '치아 변색·길이 감소'],
    classification: {
      title: '기전에 따른 분류',
      items: [
        { label: '교모(Attrition)', description: '치아끼리 접촉으로 인한 마모(이갈이 등).' },
        { label: '마모(Abrasion)', description: '치아 외 물질의 마찰(칫솔·연마제).' },
        { label: '침식(Erosion)', description: '세균 외 화학적 산에 의한 용해.' },
        { label: 'Abfraction', description: '교합응력에 의한 치경부 미세 파절.' },
      ],
    },
    treatment: ['원인 제거(나이트가드·식이조절)', '지각과민 처치', '결손부 수복', '심한 경우 보철 수복'],
    prevention: ['이갈이용 교합안정장치', '산성 음식 절제', '올바른 칫솔질'],
  },
]

export const DISEASE_CATEGORIES = Array.from(new Set(DISEASES.map((d) => d.category)))
