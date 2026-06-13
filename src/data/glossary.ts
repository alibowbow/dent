import type { GlossaryEntry } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 치의학 용어집 (Glossary)
// ───────────────────────────────────────────────────────────────────────────

export const GLOSSARY: GlossaryEntry[] = [
  // 방향·위치
  { term: '근심', termEn: 'Mesial', hanja: '近心', category: '방향·위치', definition: '치열궁을 따라 정중선에 가까운 방향.' },
  { term: '원심', termEn: 'Distal', hanja: '遠心', category: '방향·위치', definition: '치열궁을 따라 정중선에서 먼 방향.' },
  { term: '협측', termEn: 'Buccal', hanja: '頰側', category: '방향·위치', definition: '구치부에서 뺨을 향하는 방향.' },
  { term: '설측', termEn: 'Lingual', hanja: '舌側', category: '방향·위치', definition: '혀를 향하는 방향(하악).' },
  { term: '교합면', termEn: 'Occlusal', hanja: '咬合面', category: '방향·위치', definition: '구치가 씹는 면.' },
  { term: '정중선', termEn: 'Midline', hanja: '正中線', category: '방향·위치', definition: '얼굴·치열을 좌우로 나누는 가상의 중앙선.' },

  // 해부
  { term: '치관', termEn: 'Crown', hanja: '齒冠', category: '해부', definition: '법랑질로 덮인 치아의 머리 부분.' },
  { term: '치근', termEn: 'Root', hanja: '齒根', category: '해부', definition: '치조골에 매식되는 치아의 뿌리 부분.' },
  { term: '치경부', termEn: 'Cervix / CEJ', hanja: '齒頸部', category: '해부', definition: '치관과 치근이 만나는 잘록한 부위(백악-법랑 경계).' },
  { term: '교두', termEn: 'Cusp', hanja: '咬頭', category: '해부', definition: '구치 교합면의 뾰족하게 솟은 돌기.' },
  { term: '치수강', termEn: 'Pulp Chamber', hanja: '齒髓腔', category: '해부', definition: '치관 내부의 치수가 들어있는 공간.' },
  { term: 'Carabelli 결절', termEn: 'Cusp of Carabelli', category: '해부', definition: '상악 제1대구치 근심설측 교두에 흔한 부가 결절.' },

  // 표기
  { term: 'FDI 표기', termEn: 'FDI Notation', category: '표기', definition: '사분악+위치의 두 자리 숫자 국제 표기법(ISO 3950).' },
  { term: 'Universal 표기', termEn: 'Universal Numbering', category: '표기', definition: '영구치 1–32, 유치 A–T로 표기하는 미국식 체계.' },
  { term: 'Palmer 표기', termEn: 'Palmer Notation', category: '표기', definition: '사분악 괄호와 숫자/문자로 나타내는 표기법.' },
  { term: '사분악', termEn: 'Quadrant', hanja: '四分顎', category: '표기', definition: '구강을 정중선·교합평면으로 나눈 네 영역.' },

  // 질환
  { term: '우식', termEn: 'Caries', hanja: '齲蝕', category: '질환', definition: '세균 산에 의한 치아 경조직 탈회·붕괴.' },
  { term: '치면세균막', termEn: 'Plaque', category: '질환', definition: '치면에 형성되는 세균 biofilm. 우식·치주질환의 원인.' },
  { term: '치석', termEn: 'Calculus', hanja: '齒石', category: '질환', definition: '석회화된 치면세균막. 스케일링으로 제거한다.' },
  { term: '치주낭', termEn: 'Periodontal Pocket', category: '질환', definition: '부착소실로 깊어진 치은열구. 치주염의 지표.' },
  { term: '부착소실', termEn: 'Attachment Loss', category: '질환', definition: 'CEJ 기준 치주조직 부착이 파괴된 정도.' },
  { term: '동요도', termEn: 'Mobility', hanja: '動搖度', category: '질환', definition: '치아가 흔들리는 정도. 치주·외상 평가 지표.' },

  // 재료·수복
  { term: '복합레진', termEn: 'Composite Resin', category: '재료', definition: '치아색의 광중합형 수복재료.' },
  { term: '아말감', termEn: 'Amalgam', category: '재료', definition: '수은 합금의 전통적 수복재료(은색).' },
  { term: 'GIC', termEn: 'Glass Ionomer Cement', category: '재료', definition: '불소를 방출하는 접착성 시멘트 수복재.' },
  { term: '가타퍼차', termEn: 'Gutta-percha', category: '재료', definition: '근관 충전에 쓰이는 고무상 재료.' },

  // 보철·외과
  { term: '인레이/온레이', termEn: 'Inlay / Onlay', category: '보철', definition: '간접 제작 후 접착하는 부분 수복물.' },
  { term: '브릿지', termEn: 'Bridge', category: '보철', definition: '상실 치아 양쪽을 지대치로 연결한 고정성 보철.' },
  { term: '의치', termEn: 'Denture', hanja: '義齒', category: '보철', definition: '탈착 가능한 인공 치아 보철(틀니).' },
  { term: '골유착', termEn: 'Osseointegration', category: '보철', definition: '임플란트 표면과 골이 직접 결합하는 현상.' },

  // 치주·진단
  { term: '스케일링', termEn: 'Scaling', category: '치주', definition: '치면의 치석·세균막을 제거하는 처치.' },
  { term: '치근활택술', termEn: 'Root Planing (SRP)', category: '치주', definition: '치근면을 매끄럽게 다듬는 치은연하 처치.' },
  { term: '러버댐', termEn: 'Rubber Dam', category: '진단·기구', definition: '치아를 격리해 방습·감염관리하는 고무막.' },
  { term: '교합', termEn: 'Occlusion', hanja: '咬合', category: '진단·기구', definition: '상하악 치아가 맞물리는 접촉 관계.' },
]

export const GLOSSARY_CATEGORIES = Array.from(new Set(GLOSSARY.map((g) => g.category)))
