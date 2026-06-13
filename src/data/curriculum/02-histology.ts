import type { Subject } from '@/types'

// ───────────────────────────────────────────────────────────────────────────
// 구강조직·발생학 (Oral Histology & Embryology)
// ───────────────────────────────────────────────────────────────────────────

export const HISTOLOGY: Subject = {
  id: 'histology',
  title: '구강조직·발생학',
  titleEn: 'Oral Histology & Embryology',
  area: 'basic',
  icon: 'microscope',
  description:
    '치아의 발생 과정(odontogenesis)과 경조직·치주조직의 미세구조를 다룬다. 우식·치주질환의 병태와 재생치료를 이해하는 기초가 된다.',
  chapters: [
    {
      id: 'odontogenesis',
      title: '치아의 발생',
      summary: '치배 형성에서 경조직 형성·맹출까지, 발생 단계와 관련 이상을 정리한다.',
      lessons: [
        {
          id: 'tooth-development-stages',
          title: '치배 형성과 발생 단계',
          minutes: 9,
          objectives: [
            '치판에서 시작하는 뇌상기·모상기·종상기 단계를 순서대로 설명한다.',
            '법랑기관·치유두·치낭이 각각 무엇으로 분화하는지 연결한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치아는 구강상피의 **치판(dental lamina)**에서 시작해 상피–간엽 상호작용으로 발생한다. 형태에 따라 **뇌상기 → 모상기 → 종상기**로 진행한다.',
            },
            {
              type: 'figure',
              figure: 'tooth-development',
              caption: '치아 발생 3단계 — 뇌상기(bud) · 모상기(cap) · 종상기(bell)',
            },
            {
              type: 'table',
              caption: '발생 단계 요약',
              headers: ['단계', '영문', '특징'],
              rows: [
                ['뇌상기', 'Bud stage', '치판이 간엽으로 싹처럼 증식'],
                ['모상기', 'Cap stage', '법랑기관 형성, 치유두·치낭 분화 시작'],
                ['종상기', 'Bell stage', '치관 형태 결정, 경조직 형성 직전 세포 분화'],
              ],
            },
            {
              type: 'definition',
              items: [
                { term: '법랑기관', en: 'enamel organ', def: '상피 유래 → 법랑모세포로 분화해 법랑질을 형성.' },
                { term: '치유두', en: 'dental papilla', def: '간엽 유래 → 상아모세포(상아질)·치수로 분화.' },
                { term: '치낭', en: 'dental follicle', def: '간엽 유래 → 백악질·치주인대·치조골로 분화.' },
              ],
            },
            {
              type: 'callout',
              variant: 'mnemonic',
              title: '암기 — 무엇이 무엇이 되는가',
              items: [
                '법랑기관(상피) → **법랑질**',
                '치유두(간엽) → **상아질 + 치수**',
                '치낭(간엽) → **백악질 + 치주인대 + 치조골**(=치주조직)',
              ],
            },
          ],
          summary: [
            '발생 순서: 치판 → 뇌상기 → 모상기 → 종상기.',
            '법랑질은 상피(법랑기관), 나머지는 간엽(치유두·치낭)에서 유래.',
            '종상기에서 치관 형태와 세포 분화가 결정된다.',
          ],
          keyTerms: [
            { term: '치판', en: 'dental lamina' },
            { term: '법랑기관', en: 'enamel organ' },
            { term: '치유두', en: 'dental papilla' },
          ],
        },
        {
          id: 'eruption-anomalies',
          title: '경조직 형성·맹출과 발생 이상',
          minutes: 8,
          objectives: [
            '상아질→법랑질 순의 경조직 형성과 맹출 과정을 설명한다.',
            '과잉치·선천결손·법랑질형성부전 등 대표적 발생 이상을 구분한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '종상기 후 **상아모세포가 먼저 상아질**을, 이어 **법랑모세포가 법랑질**을 형성한다(상아질이 법랑질 형성을 유도). 치근이 자라며 치아가 구강으로 **맹출**한다.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '상아질 형성(상아모세포) → 법랑질 형성(법랑모세포).',
                '치근 형성(Hertwig 상피근초가 형태 결정).',
                '맹출 — 치관이 구강으로 이동, 대합치와 교합 형성.',
                '맹출 후 법랑모세포 소실 → 법랑질은 재생 불가.',
              ],
            },
            {
              type: 'table',
              caption: '대표적 치아 발생 이상',
              headers: ['이상', '설명'],
              rows: [
                ['과잉치(supernumerary)', '정상보다 많은 치아. 상악 정중부 정중과잉치(mesiodens) 흔함'],
                ['선천결손(hypodontia)', '치배 미형성. 상악 측절치·제3대구치·제2소구치 호발'],
                ['법랑질형성부전', '법랑질 양·질 이상. 불소증, 유전성(amelogenesis imperfecta)'],
                ['치아종(odontoma)', '치성 조직의 과오종성 증식'],
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '임상 연결',
              items: [
                '법랑질은 무세포로 재생되지 않으므로 손상은 수복으로만 회복된다.',
                '발생기 과불소 노출 → 불소증(반점·착색). 적정 농도는 우식 예방.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/diseases', label: '구강 질환', desc: '우식·지각과민 등 경조직 병태' },
                { to: '/glossary', label: '용어집', desc: '발생·조직 용어 검색' },
              ],
            },
          ],
          summary: [
            '경조직 형성 순서: 상아질 → 법랑질(상아질이 법랑질 형성 유도).',
            '법랑모세포는 맹출 후 소실 → 법랑질 재생 불가.',
            '대표 이상: 과잉치·선천결손·법랑질형성부전.',
          ],
          keyTerms: [
            { term: '정중과잉치', en: 'mesiodens' },
            { term: '선천결손', en: 'hypodontia' },
          ],
        },
      ],
    },
    {
      id: 'hard-tissue-histology',
      title: '경조직·치주조직 조직학',
      summary: '법랑질·상아질·치수·백악질·치주인대의 미세구조와 임상적 의미를 학습한다.',
      lessons: [
        {
          id: 'enamel-dentin',
          title: '법랑질과 상아질의 미세구조',
          minutes: 8,
          objectives: [
            '법랑소주(enamel rod)와 상아세관(dentinal tubule)의 구조를 설명한다.',
            '상아질의 통증 전달 기전(유체역학설)을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '법랑질은 **법랑소주(enamel rod)**가 다발로 배열된 구조이며, 상아질은 상아모세포 돌기가 든 **상아세관(dentinal tubule)**이 방사상으로 뻗어 있다.',
            },
            {
              type: 'figure',
              figure: 'enamel-structure',
              caption: '법랑소주와 상아세관의 모식도',
            },
            {
              type: 'definition',
              items: [
                { term: '법랑소주', en: 'enamel rod', def: '법랑질의 기본 단위. 열쇠구멍(keyhole) 단면, CEJ→표면 방향 배열.' },
                { term: '상아세관', en: 'dentinal tubule', def: '치수→법랑질 방향의 미세관. 자극 시 내부 유체 이동으로 통증 유발.' },
                { term: '유체역학설', en: 'hydrodynamic theory', def: '세관 내 유체 흐름이 상아모세포·신경을 자극 → 지각과민 통증 설명.' },
              ],
            },
            {
              type: 'callout',
              variant: 'clinical',
              title: '지각과민의 기전',
              text: '치경부 노출·마모로 상아세관이 개방되면 냉·온·삼투 자극이 세관 유체를 움직여 통증을 유발한다. 세관을 막는 약제(질산칼륨·불소바니시)가 치료 원리다.',
            },
            {
              type: 'crossref',
              links: [{ to: '/diseases', label: '상아질 지각과민증', desc: 'dentin-hypersensitivity' }],
            },
          ],
          summary: [
            '법랑질 = 법랑소주 다발, 상아질 = 상아세관 구조.',
            '지각과민은 세관 유체 이동(유체역학설)으로 설명된다.',
            '세관 폐쇄가 지각과민 치료의 핵심 원리.',
          ],
          keyTerms: [
            { term: '법랑소주', en: 'enamel rod' },
            { term: '유체역학설', en: 'hydrodynamic theory' },
          ],
        },
        {
          id: 'pulp-periodontium',
          title: '치수·백악질·치주조직 조직학',
          minutes: 8,
          objectives: [
            '치수의 구성과 노화에 따른 변화를 설명한다.',
            '치주인대 Sharpey 섬유와 부착치은의 역할을 이해한다.',
          ],
          blocks: [
            {
              type: 'paragraph',
              text: '치수는 상아모세포·신경·혈관·결합조직으로 구성된 연조직이며, 치주조직(백악질·치주인대·치조골·치은)은 치아를 골에 고정하고 완충한다.',
            },
            {
              type: 'list',
              items: [
                '**치수** — 외층에 상아모세포층, 내부에 신경·혈관. 나이가 들면 2차 상아질로 치수강이 좁아짐.',
                '**백악질** — 치주인대 Sharpey 섬유가 매립되는 부착면. 무혈관·평생 형성.',
                '**치주인대(PDL)** — 교원섬유 다발이 백악질↔치조골을 연결, 저작압 완충·고유수용감각.',
                '**치은** — 유리치은·부착치은·치간유두. 건강 시 산호색·점몰, 열구 1–3mm.',
              ],
            },
            {
              type: 'figure',
              figure: 'tooth-cross-section',
              caption: '치주조직의 구성 — 치은·치주인대·백악질·치조골',
            },
            {
              type: 'callout',
              variant: 'key',
              title: '핵심',
              items: [
                'PDL은 치아를 “매달아” 고정하고 저작압을 흡수한다.',
                '부착치은의 폭이 충분해야 치주 건강·보철 예후가 좋다.',
                'CEJ–치조정 거리(생물학적 폭경)는 보철·수복 설계의 제약이 된다.',
              ],
            },
            {
              type: 'crossref',
              links: [
                { to: '/anatomy', label: '치주조직 단면', desc: '치은·PDL·백악질·치조골' },
              ],
            },
          ],
          summary: [
            '치수 = 상아모세포·신경·혈관, 노화 시 치수강 협착.',
            'PDL Sharpey 섬유가 백악질–치조골을 연결해 고정·완충.',
            '부착치은·생물학적 폭경은 보철 설계의 기준.',
          ],
          keyTerms: [
            { term: 'Sharpey 섬유' },
            { term: '생물학적 폭경', en: 'biologic width' },
          ],
        },
      ],
    },
  ],
}
