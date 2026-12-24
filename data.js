/*  ════════════════════════════════════════════════════════════════
    DASHBOARD_DATA — Humanoid Dashboard 통합 데이터 레이어
    모든 페이지에서 <script src="data.js"> 로 참조
    출처: 1차 데이터만 사용 (BD IR, HMG IR, JPM Conference 2026,
          Omdia, SNE Research, OECD, IFR, McKinsey,
          Tesla IR, GGII, Trendforce, SBI Research, NVIDIA, Google DeepMind)
    ════════════════════════════════════════════════════════════════ */
const DASHBOARD_DATA = {

  /* ══════════════════════════════════════
     공통 설정
     ══════════════════════════════════════ */
  fx: 1450,
  version: '2.0',
  lastUpdated: '2026-08-23',

  /* ══════════════════════════════════════
     연도별 출하량 시나리오 (단위: 천 대)
     ══════════════════════════════════════ */
  scenarios: {
    sne_base: {
      name: 'SNE Base',
      source: 'SNE Research (2025)',
      desc: 'SNE Research 기준 보수적 전망. 2030년 전후 초기 양산, 2035년 ROI 검증 후 본격 확장.',
      shipments: {
        2024: [2.3, 4500, 800], 2025: [13.4, 4700, 1200], 2026: [50, 5000, 1800],
        2027: [100, 5400, 2600], 2028: [200, 5900, 3500], 2029: [400, 6500, 4500],
        2030: [690, 7200, 5500], 2031: [1100, 7800, 6500], 2032: [1800, 8500, 7500],
        2033: [2800, 9200, 8500], 2034: [4200, 10000, 9500], 2035: [6790, 11000, 10500],
        2036: [10000, 12000, 11500], 2037: [15000, 13000, 12500], 2038: [22000, 14000, 13500],
        2039: [33000, 15000, 14500], 2040: [53300, 16500, 15500],
      }
    },
    gs_bull: {
      name: '업계 Base',
      source: '업계 추정 (2026.8.30)',
      desc: '업계 추정 기본 전망(26.8.30 상향 개정 — 구 낙관치를 base가 흡수). 2030년 89만대, 2035년 648만대. 2036~40년 [자체 연장 추정: 성장률 49%→25% 점감].',
      shipments: {
        2024: [2.3, 4500, 800], 2025: [14.7, 4700, 1200], 2026: [75, 5000, 1800],
        2027: [148, 5400, 2600], 2028: [299, 5900, 3500], 2029: [594, 6500, 4500],
        2030: [890, 7200, 5500], 2031: [1323, 7800, 6500], 2032: [1966, 8500, 7500],
        2033: [2924, 9200, 8500], 2034: [4351, 10000, 9500], 2035: [6478, 11000, 10500],
        2036: [9400, 12000, 11500], 2037: [13150, 13000, 12500], 2038: [17750, 14000, 13500],
        2039: [23080, 15000, 14500], 2040: [28850, 16500, 15500],
      }
    },
    tesla_acc: {
      name: 'Tesla 가속',
      source: 'Tesla IR + Musk 발언 (2026)',
      desc: 'Tesla Optimus 100만대 목표 중심. 중국 업체 양산 가속 반영. 2030년 100만대 돌파 시나리오.',
      shipments: {
        2024: [2.3, 4500, 800], 2025: [13.4, 4700, 1200], 2026: [80, 5000, 1800],
        2027: [200, 5400, 2600], 2028: [500, 5900, 3500], 2029: [800, 6500, 4500],
        2030: [1200, 7200, 5500], 2031: [2000, 7800, 6500], 2032: [3500, 8500, 7500],
        2033: [5500, 9200, 8500], 2034: [8000, 10000, 9500], 2035: [12000, 11000, 10500],
        2036: [18000, 12000, 11500], 2037: [28000, 13000, 12500], 2038: [42000, 14000, 13500],
        2039: [65000, 15000, 14500], 2040: [100000, 16500, 15500],
      }
    },
    oecd_replace: {
      name: 'OECD 대체율',
      source: 'OECD 노동가능인구 전망 + 대체율 40% 가정',
      desc: 'OECD 노동가능인구 감소분 기반. 2035년 누적 2,161만대 필요, 내구연한 3년 가정 시 연 1,000만대 생산.',
      shipments: {
        2024: [2.3, 4500, 800], 2025: [15, 4700, 1200], 2026: [70, 5000, 1800],
        2027: [189, 5400, 2600], 2028: [361, 5900, 3500], 2029: [667, 6500, 4500],
        2030: [1167, 7200, 5500], 2031: [1926, 7800, 6500], 2032: [2986, 8500, 7500],
        2033: [4643, 9200, 8500], 2034: [6965, 10000, 9500], 2035: [10000, 11000, 10500],
        2036: [12000, 12000, 11500], 2037: [14000, 13000, 12500], 2038: [16000, 14000, 13500],
        2039: [18000, 15000, 14500], 2040: [21609, 16500, 15500],
      }
    },
  },

  /* ══════════════════════════════════════
     2025년 실적 업체별 출하량 (각사 발표·언론종합, 2025)
     ══════════════════════════════════════ */
  /* 집계 기준 상이 주의(26.9.6 기록): 본 표 합계 15,324대(각사 발표 합산) vs 글로벌 1.8만대·중국 1.4만대(로보티즈 IR 26.9.2 인용, 원보고서 미확보) vs 2.2만대·중국 2만대(언론 보도 기준, WRC 참관 노트) — 수치는 각사 발표 기준 유지, 보고만 */
  shipments2025: [
    { name: 'AGIBOT', units: 5168, country: '🇨🇳' },
    { name: 'Unitree', units: 5500, country: '🇨🇳' },
    { name: 'UBTECH', units: 1079, country: '🇨🇳' },
    { name: 'Fourier Intelligence', units: 500, country: '🇨🇳' },
    { name: 'Leju Robotics', units: 577, country: '🇨🇳' },
    { name: 'Tesla', units: 1000, country: '🇺🇸' },
    { name: 'Agility Robotics', units: 1000, country: '🇺🇸' },
    { name: 'Figure AI', units: 400, country: '🇺🇸' },
    { name: '1X Technologies', units: 100, country: '🇺🇸' },
  ],

  /* ══════════════════════════════════════
     1대당 BOM 원단위
     ══════════════════════════════════════ */
  bom: [
    { id: 'battery', name: '배터리 팩', unit: 'kWh', qty: 2.3, price: 130, priceUnit: '$/kWh',
      note: 'Optimus 2.3kWh, 52V. NCMA/NCA 원통형. SNE: 25년 1.35→30년 1.98→35년 2.6kWh', color: '#4ecdc4' },
    { id: 'harmonic', name: '하모닉 감속기', unit: '개', qty: 20, price: 350, priceUnit: '$/개',
      note: 'HDS 독과점 60-70% M/S. 20개는 BOM 가정(Optimus 22년 시제품 몸체 회전형은 14개). R&D 난이도 5', color: '#FF6B6B' },
    { id: 'rv_gear', name: 'RV 감속기', unit: '개', qty: 4, price: 800, priceUnit: '$/개',
      note: 'Nabtesco 독점. 고토크 관절(엉덩이·무릎·어깨) 전용', color: '#C44569' },
    { id: 'servo', name: '서보모터 (BLDC/PMSM)', unit: '개', qty: 28, price: 120, priceUnit: '$/개',
      note: '관절당 1개. PMSM 효율 90-95% 물리한계 근접', color: '#F8B739' },
    { id: 'inverter', name: '인버터/모터드라이브', unit: '개', qty: 28, price: 15, priceUnit: '$/개',
      note: 'SiC/GaN 전력반도체. 효율 1%p 개선 = GW 스케일 절감', color: '#6C5CE7' },
    { id: 'ndfeb', name: 'NdFeB 자석', unit: 'kg', qty: 2.0, price: 95, priceUnit: '$/kg',
      note: '중국 처리 85% 통제. 무어의 법칙 없음 → 선형 증가', color: '#A29BFE' },
    { id: 'copper', name: '구리 (모터 권선)', unit: 'kg', qty: 5.0, price: 9.5, priceUnit: '$/kg',
      note: 'LME 기준. 10억대×5kg = 500만톤 (세계 채굴량 24%)', color: '#E17055' },
    { id: 'sensor', name: '센서 (LiDAR·토크·IMU)', unit: '세트', qty: 1, price: 1500, priceUnit: '$/세트',
      note: '제조원가 비중 약 15%. 위치·전류센서=ALGM, 토크·촉각=VPG. 촉각센서 원가 11%', color: '#00B894' },
    { id: 'compute', name: 'AI SoC / 엣지칩', unit: '개', qty: 1, price: 500, priceUnit: '$/개',
      note: 'DEEPX DX-M1 NPU 30FPS/5W. SW 비중 6%', color: '#0984E3' },
    { id: 'structure', name: '구조체 (프레임·케이블)', unit: '세트', qty: 1, price: 800, priceUnit: '$/세트',
      note: '탄소섬유 뼈대·전력케이블. 제조원가 비중 10%', color: '#636E72' },
  ],

  /* ══════════════════════════════════════
     부품사 M/S 매핑 (TAM 배분용)
     ══════════════════════════════════════ */
  companies: {
    harmonic: [
      { name: 'HDS (일본)', ms: 0.65, ticker: '6324.JP', flag: '🇯🇵' },
      { name: '중국 업체', ms: 0.25, ticker: '-', flag: '🇨🇳' },
      { name: '기타', ms: 0.10, ticker: '-', flag: '🌐' },
    ],
    rv_gear: [
      { name: 'Nabtesco', ms: 0.60, ticker: '6268.JP', flag: '🇯🇵' },
      { name: '기타', ms: 0.40, ticker: '-', flag: '🌐' },
    ],
    servo: [
      { name: 'Yaskawa', ms: 0.20, ticker: '6506.JP', flag: '🇯🇵' },
      { name: 'Nidec', ms: 0.15, ticker: '6594.JP', flag: '🇯🇵' },
      { name: '현대모비스', ms: 0.10, ticker: '012330', flag: '🇰🇷' },
      { name: 'HL만도', ms: 0.08, ticker: '204320', flag: '🇰🇷' },
      { name: '중국 업체', ms: 0.30, ticker: '-', flag: '🇨🇳' },
      { name: '기타', ms: 0.17, ticker: '-', flag: '🌐' },
    ],
    inverter: [
      { name: 'Infineon', ms: 0.25, ticker: 'IFNNY', flag: '🇩🇪' },
      { name: 'Onsemi', ms: 0.20, ticker: 'ON', flag: '🇺🇸' },
      { name: 'STMicro', ms: 0.18, ticker: 'STM', flag: '🇪🇺' },
      { name: 'ROHM', ms: 0.12, ticker: '6963.JP', flag: '🇯🇵' },
      { name: 'Wolfspeed', ms: 0.08, ticker: 'WOLF', flag: '🇺🇸' },
      { name: '기타', ms: 0.17, ticker: '-', flag: '🌐' },
    ],
    ndfeb: [
      { name: '중국 업체', ms: 0.85, ticker: '-', flag: '🇨🇳' },
      { name: 'MP Materials', ms: 0.05, ticker: 'MP', flag: '🇺🇸' },
      { name: 'Lynas', ms: 0.05, ticker: 'LYC', flag: '🇦🇺' },
      { name: '기타', ms: 0.05, ticker: '-', flag: '🌐' },
    ],
    battery: [
      { name: 'LG에너지솔루션', ms: 0.30, ticker: '373220', flag: '🇰🇷' },
      { name: '삼성SDI', ms: 0.15, ticker: '006400', flag: '🇰🇷' },
      { name: 'CATL', ms: 0.25, ticker: '300750.SZ', flag: '🇨🇳' },
      { name: 'Panasonic', ms: 0.10, ticker: '6752.JP', flag: '🇯🇵' },
      { name: '기타', ms: 0.20, ticker: '-', flag: '🌐' },
    ],
    sensor: [
      { name: 'Cognex', ms: 0.15, ticker: 'CGNX', flag: '🇺🇸' },
      { name: 'Novanta (ATI)', ms: 0.10, ticker: 'NOVT', flag: '🇺🇸' },
      { name: 'Allegro', ms: 0.08, ticker: 'ALGM', flag: '🇺🇸' },
      { name: 'VPG', ms: 0.05, ticker: 'VPG', flag: '🇺🇸' },
      { name: '기타', ms: 0.62, ticker: '-', flag: '🌐' },
    ],
  },

  /* ══════════════════════════════════════
     배터리 케미스트리 믹스 (SNE Research)
     ══════════════════════════════════════ */
  chemMix: {
    2025: { ncm: 0.70, lfp: 0.20, semiSolid: 0.08, solidState: 0.02 },
    2030: { ncm: 0.50, lfp: 0.15, semiSolid: 0.20, solidState: 0.15 },
    2035: { ncm: 0.25, lfp: 0.05, semiSolid: 0.20, solidState: 0.50 },
    2040: { ncm: 0.10, lfp: 0.02, semiSolid: 0.15, solidState: 0.73 },
  },

  /* ══════════════════════════════════════
     전력 수요 기준
     ══════════════════════════════════════ */
  power: {
    perRobotKW: 2.0,
    perIndustrialKW: 5.0,
    perAmrKW: 0.5,
    usGridCapTW: 1.2,
    dcDemandGW: 120,
  },

  /* ══════════════════════════════════════
     OEM 생산 목표 — JPM Conference 2026 업데이트
     ══════════════════════════════════════ */
  oemTargets: [
    { name: 'Tesla', flag: '🇺🇸', target2026: '5~10만 CAPA', target2030: '100만대 목표', price: '$20~30K', battery: '2.3kWh / 2170 원통형' },
    { name: 'Boston Dynamics', flag: '🇺🇸', target2026: 'RMAC 26.8 소규모 가동·26.9.21 공식 개소 발표', target2030: '3만 CAPA (2028E)', price: '-', battery: 'Self-swappable' },
    { name: 'AGIBOT', flag: '🇨🇳', target2026: '수만대', target2030: '-', price: '-', battery: '-' },
    { name: 'UBTECH', flag: '🇨🇳', target2026: '1만대', target2030: '-', price: '-', battery: '-' },
    { name: 'Unitree', flag: '🇨🇳', target2026: '-', target2030: '-', price: '$16K~', battery: '-' },
    { name: 'Figure AI', flag: '🇺🇸', target2026: '-', target2030: '-', price: '-', battery: '-' },
    { name: 'Agility', flag: '🇺🇸', target2026: '1만 CAPA', target2030: '3만대(28E) · 공시 기준: 설계 능력 연 1만 대, 회사 예시 2035년 약 25,000대 출하', price: '-', battery: '-' },
  ],

  /* ══════════════════════════════════════
     OEM Bottom-Up 초기값 (만 대)
     ══════════════════════════════════════ */
  oemBottomUp: [
    { n: 'Tesla', f: '🇺🇸', d: 20 },
    { n: 'AGIBOT', f: '🇨🇳', d: 15 },
    { n: 'Unitree', f: '🇨🇳', d: 8 },
    { n: 'UBTECH', f: '🇨🇳', d: 5 },
    { n: 'Figure', f: '🇺🇸', d: 5 },
    { n: 'BD/Agility', f: '🇺🇸', d: 5 },
    { n: '중국 기타', f: '🇨🇳', d: 8 },
    { n: '기타', f: '🌐', d: 3 },
  ],

  /* ══════════════════════════════════════
     한국 밸류체인 — JPM Conference 2026 업데이트
     ══════════════════════════════════════ */
  krValueChain: [
    { company: '현대모비스', ticker: '012330', parts: '액추에이터·헤드모듈·그리퍼·배터리팩', customer: 'BD Atlas', note: 'BD 모든 액추에이터 부품 100% 공급 공식 발표 (JPM 2026)', cat: 'act' },
    { company: 'HL만도', ticker: '204320', parts: '액추에이터·주차로봇', customer: 'BD Spot·EV', note: '2028 휴머노이드 공급 원년', cat: 'act' },
    { company: '에스엘', ticker: '005765', parts: '레그모듈·MobED 위탁생산', customer: 'BD·현대차', note: '배터리팩 포함 위탁생산', cat: 'act' },
    { company: '계양전기', ticker: '012200', parts: '액추에이터 (대당 12개)', customer: '현대차 MobED', note: '-', cat: 'act' },
    { company: '레인보우로보틱스', ticker: '277810', parts: '모바일 휴머노이드(바퀴형 양팔)·협동로봇', customer: '삼성전자(최대주주, 1~9월 매출 117.9억)·대학·연구소', note: '휴머노이드용 QDD 액추에이터 시제품 성능 검증 완료·모터 6종·유성감속기 모듈 6종(분기보고서 26.9) · 세종 신사옥·제조시설 투자 294.7억원(26.7.13 정정)', cat: 'act' },
    { company: '원익로보틱스', ticker: '-', parts: '로봇 핸드', customer: '-', note: '제3자배정 3,500억원(납입 예정일 26.11.20, 12.14 조회 기준 완료 공시 미확인) · 인수자: IMM크레딧솔루션 계열 투자목적법인·사모투자신탁, 한국산업은행(첨단전략산업기금) · 시설자금 1,839억원(공장·AX센터, 2026~2031년) (원익홀딩스 공시 26.8.28, 26.11.10 정정)', cat: 'act' },
    { company: '삼현', ticker: '437730', parts: '액추에이터 모듈(모터·감속기·제어기)', customer: '북미 휴머노이드사', note: '26.9 북미 휴머노이드 고객사 초도 양산 수주(금액·수량 비공개) · 12월 첫 출하 예정 (회사 보도자료 26.9.21) · 2공장 액추에이터 CAPA 50만개 27.4까지 확보 계획 (회사 자료 26.11) · 자동화 라인 CAPA 모터 150만개(액추에이터용 50만·단품 공급용 100만)·제어기 100만개·감속기 50만개 — 회사 목표(회사 IR 26.11)', cat: 'act' },
    { company: '현대오토에버', ticker: '307950', parts: 'SI·관제·Robot OS', customer: 'BD·HMG', note: 'HMG 로보틱스 시스템 통합 담당 (JPM 2026)', cat: 'ctrl' },
    { company: '현대글로비스', ticker: '086280', parts: '생산·판매 물류', customer: 'BD·HMG', note: 'SCM 백본 · 물류 테스트베드 (JPM 2026)', cat: 'ctrl' },
    { company: '로보티즈', ticker: '108490', parts: '사이클로이드(DYD)·유성 QDD 액추에이터·로봇손', customer: '글로벌 휴머노이드 OEM', note: '다이나믹셀. Q시리즈(QDD) 미국 판매 페이지 27년 1분기 예상(26.12.14 조회) · 국내 판매일 미확인 · 우즈벡 생산기지 구축 중·27년 2분기 가동 목표(분기보고서 2026.09) · 2031년 CAPA 500만개 (IR 26.9.2) · 휴머노이드 \'사피엔스\' 26.11 출시(Q시리즈 23개, 27년 인도) · 대관절 80사이즈·소관절 60사이즈 (회사 IR 26.9) · 2028년 우즈벡 양산 시 1천만원대 — 회사 목표(회사 IR 26.9) · 26년 3분기 누적 액추에이터 출하 약 33만 개(25년 연간 약 22만 개)·연간 약 45만 개 예상(연초 목표 50만 개) · 수주잔고 100만 개 이상(25년 말 약 41만 개)(회사 발표) · Pollen Robotics 공급계약 40억 원(26.11.19) · 주요 액추에이터 FCC 인증 확보(업계 자료 26.12) · X시리즈 ASP 20~30만원대(라인업 100여 종) · 수출 물량 80% 이상 (회사 IR 26.9) · 27년 믹스 Q 4 : X 4 : Y 2(변동 가능) — 회사 목표(회사 IR 26.9) · 액추에이터 출하 26년 43만개 → 27년 101만개 — 업계 추정(26.11)', cat: 'gear' },
    { company: '에스비비테크', ticker: '389500', parts: '하모닉 감속기', customer: '대기업 휴머노이드', note: '26년 200대 생산, 매출 10% 기여 · 휴머노이드용 정밀 감속기 공급계약 12.07억(26.5.19)→정정 22.84억(26.7.28)·별건 19.23억(26.8.24), 상대 국내 로봇 제조사 (DART)', cat: 'gear' },
    { company: '에스피지', ticker: '058610', parts: '유성감속기 QDD 액추에이터', customer: '레인보우로보틱스(하모닉·유성 감속기)', note: '26 상반기 SDD 양산, 연 5천대 목표 · 정밀감속기 CAPA 연 26만개 · 유성·하모닉·사이클로이드 3종 생산 (회사 자료 26.11) · CAPA는 26년 판매량 3.4만개의 약 8배 — 업계 추정(26.11) · 삼성전자 봇핏 감속기·액추에이터 공급 이력 · LG전자 악시움 액추에이터용 감속기 기술 협력 진행(업계 자료 26.12)', cat: 'gear' },
    { company: '우림피티에스', ticker: '101170', parts: '휴머노이드용 소형 유성기어 감속기(액추에이터 개발 중)', customer: '로봇 부문 주요 고객 \'북미 B사, 국내 L사·H사 외\'(분기보고서 2026.09 표기)', note: '-', cat: 'gear' },
    { company: '한라캐스트', ticker: '125490', parts: 'Al/Mg 다이캐스팅 구조체', customer: '글로벌 휴머노이드사(개발 수주)', note: '마그네슘 다이캐스팅 국내 독보적(Optimus V2 외장소재 이력) · 수주잔고 25년말 1.2조/1Q26 1.1조 · 글로벌 AI 자동차사 1차 협력사 등록 (언론종합·공시) · 로봇 수주잔고 1Q26말 136억→2Q26말 303억(개발·샘플 단계, 회사 자료)', cat: 'body' },
    { company: '화신', ticker: '010690', parts: '바디/앞부분', customer: 'BD Atlas 후보', note: '기존 샤시 업체', cat: 'body' },
    { company: '서연이화', ticker: '200880', parts: '외장·골격', customer: '-', note: '-', cat: 'body' },
    { company: '한국피아이엠', ticker: '448900', parts: 'MIM 감속기 ASSY·티타늄 분말·구조 부품', customer: 'BD·현대차·북미 로봇사', note: '하모닉 미검토(유성·사이클로이드 2트랙) · 구조 부품 소량 양산 발주 진행, BD가 타임라인 최선두 (컨콜 26.8.27) · 손 감속기 지름 8~20mm 개발(대당 24~40개), 글로벌 휴머노이드사향 6종 샘플 테스트·27년 초 양산 여부 결정 (회사 자료 26.11)', cat: 'gear' },
    { company: 'LG에너지솔루션', ticker: '373220', parts: '원통형 배터리 2170', customer: 'Optimus + 로봇 6곳', note: '미국 AZ 현지조달', cat: 'batt' },
    { company: '삼성SDI', ticker: '006400', parts: '원통형 배터리', customer: '현대차 MobED', note: '헝가리 2028 양산 · 휴머노이드용 원형 셀 일부 채용 물량 확인 (IR 26.9.1) · 원형 배터리 우주항공·휴머노이드 신규 거래선 확보 (3Q26 실적 발표자료 26.10) · 신규 사업용 고출력·장수명 원형, 글로벌 선도 업체를 거래선으로 확보(고객명 미공개) (3Q26 실적 콜 발언 26.10.29) · 신규 사업 물량 27년부터 증가, 28년 신규 사업 합산이 원형 매출의 10% 이상 — 회사 목표(3Q26 실적 콜 발언 26.10.29) · 휴머노이드용 전고체 배터리 샘플 출하 (3Q26 실적 발표자료 26.10) · 복수 고객과 휴머노이드 프로젝트 진행 · 26.9부터 셀·팩 샘플 공급, 고객 평가 중 · 양극재·고체전해질 공급망 준비 중 (3Q26 실적 콜 발언 26.10.29) · 27년 하반기 상용화 — 회사 목표(3Q26 실적 콜 발언 26.10.29)', cat: 'batt' },
    { company: '대주전자재료', ticker: '078600', parts: '실리콘 음극재', customer: '-', note: '고출력 배터리 핵심', cat: 'batt' },
    { company: '엘앤에프', ticker: '066970', parts: '하이니켈 양극재', customer: '-', note: 'NCMA 양극재', cat: 'batt' },
    { company: '알에스오토메이션', ticker: '140670', parts: '제어기', customer: '-', note: '-', cat: 'ctrl' },
    { company: '아진에스텍', ticker: '-', parts: '제어기', customer: '-', note: '-', cat: 'ctrl' },
    { company: '현대로템', ticker: '064350', parts: '군사용 로봇', customer: '한국 국방부', note: '고스트로보틱스 인수', cat: 'mil' },
    { company: 'LIG넥스원', ticker: '079550', parts: '군사용 로봇', customer: '한국 국방부', note: 'FCT 통과', cat: 'mil' },
  ],

  krCatNames: { act: '액추에이터', gear: '감속기', body: '구조·외장', batt: '배터리·소재', ctrl: '제어·SW·물류', mil: '군사·방산' },
  krCatColors: { act: '#FF6B6B', gear: '#6C5CE7', body: '#636E72', batt: '#4ecdc4', ctrl: '#0984E3', mil: '#e74c3c' },

  bdValueChainText: `<strong>E-Atlas:</strong> 현대모비스 (액추에이터 전량 100% 공급) — 액추에이터 8종 → 2종 통합 설계 (JPM 2026)<br>
<strong>Spot:</strong> HL만도 (액추에이터, 2027 2세대) · 에스엘 (레그모듈)<br>
<strong>Stretch:</strong> 에스엘 (방향지시등)<br>
<strong>SI/관제:</strong> 현대오토에버 (시스템 통합·Robot OS)<br>
<strong>물류:</strong> 현대글로비스 (생산·판매 SCM 백본, 물류 테스트베드)<br><br>
<strong>MobED:</strong> 계양전기 (액추에이터 대당 12개) · 삼성SDI (원통형 배터리) · 에스엘 (배터리팩 포함 위탁생산) · DEEPX (DX-M1 NPU) · 에스오에스랩 (LiDAR 대당 2개)<br><br>
<strong>HMG 로보틱스 역할 분담 (JPM Conference 2026):</strong><br>
• 현대모비스 → BD 모든 액추에이터 부품 100% 공급<br>
• 현대오토에버 → 시스템 통합 (SI) / Robot OS<br>
• 현대글로비스 → 생산·판매 물류`,

  /* ══════════════════════════════════════
     US Physical AI 밸류체인
     ══════════════════════════════════════ */
  usValueChain: [
    { company: 'NVIDIA', ticker: 'NVDA', layer: '두뇌', parts: 'GPU·시뮬레이션·Omniverse·Jetson Thor·GR00T·Cosmos', note: 'GR00T 2 월드 액션 모델 공개(26.11). 훈련→시뮬레이션→현장추론 3계층 컴퓨팅 · Digit 5 가 Halos for Robotics 첫 휴머노이드 파트너(IGX Thor + Halos Core)(Agility S-1/A 26.11.16)' },
    { company: 'Amazon', ticker: 'AMZN', layer: '두뇌·통합', parts: 'AWS·물류 자동화·창고 로봇', note: '클라우드 M/S 28% + 대규모 물류 자동화 실사용자' },
    { company: 'Rockwell Automation', ticker: 'ROK', layer: '제어', parts: 'PLC·모션제어·산업용 네트워크', note: '기존 공장 제어 병목 대표. PLC 글로벌 M/S 2위' },
    { company: 'Novanta', ticker: 'NOVT', layer: '실행·인지', parts: '정밀 모션·서보 드라이브·힘토크 센서·로봇 말단부', note: 'ATI Industrial 인수. 로보틱스&자동화 매출 32.5%. 휴머노이드 servo drive 첫 수주(26.2Q)' },
    { company: 'Cognex', ticker: 'CGNX', layer: '인지', parts: '머신비전·검사 자동화·OneVision', note: '비정형 작업 확산의 인지 계층 대표. 물류·자동차 85%' },
    { company: 'Timken', ticker: 'TKR', layer: '실행', parts: '고정밀 베어링·리니어모션·동력전달', note: 'Cone Drive·Spinea·Rollon 보유. Industrial Motion +12% YoY' },
    { company: 'Regal Rexnord', ticker: 'RRX', layer: '실행', parts: '모터·드라이브·감속기·베어링·액추에이터', note: '2025 휴머노이드 OEM $40M 수주. 관절 시스템 통합 공급' },
    { company: 'Symbotic', ticker: 'SYM', layer: '통합', parts: 'AI 물류 자동화 시스템', note: '물류 자동화 순수 성장주. 고객 집중도 리스크' },
    { company: 'Parker-Hannifin', ticker: 'PH', layer: '실행', parts: '액추에이터·리니어모션', note: '산업용 구동부 대형주' },
  ],

  /* ══════════════════════════════════════
     피지컬 AI 5계층 비용 구조
     ══════════════════════════════════════ */
  physicalAILayers: {
    automationCell: {
      total: 90724,
      source: 'Universal Robots / NVIDIA / Robotiq 공개가 기반 추정',
      layers: [
        { name: '실행 (Execution)', pct: 43.8, cost: 39725, items: '로봇 본체 $35K, 그리퍼 $4.7K', color: '#FF6B6B' },
        { name: '통합/안전 (Integration)', pct: 34.2, cost: 31000, items: '안전장비 $8K, 지그 $5K, 설치·튜닝 $15K, 교육 $3K', color: '#636E72' },
        { name: '인지 (Perception)', pct: 9.9, cost: 9000, items: '비전 카메라 $4K, 힘·토크센서 $5K', color: '#00B894' },
        { name: '제어 (Control)', pct: 6.6, cost: 6000, items: 'PLC·네트워크 연계', color: '#F8B739' },
        { name: '두뇌 (Brain)', pct: 5.5, cost: 4999, items: 'Jetson AGX Orin $2K, SW $3K', color: '#6C5CE7' },
      ]
    },
    humanoid: {
      source: 'McKinsey',
      ranges: { low: 30000, base: 90000, high: 150000 },
      breakdown: [
        { name: '액추에이터', pctRange: '40~60%', color: '#FF6B6B' },
        { name: '센싱·인지', pctRange: '10~20%', color: '#00B894' },
        { name: '연산·제어', pctRange: '10~15%', color: '#6C5CE7' },
        { name: '구조 부품', pctRange: '5~10%', color: '#636E72' },
        { name: '배터리', pctRange: '5~10%', color: '#4ecdc4' },
        { name: '기타 (냉각·배선)', pctRange: '10~15%', color: '#A29BFE' },
      ]
    }
  },

  cellBom: [
    { item: '로봇 본체', cost: 35000, layer: '실행', note: '중소형~중형 협동로봇 (UR5e $30~45K)' },
    { item: '그리퍼·말단 작업장치', cost: 4725, layer: '실행', note: 'Robotiq 공개 판매가 기준' },
    { item: '비전 카메라·조명', cost: 4000, layer: '인지', note: '기본 비전 패키지' },
    { item: '힘·토크 센서', cost: 5000, layer: '인지', note: 'Robotiq FT-300-S 6축' },
    { item: 'Jetson AGX Orin', cost: 1999, layer: '두뇌', note: 'NVIDIA 공개 판매가' },
    { item: '현장 소프트웨어', cost: 3000, layer: '두뇌', note: '기본 운용 SW' },
    { item: 'PLC·네트워크 연계', cost: 6000, layer: '제어', note: '기존 설비 연동' },
    { item: '안전장비·위험성 평가', cost: 8000, layer: '통합', note: '안전펜스 $5K+, 안전 PLC $2K+' },
    { item: '작업셀 지그·주변장치', cost: 5000, layer: '통합', note: '공작물 고정·반복정밀도 확보' },
    { item: '설치·튜닝·시운전', cost: 15000, layer: '통합', note: '현장 통합 서비스' },
    { item: '교육·초기 지원', cost: 3000, layer: '통합', note: '작업자 교육' },
  ],

  timeline: [
    { phase: '도입 초기', focus: '실행 + 통합/안전', items: '로봇 본체·감속기·안전·설치튜닝', note: '초기 예산 78%가 실행+통합에 집중' },
    { phase: '확산 국면', focus: '인지 + 제어', items: '머신비전·힘센서·PLC·모션제어', note: '비정형 작업·복수 장비 연동 병목' },
    { phase: '고도화 국면', focus: '두뇌 + SW', items: 'AI 모델·디지털트윈·시뮬레이션', note: '고객 Lock-in·반복 매출 핵심' },
    { phase: '장기 옵션', focus: '휴머노이드', items: '액추에이터 40~60% + 전신 통합', note: '범용 이동·조작 플랫폼' },
  ],

  /* ══════════════════════════════════════
     IFR 산업용 로봇 데이터 (IFR, 2024)
     ══════════════════════════════════════ */
  ifrData: {
    annualInstall2024: 542100,
    top5share: 0.80,
    chinaShare: 0.54,
    cobotShare: 0.105,
    usMfgSMEpct: 0.983,
    usCapUtil: 0.756,
  },

  /* ══════════════════════════════════════
     경쟁 구도 — 연도별 출하량 (2025 각사 발표·언론종합 / 2026·2027 [자체추정])
     ══════════════════════════════════════ */
  competitionShipments: {
    2025: [
      { n: 'AGIBOT', u: 5168, f: '🇨🇳' }, { n: 'Unitree', u: 5500, f: '🇨🇳' },
      { n: 'UBTECH', u: 1079, f: '🇨🇳' }, { n: 'Fourier', u: 500, f: '🇨🇳' },
      { n: 'Leju', u: 577, f: '🇨🇳' },
      { n: 'Tesla', u: 1000, f: '🇺🇸' }, { n: 'Agility', u: 1000, f: '🇺🇸' },
      { n: 'Figure AI', u: 400, f: '🇺🇸' }, { n: '1X', u: 100, f: '🇺🇸' },
    ],
    2026: [
      { n: 'AGIBOT', u: 20000, f: '🇨🇳' }, { n: 'Unitree', u: 12000, f: '🇨🇳' },
      { n: 'UBTECH', u: 7000, f: '🇨🇳' }, { n: 'Leju', u: 3000, f: '🇨🇳' },
      { n: 'Fourier', u: 2000, f: '🇨🇳' },
      { n: 'Figure AI', u: 3000, f: '🇺🇸' }, { n: 'Tesla', u: 1000, f: '🇺🇸' },
      { n: 'Agility', u: 1500, f: '🇺🇸' }, { n: '1X', u: 500, f: '🇺🇸' },
      { n: 'Boston Dynamics', u: 100, f: '🇺🇸' },
    ],
    2027: [
      { n: 'Unitree', u: 25000, f: '🇨🇳' }, { n: 'AGIBOT', u: 15000, f: '🇨🇳' },
      { n: 'UBTECH', u: 10000, f: '🇨🇳' }, { n: 'Leju', u: 5000, f: '🇨🇳' },
      { n: 'Fourier', u: 5000, f: '🇨🇳' },
      { n: 'Tesla', u: 10000, f: '🇺🇸' }, { n: 'Figure AI', u: 10000, f: '🇺🇸' },
      { n: 'Agility', u: 4000, f: '🇺🇸' }, { n: '1X', u: 1500, f: '🇺🇸' },
      { n: 'Boston Dynamics', u: 700, f: '🇺🇸' }, { n: 'Xpeng', u: 1000, f: '🇨🇳' },
    ],
  },

  chinaMarketSize: [
    { y: 2024, v: 27.6 }, { y: 2025, v: 55 }, { y: 2026, v: 103 },
    { y: 2027, v: 200 }, { y: 2028, v: 387 }, { y: 2029, v: 750 },
  ],

  techMaturity: [
    { d: '폼팩터·이동성', a: '★★★', b: '★★★', c: '★★★', e: '★★★', f: '★★★', g: '★★☆' },
    { d: '적재·리프팅', a: '★★☆', b: '★★★', c: '★★★', e: '★★★', f: '★★★', g: '★★★' },
    { d: '조작 능력', a: '★★★', b: '★★☆', c: '★★☆', e: '★★★', f: '★★★', g: '★★☆' },
    { d: 'AI 학습', a: '★★★', b: '★★☆', c: '★☆☆', e: '★★★', f: '★★★', g: '★★☆' },
    { d: '양산 확장성', a: '★★★', b: '★★★', c: '★★★', e: '★☆☆', f: '★☆☆', g: '★☆☆' },
    { d: '상업적 파급력', a: '★★★', b: '★★★', c: '★★★', e: '★★☆', f: '★☆☆', g: '★★☆' },
  ],

  /* 글로벌 하모닉 감속기 시장 (GGII 2025.06 발표 · 2024년 데이터 · 산업용 로봇용 · 판매량 기준)
     구 harmonicMS(HDS 40.4% 등 업체별 %)는 GGII 공개 집중도(TOP4 64.13%)와 불일치해 교체(26-07-12).
     업체별 %는 GGII 미공개 → 공개 지표(TOP4 집중도·중국 국산화 추이·수급)만 수록. 정본 렌더: components 감속기③ */
  harmonicGGII: {
    top4Ranking: 'HDS > Leaderdrive(绿的谐波) > Nidec-Shimpo > Laifual(来福谐波)',
    top4Share: [ { y: '2023', v: 59.36 }, { y: '2024', v: 64.13 } ],
    cnDomesticShare: [ { y: '2020', v: 48.71 }, { y: '2021', v: 55.15 }, { y: '2024', v: 75.11 } ],
    consumption: { y2024: 121.87, yoy: 21.44, y2028E: 190 },
    capacity: { y2024: 489.7, y2025E: 600 },
  },

  /* [자체추정] 26E 출하 갱신(26-08-23, AgiBot 20,000>Unitree 12,000)과 정합화. 현재 렌더 미사용 데이터 */
  chinaProduction2026: [
    { n: 'AgiBot', ms: 42, c: '#FF6B6B' }, { n: 'Unitree', ms: 25, c: '#6C5CE7' },
    { n: 'UBTech', ms: 15, c: '#F8B739' }, { n: 'Leju', ms: 6, c: '#A29BFE' },
    { n: 'Fourier', ms: 4, c: '#00B894' }, { n: 'Galbot', ms: 3, c: '#E17055' },
    { n: 'MagicLab', ms: 2, c: '#636E72' }, { n: '기타', ms: 3, c: 'var(--line)' },
  ],

  /* ══════════════════════════════════════
     기업별 TAM (company_tam.html 전용)
     ══════════════════════════════════════ */
  companyTamCompanies: {
    harmonic: [
      { n: 'HDS', ms: .65, t: '6324.JP', f: '🇯🇵' }, { n: '중국 업체', ms: .25, f: '🇨🇳' }, { n: '기타', ms: .10, f: '🌐' },
    ],
    rv_gear: [
      { n: 'Nabtesco', ms: .60, t: '6268.JP', f: '🇯🇵' }, { n: '기타', ms: .40, f: '🌐' },
    ],
    servo: [
      { n: 'Yaskawa', ms: .20, t: '6506.JP', f: '🇯🇵' }, { n: 'Regal Rexnord', ms: .15, t: 'RRX', f: '🇺🇸' },
      { n: 'Nidec', ms: .12, t: '6594.JP', f: '🇯🇵' }, { n: '현대모비스', ms: .10, t: '012330', f: '🇰🇷' },
      { n: 'HL만도', ms: .08, t: '204320', f: '🇰🇷' }, { n: '중국', ms: .20, f: '🇨🇳' }, { n: '기타', ms: .15, f: '🌐' },
    ],
    inverter: [
      { n: 'Infineon', ms: .25, t: 'IFNNY', f: '🇩🇪' }, { n: 'Onsemi', ms: .20, t: 'ON', f: '🇺🇸' },
      { n: 'STMicro', ms: .18, t: 'STM', f: '🇪🇺' }, { n: 'ROHM', ms: .12, f: '🇯🇵' },
      { n: 'Wolfspeed', ms: .08, t: 'WOLF', f: '🇺🇸' }, { n: '기타', ms: .17, f: '🌐' },
    ],
    ndfeb: [
      { n: '중국', ms: .85, f: '🇨🇳' }, { n: 'MP Materials', ms: .05, t: 'MP', f: '🇺🇸' },
      { n: 'Lynas', ms: .05, t: 'LYC', f: '🇦🇺' }, { n: '기타', ms: .05, f: '🌐' },
    ],
    battery: [
      { n: 'LGES', ms: .30, t: '373220', f: '🇰🇷' }, { n: 'CATL', ms: .25, f: '🇨🇳' },
      { n: '삼성SDI', ms: .15, t: '006400', f: '🇰🇷' }, { n: 'Panasonic', ms: .10, f: '🇯🇵' },
      { n: '기타', ms: .20, f: '🌐' },
    ],
    copper: [
      { n: 'Freeport', ms: .08, t: 'FCX', f: '🇺🇸' }, { n: 'S.Copper', ms: .05, t: 'SCCO', f: '🇲🇽' },
      { n: '기타', ms: .87, f: '🌐' },
    ],
    sensor: [
      { n: 'Cognex', ms: .15, t: 'CGNX', f: '🇺🇸' }, { n: 'Novanta', ms: .10, t: 'NOVT', f: '🇺🇸' },
      { n: '기타', ms: .75, f: '🌐' },
    ],
  },

  bottleneckCapa: {
    harmonic: { n: '하모닉 감속기', u: '만개', c: 100 },
    ndfeb: { n: 'NdFeB 자석', u: '만톤', c: 20 },
    copper: { n: '구리', u: '만톤', c: 2100 },
    note: '희토류 품귀로 프리미엄 액추에이터(로보티즈 P·Y) 리드타임 약 4개월, 국내 조달 불가 — 우즈벡 현지 조달로 해소 계획 (로보티즈 IR 26.9.2)',
  },

  /* ══════════════════════════════════════
     부품 기술 (components.html)
     ══════════════════════════════════════ */
  /* ══ 부품 국산 대체 실세가 (언론 종합 26.8 · components #price-decline 정본) ══ */
  partsPriceDecline: {
    source: '언론 종합(新浪·钛媒体·杭州网 26.8) · GGII',
    note: '완제품가 인하 경쟁 병행(Unitree R1 3.99만→2.99만元 등) · 중국 공급망 국산화율 90% 보도 · 한국 대응: 로보티즈 Q시리즈 80사이즈 70만원대 타깃 — 중국 동급 80만원대 하회 겨냥 (IR 26.9.2) · 중국 액추에이터는 완구형 개당 100~150달러·산업용 고가형 약 150만원, 고가형 내구 1.5만 시간 수준 — 업계 추정(26.11)',
    rows: [
      { part: '하모닉 감속기', before: '3,000~5,000元(수입)', after: '1,500~2,000元(국산)', drop: '50~60%↓', note: '중국 시장 국산화율 75.11%(GGII, 24년)' },
      { part: '行星滚柱丝杠(롤러스크류)', before: '1만~1.5만元(수입)', after: '2,000~5,000元', drop: '60~80%↓', note: '绿的谐波·环动 등 양산 진입' },
      { part: '서보모터', before: '수천元', after: '~500元', drop: '~80%↓', note: '' },
      { part: '6축 힘·토크센서', before: '2만~3만元', after: '5,000~8,000元', drop: '1년 내 60%↓', note: '중국 브랜드 글로벌 점유 57.8%(24년)' },
      { part: '3D비전·깊이카메라', before: '—', after: '1,000元급', drop: '~70%↓', note: '' },
      { part: '灵巧手(덱스터러스 핸드)', before: '100만元+(24년 이전)', after: '~6,000元~', drop: '~99%↓', note: 'GGII 평균가 5만→1만元 이하 · 6DoF 6,000~8,000元' },
    ],
  },

  /* ══ 감속기 3파전 — 방식별 특성·국내 진영 (components #gear-routes 정본, 26.9.6) ══ */
  gearRoutes: {
    source: '로보티즈 IR(26.9.2) · 한국피아이엠 컨콜(26.8.27) · GGII · 언론 종합',
    rows: [
      { route: '하모닉', trait: '정밀도 최상·백래시 최소 — 토크 밀도·내충격 열위', price: '국산 실세가 1,500~2,000元 (수입 대비 50~60% 하락)', kr: '에스비비테크 (해외: HDS·Leaderdrive)', counter: '한국피아이엠: 미검토 — 소형화 한계(HDS 양산 최소 지름 16mm 수준)·로봇 손 요구 토크(0.5N·m급) 부족 (컨콜 26.8.27)' },
      { route: '유성 (QDD)', trait: '고토크·내충격·구조 단순 — 정밀도 중간', price: '로보티즈 Q시리즈 80사이즈 70만원대 타깃 vs 중국 동급 80만원대 (IR 26.9.2)', kr: '로보티즈(Q, 미국 판매 페이지 27년 1분기 예상 · 국내 판매일 미확인)·에스피지(SDD)·한국피아이엠(개발)·레인보우로보틱스(휴머노이드용 고출력 QDD 액추에이터 모터·감속기 시제품 기본 성능 검증 완료, 유성감속기 모듈 6종·모터 6종·제어기 4종, 분기보고서 2026.09)', counter: '' },
      { route: '사이클로이드', trait: '고토크 밀도·내충격 — 제조 난도 높음', price: '로보티즈 Y시리즈 ASP 200~400만원대, 매니퓰레이션용 (IR 26.9.2)', kr: '로보티즈(Y·DYD)·한국피아이엠(개발)', counter: '' },
    ],
    note: '로보티즈: 이족 상용화 시 로코모션=유성 QDD·매니퓰레이션=사이클로이드 병행 필요(IR 26.9.2) · 한국피아이엠은 모터·엔코더 미보유로 감속기 ASSY·기어 부품(11~13개) 단위 대응(컨콜 26.8.27) · 삼현: 고객 개발 의뢰 기준 유성:하모닉 비중이 반반에서 8:2~9:1로 이동, 유성의 토크 부족을 모터가 메워야 함(과제는 발열·전성비·내구) (회사 IR 26.11) · BOM 앵커(하모닉 20개/대·$350)와 상충하는 갱신 신호로만 기록, 수치 불변 · 해외 사례: Agility Digit 자체 개발 사이클로이드 액추에이터(S-1/A 26.11.16)',
  },

  /* ══ 덱스터러스 핸드 원가·수명 — 구동 방식 비교 (components #hand-cost 정본, 26.9.6) ══ */
  handCost: {
    source: '로보티즈 IR(26.9.2) — 경쟁 방식(텐던) 수치는 로보티즈 주장 · GGII',
    rows: [
      { way: '다이렉트 드라이브', dof: '20 (손가락당 액추에이터 4개 x 5지)', weight: '800g', price: '개당 800만원대', life: '손가락 단위 교체 가능', adopt: '로보티즈 — 연말 생산분 매진 (IR 26.9.2)' },
      { way: '텐던·링크 (와이어)', dof: '6 (손목 서보 6개+와이어)', weight: '—', price: '개당 880만원·양손 1,700만원 (로보티즈 주장)', life: '수명 약 5주 — 통째 교체 (로보티즈 주장)', adopt: 'Tesla Optimus 등 다수 — 하중 시 텐션 저하' },
    ],
    note: 'Figure AI CEO의 \'텐던 채택이 가장 후회, 다이렉트 모터로 갔어야\' 발언은 로보티즈 IR 전언(26.9.2, 인터뷰 원문 미확인) · GGII 집계 중국 핸드 평균가 5만→1만元 이하 급락과 대비 — 저가 급락(중국) vs 프리미엄 고내구(한국) 이원화 · 텐던 케이블은 5만~10만 회 사용 뒤 늘어나 영점이 틀어지고 쥐는 힘 보정값이 어긋나 반복 재보정 필요(교체 수명과는 다른 지표) · 손 최종 조립은 Tesla, 핵심 부품 조립은 Tier 1 두 곳에 맡길 가능성 — 공급망 조사 글 기준, 회사 미확인(26.12.23)',
  },

  actuatorParts: [
    { name: '하우징', cost: 150, pct: '15%', color: '#636E72', supplier: '구조부품' },
    { name: '유성감속기', cost: 300, pct: '30%', color: '#FF6B6B', supplier: '메이후(Maihu)' },
    { name: 'BLDC 모터', cost: 200, pct: '20%', color: '#F8B739', supplier: '범용' },
    { name: '인코더', cost: 200, pct: '20%', color: '#6C5CE7', supplier: '범용' },
    { name: '드라이버보드', cost: 150, pct: '15%', color: '#00B894', supplier: 'Rockchip' },
  ],

  /* ══ 훈련장 수요 구조 — 데이터를 '사는' 두 경로 (physical_ai #sec-training 정본) ══ */
  trainingDemand: {
    source: '蓝鲸财经·腾讯新闻(数据猿)·IDC·钛媒体·甲子光年 · 현대차그룹 RMAC 보도(언론 종합 26.8.23) · 로보티즈 IR(26.9.2) · Stanford',
    china: {
      centers: '전국 데이터채집·훈련센터 90개+(계획 포함) · 최소 64개 가동(26.4말) · 13곳은 로봇 100대+ 배치',
      loop: '지방정부·국유자본이 센터 건립 → 로봇 구매 → 텔레옵 데이터 수집 → 데이터를 제조사에 판매하는 「데이터 환매」 순환',
      stats: [
        { k: '25년 출하 중 전시·연구·데이터채집 용도', v: '78.4% (IDC)' },
        { k: 'UBTech 25년 계약 중 데이터센터 비중', v: '59% (~14억元 중)' },
        { k: 'Leju Kuavo 매출 중 데이터채집 씬', v: '45% (招股书)' },
        { k: '국유 조달', v: '国家电网 구체지능 장비 8,500대(휴머노이드 500대 포함)' },
        { k: '실기 데이터 시세', v: '시간당 500~1,000元 · 희소 고동역학 초당 10元' },
        { k: '한국 실측 단가', v: '기본 시간당 $20~30 · 커스텀·독점 시 자릿수 추가 (로보티즈 IR 26.9.2)' },
      ],
    },
    hmg: {
      title: 'HMG RMAC — 캡티브 훈련장 (26.8 소규모 가동 보도·9.21 BD 1단계 가동 발표)',
      facts: [
        '조지아 HMGMA 내 가동 — Atlas가 실제 생산라인과 동일한 환경에서 부품 분류·조립 훈련',
        '27년 HMGMA 내 약 10배 규모 새 건물로 이전 계획(BD 26.9.21) · 별도 미국 공장 연 3만 대 목표(28년)',
        '한국·중국에도 RMAC 조성 방침(8.6 발표) — 데이터 수집·가공·Atlas AI 모델 고도화 3거점',
        'BD 플라이휠 연결: Spot 500+ 고객·40+국·누적 점검 30M회·무개입 3,000시간',
      ],
    },
    verdict: '중국은 국비(정부 구매)로, HMG·Tesla는 캡티브 라인으로 같은 것을 산다 — 희소한 물리 데이터. 현 단계 수요의 1차 실체는 소비자가 아니라 데이터 인프라. 규모 감각: 로봇 1대 카메라 데이터 연 24PB — 프론티어 LLM 학습 코퍼스 전체(120TB)의 약 200배 (Stanford, 26.8 기준).',
  },

  oemSpecs: {
    optimus: {
      name: 'Tesla Optimus', dof: 22, joints: [
        { x: 150, y: 50, name: '목', type: '유성', torque: '5Nm' },
        { x: 110, y: 90, name: '어깨R', type: '하모닉', torque: '40Nm' }, { x: 190, y: 90, name: '어깨L', type: '하모닉', torque: '40Nm' },
        { x: 90, y: 140, name: '팔꿈치R', type: '롤러스크류', torque: '20Nm' }, { x: 210, y: 140, name: '팔꿈치L', type: '롤러스크류', torque: '20Nm' },
        { x: 80, y: 185, name: '손목R', type: '하모닉', torque: '5Nm' }, { x: 220, y: 185, name: '손목L', type: '하모닉', torque: '5Nm' },
        { x: 130, y: 200, name: '허리', type: '하모닉', torque: '80Nm' },
        { x: 120, y: 250, name: '엉덩이R', type: '하모닉', torque: '100Nm' }, { x: 180, y: 250, name: '엉덩이L', type: '하모닉', torque: '100Nm' },
        { x: 115, y: 310, name: '무릎R', type: '롤러스크류', torque: '60Nm' }, { x: 185, y: 310, name: '무릎L', type: '롤러스크류', torque: '60Nm' },
        { x: 110, y: 370, name: '발목R', type: '롤러스크류', torque: '40Nm' }, { x: 190, y: 370, name: '발목L', type: '롤러스크류', torque: '40Nm' },
      ],
    },
    atlas: {
      name: 'BD Atlas', dof: 56, joints: [
        { x: 150, y: 50, name: '목(3DoF)', type: '유성', torque: '15Nm' },
        { x: 100, y: 90, name: '어깨R(3DoF)', type: '유성', torque: '80Nm' }, { x: 200, y: 90, name: '어깨L', type: '유성', torque: '80Nm' },
        { x: 80, y: 130, name: '팔R(2DoF)', type: '유성', torque: '40Nm' }, { x: 220, y: 130, name: '팔L', type: '유성', torque: '40Nm' },
        { x: 70, y: 170, name: '손목R(3DoF)', type: '하모닉', torque: '10Nm' }, { x: 230, y: 170, name: '손목L', type: '하모닉', torque: '10Nm' },
        { x: 60, y: 195, name: '손R(12DoF)', type: '하모닉', torque: '2Nm' }, { x: 240, y: 195, name: '손L', type: '하모닉', torque: '2Nm' },
        { x: 150, y: 200, name: '허리(3DoF)', type: '유성', torque: '120Nm' },
        { x: 120, y: 250, name: '엉덩이R(3DoF)', type: '유성', torque: '150Nm' }, { x: 180, y: 250, name: '엉덩이L', type: '유성', torque: '150Nm' },
        { x: 115, y: 310, name: '무릎R', type: '유성', torque: '100Nm' }, { x: 185, y: 310, name: '무릎L', type: '유성', torque: '100Nm' },
        { x: 110, y: 370, name: '발목R(2DoF)', type: '유성', torque: '60Nm' }, { x: 190, y: 370, name: '발목L', type: '유성', torque: '60Nm' },
      ],
    },
    g1: {
      name: 'Unitree G1', dof: 23, joints: [
        { x: 150, y: 55, name: '목', type: '유성', torque: '3Nm' },
        { x: 110, y: 90, name: '어깨R', type: '유성', torque: '25Nm' }, { x: 190, y: 90, name: '어깨L', type: '유성', torque: '25Nm' },
        { x: 90, y: 140, name: '팔꿈치R', type: '유성', torque: '25Nm' }, { x: 210, y: 140, name: '팔꿈치L', type: '유성', torque: '25Nm' },
        { x: 80, y: 180, name: '손목R', type: '유성', torque: '25Nm' }, { x: 220, y: 180, name: '손목L', type: '유성', torque: '25Nm' },
        { x: 130, y: 200, name: '허리', type: '유성', torque: '88Nm' },
        { x: 120, y: 250, name: '엉덩이R', type: '유성', torque: '88~139Nm' }, { x: 180, y: 250, name: '엉덩이L', type: '유성', torque: '88~139Nm' },
        { x: 115, y: 310, name: '무릎R', type: '유성', torque: '139Nm' }, { x: 185, y: 310, name: '무릎L', type: '유성', torque: '139Nm' },
        { x: 110, y: 370, name: '발목R', type: '유성', torque: '35Nm' }, { x: 190, y: 370, name: '발목L', type: '유성', torque: '35Nm' },
      ],
    },
  },

  radarOEM: {
    optimus: { name: 'Optimus Gen2', color: '#FF6B6B', h: 173, w: 56, dof: 22, payload: 9, battery: 2.3, asp: 25, gear: '하모닉(회전형)·롤러스크류(직선형)', customer: '자사 공장', pos: '범용 양산형', note: 'Gen3 26.6말 설계승인·9월 주1,000대 지침 · Fremont 고볼륨 라인 생산 개시 — 산출분이 \'첫 양산 품질 로봇\', 현 제조 공정이 상용 제품에 적합함을 입증했다고 기재. 생산능력 표는 California = Early Ramp, Texas = Construction, 능력 수치 빈칸(Tesla 3Q26 Update 26.10.21)·주2만대 도달 1년+·외부 인도 27년 말·AI5 탑재 27.4경(3Q26 컨콜) · AI5 는 Optimus 로, 차량은 AI4 유지(Tesla CEO X 답글 26.11.22) · Gen4=Austin 연1,000만대 aspirational·PCB 내재화(2Q26 컨콜)·Austin 공장 건설 중(3Q26 덱) · 규모 있는 생산 27년 4분기 무렵, V3 실물·가격·주문 일정 미공개(26.12.3 주주총회, 언론 보도 기준)' },
    figure: { name: 'Figure 03', color: '#6C5CE7', h: 168, w: 61, dof: 30, payload: 10, battery: 2, asp: 25, gear: '하모닉', customer: 'BMW', pos: '미국 공장용', note: 'Helix 자체 내재화 (OpenAI 결별) · BotQ 시간당 1대(26.4)·1,000번째 F.03 생산(26.7.23, Figure CEO X 게시물) · F.02 퇴역 발표(26.9.30, 회사 글) · Helix 2.5 공개(26.9.17)' },
    atlas: { name: 'BD Atlas', color: '#F8B739', h: 190, w: 90, dof: 56, payload: 50, battery: 5, asp: 138, gear: '유성 QDD', customer: '현대차그룹', pos: '하이엔드 산업용', note: 'RMAC 26.8 소규모 가동·26.9.21 공식 개소 발표, 27년 HMGMA 내 새 건물로 이전, 현재의 약 10배(BD 보도자료 26.9.21), 30K CAPA (28E) · 26.10 신형 핸드 4지·13DoF·직결 (BD 발표) · 2026년 배치분 전량 확정(RMAC·Google DeepMind), 추가 고객은 2027년 초부터(BD 발표 26.1.5)' },
    digit: { name: 'Agility Digit', color: '#00B894', h: 175, w: 65, dof: 28, payload: 16, battery: 3, asp: 45, gear: '사이클로이드(자체)', customer: '셰플러·GXO·토요타·Mercado Libre', pos: '물류 특화', note: '자체 설계 구름 접촉식 사이클로이드·모터만 외부 조달 · 부품의 약 66% 를 미국 공급사에서 조달(26.6.30) · 배치 확정 시설 11곳·누적 6.5만h+ · Digit 5 확정 주문 $3억+(1,000대·3년 RaaS 1건, 마일스톤·사양 충족 조건, 상대는 고객이자 특수관계자, 26.11.13 현재 이 계약 배치 로봇 없음) · 조기 공급 27년 상반기·일반 공급 목표 27년 말 · SPAC 합병(Churchill Capital Corp XI) 26.11.4 종결·11.5 나스닥 거래 개시(AGLT) (회사 설명 26.11.24·S-1/A 26.11.16) · Digit 5(26.9.15 공개): 키 1.81m·129kg·가반하중 50lb(v4 35lb)·가동 90분·충전 9분·도달 2.2m, 급속충전 배터리는 라이선스 기술(휴머노이드 분야 독점)(S-1/A 26.11.16) · 회사 예시 구매가 약 $200,000(424B3 26.10.13) — 레이더·시뮬레이터 ASP 값은 기존 유지' },
    g1: { name: 'Unitree G1', color: '#E17055', h: 132, w: 35, dof: 23, payload: 2, battery: 1.5, asp: 13.5, gear: '유성', customer: '범용', pos: '중국 저가형', note: '26.8.19 상하이 과창판 상장, BOM 790만원' },
    neo: { name: '1X Neo', color: '#0984E3', h: 168, w: 30, dof: 75, payload: 25, battery: 2, asp: 20, gear: '힘줄 구동(몸체 감속비 미공개)', customer: '일반 소비자', pos: '서비스·가정용', note: '26H2 소비자 배송 계획 · 회사 소식 페이지 기준 유료 고객 인도 발표 없음(26.12.14 조회)' },
    /* 신규 기체(26-08-23, WRC/WAIC 공개분) — partial: 미공개 수치가 있어 스펙 표에만 표시, 레이더·ASP 시뮬레이터 제외. 관절별 감속기·토크 미공개로 oemSpecs(해부 다이어그램)는 미추가 */
    xiaomi: { name: 'Xiaomi 차세대', color: '#FF9F43', partial: true, h: 170, w: 66, dof: 66, gear: '미공개', customer: '자사 EV공장(실증)', pos: '자사 제조 실증', note: 'WRC 2026 첫 공개 — 1.70m·66kg·전신 66DoF(약 절반이 손). EV공장 4개월 실습 나사체결 98%, 26년말 소규모 상용화(회사 발표)' },
    a3ultra: { name: 'AgiBot A3 Ultra', color: '#EE5253', partial: true, h: 174, w: 60, dof: 51, payload: 5, gear: '미공개', customer: '룽치(3C 라인) 등', pos: '중국 양산 선두권', note: 'WAIC 2026 공개 — 액티브 51DoF+OmniHand 20DoF·팔당 5kg·연속 8시간·700TOPS. 시리즈 누적 생산 1.5만대(26.6, 회사 발표)' },
    tiangongOmni: { name: '天工 Omni', color: '#54A0FF', partial: true, h: 135, w: 39, gear: '미공개', customer: '개방 플랫폼(2차 개발)', pos: '표준·생태 플랫폼', note: 'WRC 2026 첫 공개 — 1.35m·39kg. 관절제어·센서·데이터수집 API 전면 개방(북경인형혁신중심), DoF 미공개' },
    iron: { name: 'XPeng IRON 신형', color: '#1DD1A1', partial: true, dof: 76, gear: '미공개', customer: '자사 매장(27.1Q~)', pos: '차·로봇 칩 공용 수직통합', note: '26.9.8 발표 기체 76DoF(손 한쪽 21), 25.11 공개 기체는 82DoF(손 한쪽 22)·튜링칩 3개 2,250TOPS. 26.7.24 시험생산, 26.9 광저우 신규 라인 첫 출고, 26년말 양산(월 1,000대+ 목표)·외부 판매 27년 — 신장·중량 미공개' },
  },

  /* ══════════════════════════════════════
     BD Atlas 기술 스펙 (JPM Conference 2026, BD IR)
     ══════════════════════════════════════ */
  atlasSpecs: {
    source: 'JPM Conference 2026 / Boston Dynamics IR',
    weight: { value: 90, unit: 'kg', label: '자체 중량' },
    height: { value: 1.9, unit: 'm', label: '키' },
    payload: { value: 50, unit: 'kg', label: '적재 하중' },
    reach: { value: 2.3, unit: 'm', label: '도달 거리' },
    ip: { value: 'IP67', label: '방진방수' },
    tempRange: { min: -20, max: 40, unit: '°C', label: '작동 온도' },
    battery: { type: 'Self-swappable', label: '배터리' },
    sustainedLift: { value: 30, unit: 'kg', label: '지속 하중 (순간 50kg, BD 제품 글·게시일 미표기)' },
    runtime: { value: 4, unit: '시간', label: '배터리 지속 · 자율 교체 (BD 제품 글·게시일 미표기)' },
    sensing: { value: '촉각 + 360° 카메라', label: '센싱' },
    joints: { value: 'Continuous Range of Motion', label: '관절 가동범위' },
    dof: 56,
    actuatorTypes: { before: 8, after: 2, label: '액추에이터 종류 통합' },
  },

  /* ══════════════════════════════════════
     HMG 로보틱스 생태계 (JPM Conference 2026, HMG IR)
     ══════════════════════════════════════ */
  hmgRobotics: {
    source: 'JPM Conference 2026 / HMG IR',
    captiveDemand: 25000,
    rmcaLaunch: '조지아 HMGMA 내 RMAC — 26.8 소규모 가동 보도 · 9.21 BD 1단계 가동 발표 · 27년 확장 이전 계획',
    factoryCapacity: 30000,
    actuatorPlantCapacity: 350000,
    actuatorPlantLaunch: 2028,
    roboticsInAmericaLaunch: 2028,
    dualHub: {
      us: { role: 'Innovation & Validation Hub', items: ['BD technology', 'Field validation', 'Direct access to North American market'] },
      kr: { role: 'Flexible & Adaptive Hub', items: ['Application-specific design', 'Cost optimization', 'Rapid commercialization'] },
    },
    rolesSplit: {
      mobis: 'BD 모든 액추에이터 부품 100% 공급',
      autoever: '시스템 통합 (SI) / Robot OS',
      glovis: '생산·판매 물류 / SCM 백본',
    },
    partnerships: {
      google: 'Google DeepMind AI Partnership — Reasoning AI Layer (DeepMind) + Physical AI Layer (BD)',
      spot: '3,000 hours between human interventions, 30M+ inspections, 500+ customers, 40+ countries',
    },
    strategy: 'B2B Industrial First → Service → Consumer',
  },

  /* ══════════════════════════════════════
     기술 설명 탭 데이터
     ══════════════════════════════════════ */
  technology: {
    aiStack: {
      source: 'NVIDIA, Google DeepMind, Physical Intelligence',
      layers: [
        { name: 'VLA (Vision-Language-Action)', desc: '시각·언어 입력을 모터 커맨드로 직접 변환. End-to-end 학습.', examples: 'Google RT-2, Physical Intelligence π₀', color: '#6C5CE7' },
        { name: 'Diffusion Policy', desc: '이미지 관측으로부터 연속 행동 시퀀스를 생성. 비정형 조작에 강점.', examples: 'Toyota Research TRI, Columbia University', color: '#FF6B6B' },
        { name: 'LBM (Large Behavior Model)', desc: '다중 로봇·다중 환경 데이터를 대규모 학습. Foundation Model for Robotics.', examples: 'Physical Intelligence π₀, Google Barkour', color: '#F8B739' },
        { name: 'World Model', desc: '물리 세계 시뮬레이션 기반 예측·계획. Sim-to-Real 전이 핵심.', examples: 'NVIDIA Cosmos, OpenAI Sora, Google Genie · 행동 생성 연계 사례 GR00T 2(WAM, 26.11)', color: '#00B894' },
        { name: 'RL + Sim-to-Real', desc: '시뮬레이션 환경에서 강화학습 후 실세계 배포. BD Atlas의 핵심 기술.', examples: 'BD Atlas, Unitree G1 parkour', color: '#E17055' },
      ],
    },
    locomotionVsManipulation: {
      source: 'BD IR, Tesla IR, IFR',
      comparison: [
        { dim: 'DoF 요구', locomotion: '6~12 (하체)', manipulation: '20~40+ (상체·손)', winner: 'manipulation' },
        { dim: '제어 난이도', locomotion: '동적 밸런스', manipulation: '힘·위치 동시 제어', winner: 'manipulation' },
        { dim: '센서 요구', locomotion: 'IMU·발바닥 압력', manipulation: '촉각·시각·힘토크', winner: 'manipulation' },
        { dim: '현재 성숙도', locomotion: '★★★ (해결 단계)', manipulation: '★★☆ (진행 중)', winner: 'locomotion' },
        { dim: 'ROI 기여', locomotion: '이동·접근', manipulation: '직접 작업 수행', winner: 'manipulation' },
        { dim: '데이터 수집', locomotion: '시뮬레이션 효과적', manipulation: '실세계 데이터 필수', winner: 'locomotion' },
      ],
    },
    dataFlywheel: {
      source: 'BD IR (JPM Conference 2026), Google DeepMind',
      stages: [
        { step: 1, name: '현장 배포', desc: '500+ 고객사, 40+ 국가에 Spot 배포', metric: '30M+ inspections' },
        { step: 2, name: '데이터 수집', desc: '실세계 환경에서 Physical Data 자동 수집', metric: '수백 개 고객 사이트' },
        { step: 3, name: 'AI 학습', desc: 'Physical AI + Google DeepMind Reasoning AI 듀얼 브레인', metric: 'Sim-to-Real 전이' },
        { step: 4, name: '성능 향상', desc: '3,000시간 무인 운영 달성', metric: 'ROI 2년 내 회수' },
        { step: 5, name: '확장 배포', desc: 'RMAC → HMG 2.5만대 → 외부 고객 확장', metric: '30K units/yr CAPA' },
      ],
    },
    costRoadmap: {
      source: 'McKinsey, Tesla IR',
      milestones: [
        { year: 2025, asp: 150000, volume: 13400, note: '초기 양산 단계 (로드맵 가정 · 각사 발표 합계 15,324대와 집계 기준 상이)' },
        { year: 2026, asp: 120000, volume: 50000, note: '중국 가격 경쟁 시작' },
        { year: 2028, asp: 80000, volume: 200000, note: '미국 로봇 공장 연 3만 대 설계 능력·Atlas HMGMA 투입 목표' },
        { year: 2030, asp: 50000, volume: 690000, note: 'ROI 검증 완료 구간' },
        { year: 2035, asp: 25000, volume: 6790000, note: 'Tesla $20-30K 목표' },
        { year: 2040, asp: 15000, volume: 53300000, note: '가전 수준 가격대' },
      ],
    },

    /* ── 7. 로봇 행동 데이터 수집 파이프라인 ── */
    robotDataPipeline: {
      source: 'DexCap (Stanford, 2024), AirExo (THU, 2024), AirExo-2 (THU, 2025)',
      methods: [
        { name: 'Teleoperation', desc: '사람이 VR/조이스틱/리더암으로 로봇을 원격조작하며 데이터 수집', pros: '로봇 관절·센서 데이터 직접 취득, 고품질', cons: '비싸고 느림, 실제 로봇 필요', color: '#FF6B6B' },
        { name: 'DexCap', desc: 'SLAM + 전자기장 장갑으로 사람 손 모션캡처 → 로봇 손 retargeting', pros: '사람 손 정교한 조작 데이터 수집, Portable', cons: '손끝 위주, 전신 대응 한계', color: '#6C5CE7' },
        { name: 'AirExo', desc: '저비용 양팔 외골격으로 Whole-arm manipulation 데이터 수집', pros: 'In-the-wild + Teleoperation 병용, 다중 로봇 호환', cons: '외골격-로봇 도메인 갭 존재', color: '#F8B739' },
        { name: 'AirExo-2', desc: '$600 외골격으로 수집 → Visual Adaptor로 Pseudo-robot Demonstration 변환', pros: '시각·깊이·행동 모두 로봇 도메인 변환, Zero-shot 배포', cons: '생성 이미지 품질에 의존', color: '#00B894' },
        { name: 'UMI / Dex UMI', desc: '로봇 액추에이터를 사람 손에 직접 장착(외골격)하여 데이터 수집. Teleop 없이 정책 학습 가능', pros: '수집 속도 최고, 성공률 높음, 로봇 본체 불필요', cons: '하드웨어별 커스텀 외골격 필요', color: '#E17055' },
        { name: 'Ego Scale', desc: '21,000시간 인간 1인칭(Egocentric) 비디오로 사전학습. 로봇 데이터 0%, Teleop 0.1% 미만으로 덱스터리티 달성', pros: '10M시간+ 확장 가능, FSD 수준 데이터 플라이휠', cons: '로봇 하드웨어 정렬도 낮음, 파인튜닝 필수', color: '#F8B739' },
      ],
      pipeline: [
        { step: 1, name: 'In-the-Wild 수집', desc: '사람이 외골격/장갑 착용 후 실제 환경에서 작업', icon: '🧤' },
        { step: 2, name: 'Retargeting', desc: '사람 움직임을 로봇 Embodiment에 맞게 좌표 변환 (IK)', icon: '🔄' },
        { step: 3, name: 'Visual Adaptation', desc: 'Image/Depth Adaptor로 로봇 시점 이미지 생성', icon: '🖼️' },
        { step: 4, name: 'Pseudo-Robot Demo', desc: '변환된 RGB + Depth + Action으로 학습 데이터 구성', icon: '🤖' },
        { step: 5, name: 'Policy Learning', desc: 'Diffusion Policy / Action Chunking으로 정책 학습', icon: '🧠' },
      ],
      keyConcepts: [
        { term: 'Retargeting', def: '사람 움직임을 로봇 관절 구조에 맞게 재매핑 (역기구학 IK 사용)' },
        { term: 'Pseudo-Robot Demo', def: '실제 로봇 수집 아니지만 로봇 학습에 사용 가능하도록 변환한 데이터' },
        { term: 'Domain Gap', def: '사람 도메인과 로봇 도메인 사이의 시각적·기구학적 차이' },
        { term: 'Action Chunking', def: '단일 스텝이 아닌 미래 여러 스텝 행동을 묶어 출력' },
      ],
    },

    /* ── 8. 디지털 트윈 학습 환경 ── */
    digitalTwin: {
      source: 'GRS (2024), Gen2Sim (2024), RoboTwin (2024), SplatSim (2024), SyncTwin, TwinRL, Policy Eval',
      approaches: [
        { name: 'Real→Sim', desc: '실제 환경 스캔 → 시뮬레이터 이전', examples: 'GRS, SplatSim', color: '#6C5CE7' },
        { name: 'Generative Sim', desc: '생성형 AI로 3D 에셋·태스크·리워드 자동 생성', examples: 'Gen2Sim, RoboTwin', color: '#FF6B6B' },
        { name: 'Real-Sim 협업', desc: '디지털 트윈을 RL 탐색·정책 평가에 실시간 활용', examples: 'SyncTwin, TwinRL', color: '#00B894' },
        { name: 'Dream Dojo (Neural Sim)', desc: '비디오 월드 모델을 신경망 시뮬레이터로 전환. 물리 엔진·그래픽스 엔진 불필요. 액션 입력 → RGB + 센서 상태 실시간 출력', examples: 'NVIDIA Dream Dojo', color: '#E17055' },
      ],
      papers: [
        { name: 'GRS', full: 'Generating Robotic Simulation Tasks from Real-World Images', method: 'RGBD 1장 → SAM2 세그먼트 → VLM 장면 설명 → 에셋 매칭 → 태스크 코드 자동생성', highlight: 'LLM Router가 시뮬레이션·테스트 코드 반복 수정' },
        { name: 'Gen2Sim', full: 'Scaling Up Robot Learning in Simulation with Generative Models', method: '2D 이미지 → Diffusion 3D 리프팅 → 물리 파라미터 LLM 추정 → URDF 생성 → PPO 학습', highlight: 'Score Distillation Sampling으로 3D 에셋 품질 향상' },
        { name: 'RoboTwin', full: 'Dual-Arm Robot Benchmark with Generative Digital Twins', method: 'RGB 1장 → 3D Foundation Model → Spatial Annotation → LLM 코드 생성', highlight: 'Function/Approach/Lateral Axis 공간 주석으로 로봇 파지 안내' },
        { name: 'SplatSim', full: '3D Gaussian Splatting 기반 초현실적 시뮬레이션', method: '다중 시점 촬영 → 3DGS 재구성 → 물리 시뮬레이터 실시간 연동', highlight: 'Sim-to-Real gap 최소화, 사실적 렌더링 + 빠른 속도' },
        { name: 'SyncTwin', full: '실시간 양방향 디지털 트윈 동기화', method: '실제 로봇 ↔ 시뮬레이션 실시간 연동, 상태 미러링', highlight: '실시간 모니터링 + 장애 예측' },
        { name: 'TwinRL', full: '디지털 트윈 환경에서 RL 탐색 후 Real 배포', method: '디지털 트윈에서 PPO/SAC 학습 → Domain Randomization → 실제 배포', highlight: '안전한 RL 탐색 + Sim-to-Real Transfer' },
      ],
      keyTech: [
        { term: '3D Gaussian Splatting', def: '점 기반 3D 표현으로 빠른 렌더링과 사실적 재구성 동시 달성' },
        { term: 'NeRF', def: 'Neural Radiance Field — 신경망으로 3D 공간의 색·밀도 표현' },
        { term: 'URDF', def: 'Unified Robot Description Format — 로봇/물체 구조 정의 파일' },
        { term: 'Domain Randomization', def: '시뮬레이션 물리·시각 파라미터를 무작위 변경해 일반화 향상' },
      ],
    },

    /* ── 9. WFM (World Foundation Model) 심화 ── */
    wfmDeep: {
      source: 'NVIDIA Cosmos (2025), VPP (2024), DreamVLA (2025), V-JEPA 2 (Meta, 2025), Generators=Policies (Columbia/TRI, 2024)',
      comparison: [
        { model: 'Cosmos Policy', org: 'NVIDIA+Stanford', method: 'Cosmos Predict 2.5B 비디오 모델을 Post-training → Action+Future State+Value를 Latent Frame으로 동시 생성', result: 'LIBERO 98.5%, RoboCasa 67.1%', approach: 'WFM = Policy' },
        { model: 'VPP', org: 'THU+NVIDIA', method: 'SVD 1.5B 비디오 모델 내부 Predictive Visual Representation 추출 → VideoFormer → DiT Policy', result: 'Calvin ABCD +18.6%, Real Dexterous +31.6%', approach: 'WFM 내부 표현 활용' },
        { model: 'DreamVLA', org: '복합', method: 'VLA 내부에 World Knowledge Forecasting(Dynamic Region, Depth, Semantic) 삽입', result: 'Real Robot 76.7%, Calvin 4.44 avg length', approach: 'VLA + WFM 융합' },
        { model: 'V-JEPA 2', org: 'Meta', method: '100만시간 비디오 Action-free 사전학습 → 62시간 로봇 비디오로 Action-conditioned 모델', result: 'Pick-and-Place MPC Planning', approach: '표현 공간 예측' },
        { model: 'Generators=Policies', org: 'Columbia/TRI', method: '비디오 생성 모델로 성공 행동 비디오 상상 → Inverse Dynamics로 Action 디코딩', result: 'Unseen Object/Background 일반화', approach: '비디오 생성 = 정책' },
      ],
      keyInsight: '기존 VLA: 현재 관측 → 직접 Action 출력 / WFM 기반: 현재 관측 → 미래 예측 → 최적 행동 선택',
      challenges: [
        { issue: '추론 속도', desc: '대형 비디오 모델 실시간 실행 어려움 → VPP처럼 내부 표현만 활용하는 절충안' },
        { issue: '정밀도', desc: '그럴듯한 영상 ≠ mm 단위 정밀 제어. 공간·시간 정밀도 확보 과제' },
        { issue: 'Action Mapping', desc: '예측된 미래 → 실제 Motor Command 변환 필요 (Inverse Dynamics)' },
      ],
    },

    /* ── 10. VLA 아키텍처 진화 ── */
    vlaEvolution: {
      source: 'Physical Intelligence (π0.6), RD-VLA (2026), MeM (2025)',
      models: [
        { name: 'π0.6 (RECAP)', org: 'Physical Intelligence', keyIdea: 'Advantage-conditioned RL로 VLA 후속 학습. 성공 Trajectory에 높은 Advantage 부여 → 자기 개선 루프', architecture: 'π0 VLM backbone + Flow Matching Action Head + RECAP RL fine-tuning', breakthrough: '로봇 자체 경험으로 자기 개선, 학습 효율성 극대화', color: '#6C5CE7' },
        { name: 'RD-VLA', org: '복합 연구팀', keyIdea: '텍스트 CoT 대신 Latent Space에서 반복 정제 (Recurrent Depth). 잠재 공간 반복 추론으로 80x 속도 향상', architecture: 'VLM + Latent Iterative Refinement + Continuous Action Output', breakthrough: '0.5B 모델로 7B 모델 성능 초과, 난이도 적응형 연산', color: '#FF6B6B' },
        { name: 'MeM', org: '복합 연구팀', keyIdea: 'Multi-Scale Embodied Memory — 단기(Video) + 장기(Language) 이중 메모리로 긴 작업 수행', architecture: 'Short-term Video Memory + Long-term Language Memory + Dual Retrieval', breakthrough: 'Long-horizon 태스크 성공률 대폭 향상', color: '#00B894' },
      ],
      evolutionPath: [
        { gen: '1세대', name: 'RT-2 / Octo', desc: 'VLM + 이산 액션 토큰', year: '2023' },
        { gen: '2세대', name: 'π0 / OpenVLA', desc: 'VLM + Diffusion/Flow Action Head', year: '2024' },
        { gen: '3세대', name: 'π0.5 / GR00T N1', desc: 'Dual System (System1 빠른 행동 + System2 느린 추론)', year: '2025' },
        { gen: '4세대', name: 'π0.6 / RD-VLA / MeM', desc: 'RL 자기개선 + Latent Reasoning + Embodied Memory', year: '2025-26' },
        { gen: '5세대', name: 'Dream Zero / GR00T 2 (WAM)', desc: 'World + Action 동시 디코딩. 물리적 세계 자체를 모델링', year: '2026' },
      ],
    },

    /* ── 11. VLA 3대장 비교 ── */
    vlaComparison: {
      source: 'NVIDIA GR00T (2025), Google DeepMind Gemini Robotics (2025), Physical Intelligence π0 (2024-2026)',
      models: [
        {
          family: 'GR00T', org: 'NVIDIA', color: '#76B900',
          versions: [
            { ver: 'N1', date: '2025.03', keyFeature: 'Dual System (S1 빠른 액션 + S2 느린 VLM 추론)', actionHead: 'Diffusion Transformer', training: 'Omniverse 시뮬레이션 + Real Data' },
            { ver: 'N1.5', date: '2025.05', keyFeature: 'Cross-Embodiment 강화, 더 많은 로봇 지원', actionHead: 'Diffusion Transformer', training: 'Expanded Sim+Real, 더 많은 로봇 폼팩터' },
            { ver: 'GR00T 2', date: '2026.11', keyFeature: '월드 액션 모델(미래 영상+액션 동시 생성). 처음 보는 50개 작업 제로샷 40%·시연 1개 71%·5개 95% (NVIDIA 연구 페이지 26.11)', actionHead: '확산 트랜스포머 + 로봇별 헤드', training: '사람 1인칭 영상 402,730시간·핸드헬드 UMI 10,184시간·로봇 원격조작 23,500시간' },
          ],
          strength: 'NVIDIA 인프라(Omniverse/Cosmos/OSMO) 통합 에코시스템',
          weakness: '독자 하드웨어 없음, 파트너 의존',
        },
        {
          family: 'Gemini Robotics', org: 'Google DeepMind', color: '#4285F4',
          versions: [
            { ver: 'Gemini Robotics', date: '2025.03', keyFeature: 'Gemini 2.0 VLM + Action Output, 강력한 언어·시각 이해', actionHead: 'Autoregressive + Flow Matching', training: 'Web-scale Pretraining + Robot Fine-tuning' },
            { ver: 'Gemini Robotics-ER', date: '2025.03', keyFeature: 'Embodied Reasoning 특화. Safety, Human-Robot Interaction', actionHead: 'Autoregressive', training: 'Diverse Robot Fleet' },
            { ver: 'Gemini Robotics 2', date: '2026.07.30', keyFeature: '3종(VLA, ER 2 추론 모델, On-Device 2). ER 2 가 상위 계획·조율 모델로 VLA 를 조율, 휴머노이드 전신 제어(Apptronik Apollo 2) (DeepMind 블로그 26.7.30)', actionHead: '—', training: '—' },
            { ver: 'Gemini Robotics 2.5', date: '2026.11.10', keyFeature: 'Apollo 2 부품 키팅 시범 성공률 96%, 시행 횟수 미공개(Google DeepMind)', actionHead: '—', training: '—' },
          ],
          strength: '초대형 Foundation Model 기반, 최강 언어·시각 이해력',
          weakness: '공개 접근 제한, 특정 로봇 플랫폼 종속',
        },
        {
          family: 'π0', org: 'Physical Intelligence', color: '#E17055',
          versions: [
            { ver: 'π0', date: '2024.10', keyFeature: 'VLM + Flow Matching Action Expert. 범용 조작 Foundation Model', actionHead: 'Flow Matching', training: 'Cross-Embodiment 10K+ hours' },
            { ver: 'π0.5', date: '2025.02', keyFeature: 'Web 데이터 추가 학습, 언어 지시 이해 강화, High-level + Low-level 통합', actionHead: 'Flow Matching', training: 'Internet Data + Robot Data' },
            { ver: 'π0.6 (RECAP)', date: '2025.05', keyFeature: 'RL 자기개선 (Advantage-conditioned). Self-improvement Loop', actionHead: 'Flow Matching + RL', training: 'Self-generated Experience + Advantage Filtering' },
            { ver: 'π0.7', date: '2026.04.16', keyFeature: '언어 지시와 중간 목표 이미지로 동작을 유도하는 로봇 모델(Physical Intelligence)', actionHead: '—', training: '—' },
          ],
          strength: '실제 로봇 성능 최강, 다중 로봇 범용성, RL 자기개선',
          weakness: '비공개 모델, 독자 하드웨어 없음',
        },
      ],
      dimensions: [
        { dim: 'Foundation Model 규모', groot: '★★☆', gemini: '★★★', pi: '★★☆' },
        { dim: '실제 조작 성능', groot: '★★☆', gemini: '★★☆', pi: '★★★' },
        { dim: 'Cross-Embodiment', groot: '★★★', gemini: '★★☆', pi: '★★★' },
        { dim: '시뮬레이션 통합', groot: '★★★', gemini: '★☆☆', pi: '★☆☆' },
        { dim: '언어 이해력', groot: '★★☆', gemini: '★★★', pi: '★★☆' },
        { dim: '자기개선(RL)', groot: '★☆☆', gemini: '★☆☆', pi: '★★★' },
        { dim: '에코시스템', groot: '★★★', gemini: '★★★', pi: '★☆☆' },
      ],
    },

    /* ── 12. AI Factory 인프라 ── */
    aiFactory: {
      source: 'NVIDIA GTC 2025, Jensen Huang Keynote, NVIDIA IR',
      fiveLayerCake: [
        { layer: 1, name: 'Energy', desc: '전력 공급 인프라 (원전·데이터센터 전력). 반도체·DC 메가투자 가속 시 2031년경 전력 부족이 최대 병목 [자체추정]', color: '#636E72', icon: '⚡', kr: '—' },
        { layer: 2, name: 'Chips', desc: 'GPU/DPU/NIC (Blackwell, Vera Rubin, Dynamo)', color: '#6C5CE7', icon: '🔲', kr: '삼성전기·대덕전자 (칩 주변 수동소자·기판)' },
        { layer: 3, name: 'Infrastructure', desc: 'AI 데이터센터, 네트워킹, 쿨링 (DGX SuperPOD · 차세대 플랫폼 DSX)', color: '#0984E3', icon: '🏗️', kr: '네이버클라우드 (각 세종 첫 거점 → 아태·유럽·중동 · 200MW→1GW)' },
        { layer: 4, name: 'Foundation Models', desc: 'Cosmos(WFM)·GR00T·NeMo — 두뇌·모델 (글로벌 장악)', color: '#F8B739', icon: '🧠', kr: '네이버 (하이퍼클로바X · Nemotron LLM 연합)' },
        { layer: '5a', name: 'Applications — 시뮬·학습·배포', desc: 'Omniverse·Isaac Sim·OSMO — 로봇을 학습시켜 배포하는 파이프라인 오케스트레이션', color: '#00B894', icon: '🤖', kr: '직접 노출 없음' },
        { layer: '5b', name: 'Field Operations OS — 현장 운영', desc: '배포된 다수 로봇을 현장에서 실시간 운영·관제·작업분배·충돌회피. NVIDIA 스택의 빈 레이어 (Mega/OSMO는 시뮬 내 오케스트레이션, 현실 배치 아님)', color: '#0a9c96', icon: '🛰️', kr: '★ 네이버 ARC (1784 실배치 가동) · 현대오토에버 Robot OS' },
      ],
      nvidiaRoboticsStack: [
        { name: 'Omniverse', role: '디지털 트윈 / 시뮬레이션 플랫폼', desc: 'USD 기반 물리 정확 시뮬레이션. 공장·도시·로봇 학습 환경 구축' },
        { name: 'Cosmos', role: 'World Foundation Model', desc: '물리 세계 예측 모델. Sim 데이터 증강 + Synthetic Data 생성' },
        { name: 'GR00T', role: 'Humanoid Foundation Model', desc: '범용 휴머노이드 AI. Dual System (N1/N1.5) → GR00T 2(26.11)는 월드 액션 모델. Cross-Embodiment' },
        { name: 'Isaac Lab', role: '로봇 학습 프레임워크', desc: 'GPU 병렬 RL/IL 학습. Sim-to-Real Transfer Pipeline' },
        { name: 'OSMO', role: '오케스트레이션 플랫폼', desc: 'Omniverse + Cosmos 통합. 시뮬-학습-배포 전체 워크플로우 관리' },
        { name: 'Jetson Thor', role: '로봇 엣지 컴퓨팅', desc: '차세대 로봇 SoC. GR00T 추론 실행. T5000 2,070 FP4 TFLOPS (NVIDIA)' },
      ],
      trainingLoop: [
        { step: 1, name: 'Omniverse 환경 구축', desc: '물리 정확 디지털 트윈에서 작업 시나리오 생성' },
        { step: 2, name: 'Cosmos 데이터 증강', desc: 'World Model로 다양한 시각·물리 조건 합성' },
        { step: 3, name: 'Isaac Lab 학습', desc: 'GPU 수천 병렬 환경에서 RL/IL 정책 학습' },
        { step: 4, name: 'OSMO 배포', desc: '학습된 정책을 실 로봇(Jetson Thor)에 배포' },
        { step: 5, name: 'Real→Sim 피드백', desc: '실세계 데이터 다시 수집 → 디지털 트윈 업데이트' },
      ],
    },

    /* ── 13. 핵심 기술 용어 사전 ── */
    glossary: [
      { term: 'VLA', full: 'Vision-Language-Action', def: '시각+언어 입력 → 로봇 행동 출력하는 트랜스포머 모델. 인터넷 규모로 사전학습한 VLM 백본을 소량 로봇 데이터로 fine-tune → 기종 바뀌어도 재학습 불필요. "로봇용 안드로이드 OS"', category: 'model' },
      { term: 'VLM', full: 'Vision-Language Model', def: '이미지와 텍스트를 동시에 이해하는 멀티모달 모델 (VLA의 백본)', category: 'model' },
      { term: 'WFM', full: 'World Foundation Model', def: '물리 세계의 미래 상태를 예측하는 대규모 모델 = 로봇의 "물리적 상상력". 학습에 텍스트 LLM 대비 ~90배 데이터 필요(Cosmos 9,000조 토큰). Cosmos·Genie·V-JEPA', category: 'model' },
      { term: 'Flow Matching', full: 'Flow Matching', def: '노이즈→행동으로 가는 "직선 경로(속도장)"를 통째로 학습. Diffusion보다 적은 스텝으로 부드럽고 빠른 동작 생성. Pi0의 액션 헤드 방식', category: 'method' },
      { term: 'Diffusion Policy', full: 'Diffusion Policy', def: '노이즈에서 점진적으로 행동을 정제하여 생성하는 방식', category: 'method' },
      { term: 'Action Chunking', full: 'Action Chunking', def: '한 번에 미래 여러 스텝의 행동을 묶어 예측 (시간적 일관성 향상)', category: 'method' },
      { term: 'Sim-to-Real', full: 'Simulation to Reality Transfer', def: '시뮬레이션에서 학습한 정책을 실제 로봇에 적용하는 기술', category: 'method' },
      { term: 'Cross-Embodiment', full: 'Cross-Embodiment Learning', def: '다양한 로봇 형태 간 지식 전이 학습', category: 'method' },
      { term: 'Knowledge Insulation', full: 'Knowledge Insulation', def: '액션 학습이 VLM 백본의 언어·시각 능력을 훼손하지 않도록 분리', category: 'method' },
      { term: 'Dual System', full: 'System 1 + System 2', def: 'System1=빠른 반사(10ms, 모터 제어), System2=느린 추론·계획. 인간 인지 구조 모방. Atlas는 BD 피지컬AI가 S1, 구글 Gemini가 S2 담당', category: 'architecture' },
      { term: 'RECAP', full: 'Reinforced Advantage-Conditioned Policy', def: 'π0.6의 RL 알고리즘. Advantage 기반 자기개선 학습', category: 'method' },
      { term: 'Latent Reasoning', full: 'Latent Space Reasoning', def: '텍스트 CoT 대신 잠재 벡터 공간에서 반복 추론 (RD-VLA)', category: 'architecture' },
      { term: 'Teleoperation', full: 'Teleoperation', def: '사람이 원격 장비(VR/조이스틱)로 로봇을 직접 조작하여 데이터 수집', category: 'data' },
      { term: 'Pseudo-Robot Demo', full: 'Pseudo-Robot Demonstration', def: '사람 데이터를 로봇이 수행한 것처럼 변환한 학습용 데이터', category: 'data' },
      { term: 'Retargeting', full: 'Motion Retargeting', def: '사람 움직임을 로봇 관절 구조에 맞게 재매핑 (IK 활용)', category: 'data' },
      { term: '3DGS', full: '3D Gaussian Splatting', def: '가우시안 점 기반 3D 표현. 빠른 렌더링 + 사실적 재구성', category: 'sim' },
      { term: 'Digital Twin', full: 'Digital Twin', def: '물리 환경의 정밀 가상 복제본. 로봇 학습·검증 인프라로 활용', category: 'sim' },
      { term: 'Domain Randomization', full: 'Domain Randomization', def: '시뮬레이션 파라미터를 무작위 변경하여 Sim-to-Real 일반화 향상', category: 'sim' },
      { term: 'Inverse Dynamics', full: 'Inverse Dynamics Model', def: '현재→목표 상태로 가기 위한 행동을 추정하는 모델', category: 'method' },
      { term: 'MPC', full: 'Model Predictive Control', def: '여러 행동 후보를 시뮬레이션하여 최적 행동을 선택하는 제어 방식', category: 'method' },
      { term: 'WAM', full: 'World Action Model', def: 'VLA의 후속 패러다임. 세계 상태(픽셀)와 행동(액션)을 동시에 디코딩하는 모델 (NVIDIA Dream Zero · GR00T 2(26.11))', category: 'model' },
      { term: '에이전틱 로보틱스', full: 'Agentic Robotics', def: '범용 AI 모델이 작업 분해·코드 생성·도구 호출·기억·계획 수정으로 로봇을 움직이는 방식. 두 형태: 범용 모델이 코드로 직접 조종 / 학습된 로봇 정책(VLA·WAM)을 도구로 호출해 그 위에 얹음(예: Agentic GR00T 2). CoRL 2026 전용 워크숍(26.11.12, 채택 논문 39편)', category: 'model' },
      { term: 'Dream Zero', full: 'Dream Zero', def: '미래를 꿈꾸며(Dream) 행동하는 정책 모델. 비디오 예측 + 액션을 jointly decode. Zero-shot 일반화', category: 'model' },
      { term: 'Ego Scale', full: 'Egocentric Scale', def: '인간 1인칭 비디오 21K시간으로 사전학습. 로봇 데이터 없이 덱스터리티 달성. Neuroscaling Law 발견', category: 'data' },
      { term: 'Pi0 (파이제로)', full: 'Pi-Zero · Physical Intelligence', def: 'Physical Intelligence의 범용 VLA. 구글 SigLIP(시각)+Gemma(언어)=PaliGemma 백본 + Flow Matching 액션 헤드. 7종 로봇을 한 모델로 동시 학습. 정밀 조작 92%. 후속 Pi0.5/0.6/0.7', category: 'model' },
      { term: 'GR00T', full: 'NVIDIA Isaac GR00T', def: 'NVIDIA 대표 휴머노이드 VLA. N1→1.5→1.6→1.7 빠른 진화. Eagle/Cosmos VLM 사용. DreamGen 합성데이터+인간 1인칭 영상 학습. 레퍼런스 로봇(Unitree H2 Plus+Jetson Thor) 공급 목표 26년 말(12.14 출시 발표 미확인) · 2026.11 GR00T 2 공개 — Cosmos 기반 오픈 월드 액션 모델(WAM)로 전환(CoRL 2026)', category: 'model' },
      { term: 'Cosmos 3.0', full: 'NVIDIA Cosmos', def: 'NVIDIA 물리 AI 파운데이션 모델(2026.06 발표). Mixture of Transformers 옴니 모델 — VLM·월드모델·시뮬레이터·정책을 하나로. "compute is data". 물리 AI 최전선', category: 'model' },
      { term: 'Alpamayo 2', full: 'NVIDIA Alpamayo', def: 'NVIDIA 자율주행 오픈 모델(2026.06). "세계 최초 추론형 AV". Hyperion(글로벌 차량 ~80%) 위에서 작동. GR00T와 같은 물리 AI 스택의 자동차 버전', category: 'model' },
      { term: 'DreamGen', full: 'DreamGen Pipeline', def: 'NVIDIA 합성 데이터 생성. 실 로봇 영상으로 비디오모델 fine-tune→안 본 동작 영상 생성→Inverse Dynamics로 액션 추산→VLA 학습. 실데이터 병목 우회', category: 'data' },
      { term: 'Latent Actions', full: 'Latent Action Learning (LAPA)', def: '인간 1인칭 영상을 학습에 쓰는 기법. 영상에서 잠재 액션 공간을 만들어 사람 영상을 "또 다른 로봇 데이터"로 변환', category: 'data' },
      { term: 'Jetson Thor', full: 'NVIDIA Jetson Thor', def: '로봇 온보드 AI 컴퓨터. 2,070 FP4 TFLOPS·14코어 ARM·128GB. ARM RISC 기반(저전력·저발열). GPU+CPU+DLA 통합. Atlas·GR00T의 두뇌', category: 'architecture' },
      { term: 'bVLA·PD-VLA·RTC', full: 'On-device 경량화 3종', def: 'bVLA=1비트 양자화, PD-VLA=병렬 디코딩, RTC=실시간 청킹(Inpainting). 수십억 파라미터 모델을 Jetson급 엣지칩에서 실시간 구동(7B→0.5B, 100→10ms)', category: 'method' },
      { term: 'PSR', full: 'Price-to-Sales Ratio', def: '시가총액 ÷ 매출액. 적자·초기 성장기업 밸류에이션에 활용. BD 추정 시 Peer 평균 21.9배 적용', category: 'valuation' },
      { term: '풋옵션', full: 'Put Option (매도청구권)', def: '정해진 가격에 지분을 되팔 권리. 소프트뱅크 BD 잔여지분 9.65% 대상. 2021.6.21 발행, 행사 시한 2026.6.20. 소프트뱅크 잔여 9.65% 풋옵션 행사(26.7.16 그룹 발표, 연합뉴스). 그룹 내 최종 안분은 공시 확인 필요', category: 'valuation' },
      { term: '콜옵션', full: 'Call Option (매수청구권)', def: '정해진 가격에 지분을 매수할 권리. 2025.8.6 신규 주주간 약정으로 체결. 현대차그룹이 풋옵션 만료 후 행사 가능했던 안전장치였으나, 소프트뱅크가 풋옵션을 먼저 행사해(26.7.16 발표) 콜옵션은 발동되지 않음', category: 'valuation' },
      { term: 'Proprioception', full: 'Proprioception · 자기수용감각', def: '카메라 없이 관절 위치·속도·힘 등 몸 내부 감각으로 외부 물체에 적응하는 인지 방식. BD Atlas가 냉장고 무게·안착 형태에 적응하는 핵심 메커니즘', category: 'method' },
      { term: 'Reinforcement Learning', full: 'Reinforcement Learning · 강화학습', def: '보상을 최대화하는 방향으로 시행착오를 통해 정책을 학습. BD Atlas는 시뮬레이션에서 수백만 시간 RL로 냉장고 들기를 학습', category: 'method' },
      { term: 'Reference Trajectory', full: 'Reference Trajectory · 참조 궤적', def: '새 행동 학습의 출발점이 되는 목표 동작 데이터. 텔레오퍼레이션 시연·애니메이션·추상적 목표 서술 형태. BD는 냉장고 동작을 애니메이션 참조로 시작', category: 'data' },
      { term: 'RT-1', full: 'Robotics Transformer 1 (Google, 2022.12)', def: '시각+언어 명령 → 실시간 모터 관절값(액션 토큰)을 출력한 단일 트랜스포머. 로봇 행동을 언어처럼 토큰화해 "다음 토큰 예측"으로 치환. 13만 데이터셋으로 로봇에서 Scaling Law를 처음 입증', category: 'model' },
      { term: 'RT-2', full: 'Robotics Transformer 2 (Google, 2023.7)', def: 'RT-1의 액션 토큰 기술을 VLM(PaLM-E)에 이식. 웹 지식+로봇 경험을 결합해 안 해본 태스크도 zero/few-shot 수행 → 실질적 VLA의 시작. 인지·제어를 단일모델로 처리해 제어주기 1–5Hz로 굼뜬 한계', category: 'model' },
      { term: 'T/CIE 298', full: '휴머노이드 지능 등급 (중국전자학회, 2025)', def: '세계 최초 휴머노이드 지능 등급 표준. 지각(P)·의사결정/학습(D)·실행(E)·협력(C) 기준으로 L1(보조제어)~L5(완전자율) 5단계. 업계 현재 L3(조건부 자율)→L4(고도 자율) 진입 구간', category: 'model' },
      { term: '3M 전략', full: 'M.AX · Master · Mass production (산업부, 2026)', def: '정부 AI로봇 압축성장 전략. M.AX=제조업 AI전환(연 1천대+ 보급), Master=3대 취약부품(액추에이터·로봇손·센서)+데이터+파운데이션모델 확보·인력 1만명·30개사 육성, Mass=새만금 로봇 파운드리·정부 선제구매(교육·국방). 韓 휴머노이드 점유율 1%→20% 목표', category: 'valuation' },
      { term: 'JEPA', full: 'Joint-Embedding Predictive Architecture', def: '미래를 명시적 영상으로 생성하지 않고 잠재공간(latent)에서만 예측·행동해 월드모델 연산부담을 줄이는 접근. 1X World Model 등이 연산비용 절감을 위해 채택', category: 'architecture' },
    ],

    /* ── 초보자용 기술 개요 5 섹션 ── */
    techOverview: {
      roadmapSubtitle: '범용 OS → 부드러운 제어 → 뇌·몸 분리 → 물리적 상상력 → 실전 경량화',
      /* 섹션 [1] 패러다임 시프트 */
      paradigmShift: {
        title: '패러다임 시프트: 로봇어의 등장',
        badge: 'Octo · OpenVLA',
        roadmapPosition: '1/5 — 범용 OS',
        before: {
          label: '기존 로봇',
          steps: ['A로봇 전용 코딩', '컵 하나 쥐어봄', 'B로봇에 이식 불가 — 먹통'],
          color: '#636E72',
        },
        transition: '⚡ 패러다임 전환: 인터넷의 글자/이미지 + 수십 종 로봇 행동 데이터를 통합 학습',
        after: {
          label: '현재 범용 로봇 (VLA)',
          steps: ['하나의 두뇌 모델', '팔 달린 로봇 ✓', '바퀴 달린 로봇 ✓', '즉시 제어 성공'],
          color: '#6C5CE7',
        },
        explanation: [
          '기존에는 로봇 기종이나 센서 위치가 조금만 바뀌어도 처음부터 다시 코딩해야 했음.',
          '이 기술은 마치 스마트폰의 범용 OS(안드로이드/iOS)처럼, 수십 종의 이질적인 로봇 데이터를 통째로 학습시켜 어떤 로봇이든 즉시 움직이게 만드는 \'기초 체력 모델\'임.',
          '<span style="background:rgba(255,107,107,0.12);padding:2px 6px;border-radius:4px;font-weight:600">로봇의 관절 움직임이나 행동을 문장의 단어처럼 \'토큰(Token)\'으로 쪼개어 AI가 다음 행동을 단어 뱉듯이 자연스럽게 예측하도록 만듦.</span>',
        ],
        stats: [
          { label: '학습 로봇 종류', value: '25+', sub: 'Open X-Embodiment 데이터셋' },
          { label: '학습 에피소드', value: '2.1M+', sub: 'Cross-Embodiment 통합' },
          { label: 'Zero-Shot 성공률', value: '55→93%', sub: 'Octo vs OpenVLA (WidowX)' },
        ],
        figures: [],
        source: 'Octo (UC Berkeley, 2024), OpenVLA (Stanford/TRI, 2024), Open X-Embodiment (2023)',
      },
      /* 섹션 [2] 플로우 매칭 */
      flowMatching: {
        title: '부드러운 움직임의 비밀: 플로우 매칭',
        badge: 'Pi0',
        roadmapPosition: '2/5 — 부드러운 제어',
        before: {
          label: '토큰 기반 액션',
          desc: '🤖 뚝. 딱. 뚝. 딱.\n행동을 글자처럼 끊어서 예측 → 각진 움직임',
          color: '#636E72',
        },
        after: {
          label: '플로우 매칭 (ODE)',
          desc: '🌊 슈우욱-\n시작점→목표까지 부드러운 벡터장을 통째로 설계 → 사람처럼 움직임',
          color: '#00B894',
        },
        explanation: [
          '행동을 글자처럼 뚝뚝 끊어서 예측하던 기존 방식은 정밀하고 빠른 물리 제어에 한계가 있었음.',
          'Pi0 모델에 도입된 \'플로우 매칭(Flow Matching)\'은 노이즈 속에서 확률적으로 행동을 찾는 디퓨전 방식과 달리, <span style="background:rgba(255,107,107,0.12);padding:2px 6px;border-radius:4px;font-weight:600">시작점부터 목표 행동까지 움직여야 할 \'속도와 방향의 흐름(벡터장)\'을 통째로 설계함.</span>',
          '그 결과, 로봇이 계란을 쥐거나 문을 여는 연속적인 조작을 사람처럼 끊김 없이 부드럽고 안정적으로 수행할 수 있게 됨.',
        ],
        stats: [
          { label: '조작 성공률', value: '92%', sub: 'Pi0 Dexterous Tasks' },
          { label: '학습 태스크 수', value: '10+', sub: '단일 모델 Multi-Task' },
          { label: 'Action Chunk', value: '50 steps', sub: '한 번에 50스텝 행동 생성' },
        ],
        figures: [
          { src: 'https://arxiv.org/html/2410.24164/x1.png', cap: 'Pi0 Framework — VLM Backbone + Flow Matching Action Expert 아키텍처 전체 구조',
            terms: [
              { en: 'Flow Matching', ko: '노이즈에서 출발해 벡터장을 따라 흘러가며 목표 행동을 생성하는 생성 모델 기법' },
              { en: 'Action Expert', ko: 'VLM이 이해한 장면 정보를 받아 실제 로봇 관절 행동을 출력하는 전문 디코더' },
              { en: 'Pre-training Mixture', ko: '다양한 로봇 데이터셋을 섞어 하나의 범용 모델을 사전학습하는 전략' },
            ]},
        ],
        source: 'Physical Intelligence π0 (2024), Flow Matching (Lipman et al., 2023)',
      },
      /* 섹션 [3] 뇌와 몸의 역할 분담 */
      cogAct: {
        title: '뇌와 몸의 역할 분담',
        badge: 'CogACT · Dual System',
        roadmapPosition: '3/5 — 뇌·몸 분리',
        system2: {
          label: '🧠 상위 모듈 (System 2)',
          desc: '"방에 들어가서 컵을 들고 나온다"\n느리지만 똑똑한 거대언어모델 기반 계획 수립',
          color: '#6C5CE7',
        },
        system1: {
          label: '🦾 하위 모듈 (System 1)',
          desc: '"오른쪽 관절 15도 회전, 손가락 압력 유지"\n반사적이고 초고속인 연속 제어 신호 생성',
          color: '#FF6B6B',
        },
        explanation: [
          '복잡한 시각 정보 이해, 언어 명령 해석, 실제 관절 모터 제어를 하나의 AI 네트워크에 다 집어넣으면 과부하가 걸려 실패함.',
          '<span style="background:rgba(255,107,107,0.12);padding:2px 6px;border-radius:4px;font-weight:600">CogAct는 인간의 사고 구조처럼 거시적인 계획을 짜는 \'인지(Cognition)\' 영역과 모터를 꺾는 \'행동(Action)\' 영역을 철저히 분리함.</span>',
          '역할 분담 덕분에 로봇이 긴 시간 동안 여러 단계를 거쳐야 하는 복잡한 임무(Long-Horizon Task)를 수행할 때 성공률이 극대화됨.',
        ],
        stats: [
          { label: 'Long-Horizon 성공률', value: '97%', sub: 'CogACT CALVIN ABC→D' },
          { label: 'GR00T N1 추론', value: '~400ms', sub: 'System2 VLM 추론 주기' },
          { label: 'System1 제어', value: '100Hz', sub: 'Diffusion Action 생성' },
        ],
        figures: [
          { src: 'https://raw.githubusercontent.com/NVIDIA/Isaac-GR00T/main/media/model-architecture.png', cap: 'GR00T N1 — System 2 (VLM) + System 1 (DiT Action) Dual System',
            terms: [
              { en: 'Image Observation', ko: '카메라로 촬영한 현재 장면 이미지' },
              { en: 'Language Instruction', ko: '사람이 로봇에게 내리는 자연어 명령 (예: "노란 통에 넣어줘")' },
              { en: 'Encode', ko: '입력 데이터를 AI가 처리할 수 있는 벡터(숫자 배열)로 변환' },
              { en: 'Tokenize', ko: '텍스트를 토큰(최소 의미 단위)으로 쪼개는 과정' },
              { en: 'Image / Text Tokens', ko: '이미지·텍스트를 벡터 조각으로 분리한 것. AI가 읽는 단위' },
              { en: 'Robot State', ko: '로봇 관절의 현재 위치·속도·자세 정보 묶음' },
              { en: 'Joint Positions / Velocities', ko: '각 관절의 현재 각도 / 회전 속도' },
              { en: 'Base Position', ko: '로봇 몸통(골반)의 3D 좌표' },
              { en: 'EEF Poses', ko: 'End-Effector Poses. 로봇 손끝(말단장치)의 위치와 방향 (6DoF)' },
              { en: 'Vision-Language Model (System 2)', ko: '이미지+언어를 이해하는 대형 AI. 느리지만 똑똑한 사고 담당' },
              { en: 'Diffusion Transformer (System 1)', ko: '행동 신호를 생성하는 고속 모델. 빠른 반사 제어 담당' },
              { en: 'Action Tokens', ko: '로봇 행동을 벡터 조각으로 표현한 중간 결과물' },
              { en: 'Denoising', ko: '무작위 노이즈에서 시작하여 의미 있는 행동을 점진적으로 정제하는 과정' },
              { en: 'Motor Action', ko: '최종적으로 관절 모터에 전달되는 제어 신호 (각도·토크 등)' },
            ]},
        ],
        source: 'CogACT (THU/BIGAI, 2025), GR00T N1 (NVIDIA, 2025), Kahneman "Thinking, Fast and Slow"',
      },
      /* 섹션 [4] 월드 파운데이션 모델 */
      wfmIntro: {
        title: '물리적 상상력 엔진: 월드 파운데이션 모델',
        badge: 'WFM',
        roadmapPosition: '4/5 — 물리적 상상력',
        pipeline: [
          { icon: '👁️', label: '눈앞의 상황', desc: '테이블 끝에 놓인 유리컵', color: '#6C5CE7' },
          { icon: '⚙️', label: 'WFM 엔진 가동', desc: '물리 법칙 기반 미래 예측', color: '#F8B739' },
          { icon: '🎬', label: '머릿속 시뮬레이션', desc: '밀면 깨지는 미래 비디오', color: '#FF6B6B' },
          { icon: '✅', label: '행동 결정', desc: '조심스럽게 안쪽으로 옮김', color: '#00B894' },
        ],
        explanation: [
          '엔비디아 코스모스 플랫폼이나 구글 제미나이 로보틱스가 집중하는 핵심 기술임.',
          '단순히 카메라로 사물을 식별하는 단계를 넘어, 로봇에게 \'물리적 법칙에 대한 상상력\'을 부여함.',
          '<span style="background:rgba(255,107,107,0.12);padding:2px 6px;border-radius:4px;font-weight:600">내가 이 물건을 밀면 바닥으로 떨어져 깨질 것이라는 미래의 결과를, 실제로 행동하기 전에 머릿속으로 시뮬레이션(비디오 생성)하여 위험을 스스로 회피하고 최적의 경로를 찾아냄.</span>',
        ],
        stats: [
          { label: 'Cosmos Policy', value: '98.5%', sub: 'LIBERO 벤치마크 성공률' },
          { label: 'VPP 개선', value: '+31.6%', sub: 'Real Dexterous 기존 대비' },
          { label: '예측 해상도', value: '1024px', sub: 'Cosmos Predict 2.5B' },
        ],
        figures: [
          { src: 'https://raw.githubusercontent.com/nvidia-cosmos/cosmos-predict2/main/assets/cosmos-predict-diagram.png', cap: 'NVIDIA Cosmos Predict — 현재 상태 + 제어 신호 → 세계 모델 → 미래 상태 예측',
            terms: [
              { en: 'World Foundation Model', ko: '물리 법칙을 학습하여 현재 상태에서 미래 상태를 시뮬레이션하는 대형 비디오 AI 모델' },
              { en: 'Current State', ko: '로봇이 현재 관측하는 카메라 이미지 + 센서 데이터' },
              { en: 'Control Signal', ko: '로봇에 내리는 행동 명령 (관절 각도, 속도 등)' },
            ]},
          { src: 'https://raw.githubusercontent.com/video-prediction-policy/video-prediction-policy.github.io/main/media/images/method.png', cap: 'VPP — Stage1: 비디오 모델 내부 Predictive Representation 추출 → Stage2: DiT Policy',
            terms: [
              { en: 'Stage 1: Predictive Representation', ko: '비디오 모델 내부에서 미래 예측에 유용한 특징 벡터를 추출하는 단계' },
              { en: 'Stage 2: DiT Policy', ko: '추출한 특징을 기반으로 Diffusion Transformer가 로봇 행동을 생성하는 단계' },
              { en: 'Video Prediction Model', ko: '현재 프레임으로부터 미래 영상을 예측하는 대형 비디오 AI 모델' },
              { en: 'Representation / Feature', ko: 'AI 모델 내부의 중간 산출물. 원본 데이터의 핵심 정보를 압축한 벡터' },
              { en: 'Action', ko: '로봇이 실행할 관절 제어 신호 (위치·속도·힘 등)' },
            ]},
        ],
        source: 'NVIDIA Cosmos Policy (2025), VPP (THU+NVIDIA, 2024), DreamVLA (2025)',
      },
      /* 섹션 [5] 온디바이스 최적화 삼총사 */
      onDevice: {
        title: '실전 현장 투입: 온디바이스 최적화',
        badge: 'bVLA · PD-VLA · RTC',
        roadmapPosition: '5/5 — 실전 경량화',

        /* ── 히어로 배너 데이터 ── */
        hero: {
          main: '인공지능이 거대한 로봇의 뇌를 완성했다. 이제 남은 것은, 그 거대한 뇌를 로봇 몸체 안의 조그만 칩셋 하나에 압축해 우리 곁으로 가져오는 것이다.',
          bottleneck: '수천 대 GPU가 있는 클라우드 환경이 아니면 지연(Latency)이 발생하여, 0.1초가 중요한 현장에서 로봇이 멈춰버리는 치명적 한계가 존재함.',
          question: '아무리 똑똑한 거대 AI 두뇌라도, 통신이 끊긴 현장의 조그만 로봇 칩셋 안에서 실시간으로 돌아가게 만들 수는 없을까?',
          llmVsVla: [
            { dim: '입출력',     llm: '텍스트 → 텍스트',          vla: '카메라+언어 → 물리적 동작' },
            { dim: '지연 허용',  llm: '2~3초 OK (사용자가 기다림)', vla: '0.1초 초과 = 물건 떨어뜨림' },
            { dim: '구동 환경',  llm: '클라우드 (GPU 수천 장)',     vla: '로봇 몸속 칩셋 1개 (Jetson급)' },
            { dim: '실패 비용',  llm: '답변 재생성하면 됨',         vla: '물리적 사고 — 되돌릴 수 없음' },
          ],
        },

        /* ── 검증 뱃지 ── */
        validationBadges: [
          { icon: '📦', text: '메모리 30% 감소', color: '#6C5CE7' },
          { icon: '⚡', text: '추론 속도 5~10×', color: '#FF6B6B' },
          { icon: '🧩', text: '레이턴시 53%↓', color: '#00B894' },
          { icon: '🔌', text: '온디바이스 독립 구동', color: '#E17055' },
        ],

        techniques: [
          {
            step: '1단계',
            name: '용량 다이어트 (bVLA)',
            icon: '📦',
            desc: 'AI 두뇌의 정밀도를 1비트(삼진값) 수준으로 깎아내어 용량을 극단적으로 줄이면서도 똑똑함은 유지함.',
            analogy: '두꺼운 전공서적을 얇은 핵심 요약본으로 압축하듯, 메모리를 30%만 쓰면서도 똑똑함은 그대로 유지함.',
            metric: 'GPU 메모리 30%만 사용',
            color: '#6C5CE7',
          },
          {
            step: '2단계',
            name: '생각 속도 가속 (PD-VLA)',
            icon: '⚡',
            desc: '행동을 순차적으로 하나씩 계산하던 방식을 병렬 방정식 풀이로 전환하여 행동 생성 속도를 비약적으로 끌어올림.',
            analogy: '한 명이 하던 계산을 여러 명이 동시에 분담해서 처리하여 생각 속도를 비약적으로 가속함.',
            metric: '추론 속도 5~10x 향상',
            color: '#FF6B6B',
          },
          {
            step: '3단계',
            name: '움직임 접착제 (RTC)',
            icon: '🧩',
            desc: '한 번에 여러 걸음의 행동 묶음을 실행할 때, 경계면에서 멈칫거리지 않도록 다음 움직임을 백그라운드에서 미리 계산해 부드럽게 이어 붙여주는 실전용 접착제 기술임.',
            analogy: '유튜브 영상이 끊기지 않게 백그라운드에서 미리 버퍼링해두듯, 다음 움직임을 끊김 없이 이어 붙여줌.',
            metric: '레이턴시 53% 감소',
            color: '#00B894',
          },
        ],
        explanation: [
          '거대한 AI 모델은 데이터 센터의 슈퍼컴퓨터에서나 돌아가므로, 실제 공장이나 가정의 로봇 칩에 넣으려면 극단적인 다이어트가 필요함.',
          'bVLA(1비트 양자화) → PD-VLA(병렬 디코딩) → RTC(실시간 청킹) 세 기술을 순차 적용하면, <span style="background:rgba(255,107,107,0.12);padding:2px 6px;border-radius:4px;font-weight:600">수십억 파라미터 모델도 Jetson 급 엣지 칩에서 실시간 구동 가능.</span>',
        ],
        stats: [
          { label: 'RD-VLA 속도', value: '80×', sub: '0.5B ≥ 7B 성능, 80배 빠름' },
          { label: 'bVLA 압축률', value: '1-bit', sub: '32-bit → 삼진값(−1,0,+1)' },
          { label: 'RTC 레이턴시', value: '53%↓', sub: 'Action Chunk 이어붙임' },
        ],
        figures: [
          { src: 'https://raw.githubusercontent.com/rd-vla/rd-vla.github.io/main/static/images/img_overview.jpeg', cap: 'RD-VLA — 텍스트 CoT(좌) vs Latent 반복 추론(우). 0.5B가 7B를 능가',
            terms: [
              { en: 'CoT (Chain of Thought)', ko: '텍스트로 "컵이 있고 → 집어야 하고 → 팔을 뻗자"처럼 단계별 추론을 출력하는 방식. 투명하지만 느림' },
              { en: 'Latent Reasoning', ko: '텍스트 대신 잠재 벡터 공간에서 조용히 추론. 사람이 이면지에 끄적이듯 머릿속으로만 계산' },
              { en: '0.5B / 7B', ko: '모델 파라미터 수. 5억 vs 70억. 작은 모델이 큰 모델을 이긴 사례' },
            ]},
          { src: 'https://raw.githubusercontent.com/rd-vla/rd-vla.github.io/main/static/images/img_architecture.png', cap: 'RD-VLA Architecture — VLM + Latent Iterative Refinement + Continuous Action',
            terms: [
              { en: 'VLM Backbone', ko: 'VLA의 기반이 되는 시각-언어 모델. 이미지와 텍스트를 동시에 이해' },
              { en: 'Latent Iterative Refinement', ko: '잠재 공간에서 답을 반복적으로 다듬는 과정. 반복 횟수로 "생각의 깊이" 조절' },
              { en: 'Continuous Action Output', ko: '이산 토큰이 아닌 연속적 실수값(−1.0~1.0)으로 행동을 출력. 부드러운 제어에 필수' },
              { en: 'Recurrent Depth', ko: '같은 레이어를 여러 번 반복 통과시키는 구조. 반복할수록 정교한 추론' },
            ]},
          { src: 'https://arxiv.org/html/2506.07530v2/x2.png', cap: 'BitVLA — Quantize-then-Distill: 32-bit → 1-bit 양자화 + 교사 모델 증류 파이프라인',
            terms: [
              { en: 'Quantize-then-Distill', ko: '먼저 모델을 1비트로 양자화하고, 원본(교사) 모델의 지식을 증류하여 성능을 복원하는 2단계 전략' },
              { en: '1-bit LLM', ko: '가중치를 삼진값(−1, 0, +1)으로만 표현하는 극단적 경량 모델. GPU 메모리 30%만 사용' },
              { en: 'OFT Head', ko: 'Orthogonal Fine-Tuning. 로봇 태스크에 맞게 경량 미세조정하는 어댑터' },
            ]},
          { src: 'https://arxiv.org/html/2506.07339v1/x3.png', cap: 'RTC — Soft Masking으로 Action Chunk 경계를 부드럽게 이어붙이는 실시간 청킹',
            terms: [
              { en: 'Execution Horizon', ko: '현재 실행 중인 행동 묶음(Chunk)의 시간 범위' },
              { en: 'Guidance Weight', ko: '이전 Chunk와 새 Chunk를 블렌딩하는 가중치. 1→0으로 점진 감소하여 끊김 방지' },
              { en: 'Inference Delay', ko: '새 Chunk를 계산하는 동안 이전 행동을 유지하는 구간. 실시간 제약 대응' },
            ]},
        ],
        source: 'RD-VLA (2026), bVLA (2025), PD-VLA (2025), RTC (UC Berkeley, 2024)',
      },
    },

    /* ── 사이드바 섹션 구조 (7-Parts 스토리 아크) ── */
    // 해체(technology.html→physical_ai/components) 후 실제 남은 섹션만 + 이동 콘텐츠는 크로스링크(href)
    sidebarSections: [
      { group: '기술 개요', items: [
        { id: 'sec-snapshot', label: '⚡ Before → After' },
        { id: 'sec-vla-agent', label: '🤔 GPT·Claude가 VLA를 대체?' },
        { id: 'sec-demand', label: '수요 논거 5 Pillars' },
        { id: 'sec-faq', label: '❓ 예상 질문 Q&A' },
        { id: 'sec-glossary', label: '용어 사전' },
      ]},
      { group: '연결 — 다른 탭', items: [
        { href: 'tech.html#sw', label: '🧠 소프트웨어 스택 ↗' },
        { href: 'tech.html#hw', label: '🦾 하드웨어·부품 ↗' },
        { href: 'tech.html#sw', label: '🔒 데이터 Lock-in 팩트체크 ↗' },
        { href: 'index.html#sec-event-calendar', label: '📅 이벤트 캘린더 (대문) ↗' },
      ]},
    ],
  },

  /* ══════════════════════════════════════
     Anatomy 탭 데이터 (휴머노이드 해부)
     핫스팟 좌표·위젯 파라미터·NEO 손 스펙·노션 3사 인용 수치
     ══════════════════════════════════════ */
  anatomyData: {
    // ② 전신 열지도 — Optimus Gen3 부위별 열병목 판단표 [자체추정] (viewBox 300x420)
    heatZones: [
      { name: '전완 액추에이터', sev: 9, x: 232, y: 188, section: 'sec-hand', reason: '전완에 선형 액추에이터 25개 집중·손목 케이블 마찰·반복 파지' },
      { name: '전완 액추에이터', sev: 9, x: 68, y: 188, section: 'sec-hand', reason: '좌우 대칭' },
      { name: '어깨', sev: 8, x: 100, y: 92, section: 'sec-actuator', reason: '보행·운반 시 고토크·연속부하' },
      { name: '어깨', sev: 8, x: 200, y: 92, section: 'sec-actuator', reason: '' },
      { name: '엉덩이', sev: 8, x: 122, y: 250, section: 'sec-leg', reason: '보행·하중 지지 고토크' },
      { name: '엉덩이', sev: 8, x: 178, y: 250, section: 'sec-leg', reason: '' },
      { name: '무릎', sev: 8, x: 118, y: 312, section: 'sec-leg', reason: '보행·하중 고토크 연속부하' },
      { name: '무릎', sev: 8, x: 182, y: 312, section: 'sec-leg', reason: '' },
      { name: '인버터·PCBA', sev: 7, x: 150, y: 150, section: 'sec-power', reason: '좁은 공간 고전류 스위칭·방열면적 부족(각 관절 분산)' },
      { name: '배터리·BMS', sev: 6, x: 150, y: 218, section: 'sec-power', reason: '8시간 작업 목표 시 에너지밀도·발열·교체성' },
      { name: 'AI 컴퓨트', sev: 6, x: 150, y: 175, section: 'sec-sensor', reason: 'AI5급 온디바이스 추론 발열' },
      { name: '손끝 촉각센서', sev: 4, x: 246, y: 206, section: 'sec-sensor', reason: '자체발열 낮으나 밀폐·방수·내구와 충돌' },
      { name: '손끝 촉각센서', sev: 4, x: 54, y: 206, section: 'sec-sensor', reason: '' },
    ],
    heatColors: { 9: '#FF3B30', 8: '#FF9500', 7: '#FFCC00', 6: '#F4C430', 4: '#8E8E93' },
    // OEM별 액추에이터 개수·구성 (열지도 표기용)
    oemActuators: {
      optimus: { dof: '~50 DOF (체 28 + 손 11/개 · Gen3 손 22/개)', rot: '체 회전형 14 (하모닉)', lin: '체 직선형 14 (롤러스크류) · 전완 텐덤 25개 (손 23 + 손목 2)', note: '체 28개는 Tesla 발표, 14+14 구분은 2022년 AI Day 화면·특허 해석(V3 미공개) · 대시보드 표기 22는 Gen3 손 기준·Gen3 목표 0.08mm' },
      atlas: { dof: '56 DOF (전신)', rot: '유성 QDD 회전형 약 30개 (회사 미공개·추정, 업계 가정 31개)', lin: '몸체 직선형 없음(BD: 모두 회전형) · 손 7개/손(GR2) → 신형 GR3 는 13자유도(BD 기술 글, 게시일 미표기·양산 탑재 미확인)', note: 'BD 전기 Atlas·모비스 100% 공급 (JPM 2026)' },
      g1: { dof: '23 DOF (기본) ~ 43 DOF (Dex 손 포함)', rot: '전신 유성 QDD (2단 약 20:1, 관절별 14.3~22.5:1)', lin: '—', note: '23은 손목 피치·요, 허리 롤·피치, 손을 뺀 기본 구성 · 목을 뺀 토크는 제조사 모델 파일의 최대값(26.12.22 조회), 무릎 판매 사양은 기본형 90·EDU 120Nm' },
    },
    // ① 이미지 핫스팟 (좌표 = 이미지 컨테이너 대비 %)
    hotspots: {
      b2_stator: [
        { x: 34, y: 44, n: 1, t: '구리 권선(스테이터)', d: '전류가 흐르면 반드시 열이 나는 곳 — 발열원의 약 55%. 전기 히터·헤어드라이어와 같은 원리.' },
        { x: 61, y: 38, n: 2, t: '남은 빈 공간', d: '구리 점적률(Fill Factor)을 더 높일 여지 — "최고의 냉각은 애초에 열을 만들지 않는 것". 아직 개선 여지가 남은 초기 플랫폼의 증거.' },
        { x: 48, y: 78, n: 3, t: '엔코더 보드', d: '회전자 위치를 읽는 센서 — 정밀 제어(FOC)의 눈. 섹션 9 센서 계통과 연결.' },
      ],
      g1_heatpipe: [
        { x: 50, y: 46, n: 1, t: '히트파이프', d: '노트북 CPU 냉각과 동일 부품. 내부 액체가 뜨거운 쪽에서 증발→찬 쪽에서 응축하며 프레임으로 열을 나른다. 무릎은 Duty Cycle이 높아 발열 극심.' },
      ],
      g2_hip_fans: [
        { x: 36, y: 44, n: 1, t: '원심팬 ×2', d: '엉덩이 관절의 강제 공랭. 소음·전력 소모가 있지만 가장 강력한 열 배출. 로봇 옆에서 들리는 소리의 정체.' },
      ],
      g3_air_path: [
        { x: 50, y: 50, n: 1, t: '공기 배출 슬롯', d: '핀 채널이 아니라 CNC로 깎은 하우징의 공기 배출 경로. 팬이 만든 바람이 이 슬롯으로 빠져나간다.' },
      ],
      h1_capacitor: [
        { x: 40, y: 40, n: 1, t: '커패시터 ×8', d: 'DC버스 전압의 "다리미". 48V가 52V·45V로 출렁이면 같은 명령에도 토크가 달라져 보행이 흔들린다 — 이를 평탄하게.' },
        { x: 46, y: 80, n: 2, t: '경량화 격자 프레임', d: '정강이 구조를 격자로 파내 말단 질량(Distal Mass)을 줄임.' },
      ],
      h1b_capacitor_wired: [
        { x: 46, y: 44, n: 1, t: '배선 연결부', d: '완전 통합이 아니라 "나중에 추가된 설계"(Ch.27) — 빈 공간에 커패시터 보드를 우겨넣은 초기 플랫폼의 흔적.' },
      ],
      h2_dcbus_note: [
        { x: 48, y: 42, n: 1, t: '손글씨: "Capacitors to control resonance of DC Bus"', d: '분해자가 다리 링크에 직접 남긴 현장 메모 — 커패시터가 DC버스 공진을 잡는다는 현장 증거.' },
      ],
    },
    // ③ 감속비 체험 슬라이더 마커 [개념 시연]
    gearMarkers: [
      { ratio: 10, label: 'NEO 텐덤 5:1~15:1', tag: '' },
      { ratio: 8, label: 'Atlas QDD 6~10:1(1단)', tag: '[네오오토 노트]' },
      { ratio: 20, label: 'G1 유성 2단 약 20:1', tag: '' },
      { ratio: 110, label: '하모닉 100:1+', tag: '' },
    ],
    // ⑤ 1X NEO 손 스펙 (출처: 1X 블로그 'NEO's Hands' 26.7.9. cycles 는 손목 관절 기준)
    neoHand: { dof: '25 DOF', tendonRatio: '5:1~15:1', grip: '45N', wristTorque: '17.75Nm', precision: '±0.2mm', ingress: 'IP68', cycles: '>2M cycles', origin: 'In-House' },
    // ④ I²R 발열 시뮬 상수 [개념 시연·자체추정]
    thermalSim: { alExpand: 2.3, alLength: 100, limitUm: 80, note: '2.3µm/°C · 알루미늄 100mm · 손끝 정밀도 목표 80µm' },
    // 노션 3사 실전 사례 (수치 그대로 인용, [추정] 태그 승계)
    krCases: {
      neooto: { name: '네오오토', code: '212560', tag: '감속기·양산', anchor: 'kr_valuechain.html', points: ['Atlas 유성 QDD 액추에이터 대응(몸체 업계 가정 31개, 56은 전신 자유도)', '유성감속기 $55~230 vs 하모닉 $150~700 — "원가 파괴"가 채택 이유', '액추에이터 내 감속기 원가 $165(29%) · 모비스 단가목표 $500~1,000', '기어 정밀도 5µm · 백래시 3 arc-min · 가공시간 자동차(15~20초)의 3~4배', '소재 전환: 항공 특수강 2만원/kg → 자동차 합금강 1,200원/kg', '"로봇 1대 = 자동차 약 10.7대분 기어 콘텐츠" [추정]'] },
      hanla: { name: '한라캐스트', code: '125490', tag: '열관리·캐스팅', anchor: 'kr_valuechain.html', points: ['"전기 변환"(칩 방열·보호 케이스류) 글로벌 AI사(테슬라)향 1,000억 수주·26.2 양산 개시', '로봇향은 칩은 유사하나 형상 별도 개발 중', '로봇 최대 부품 = 가슴부 800톤급(자동차 전장 최대 2,500톤)', '카메라 모듈(삼성전기·LG이노텍 경유) 로봇 동일 탑재', '대당 콘텐츠 약 3.3만원 [추정]'] },
      woorim: { name: '우림피티에스', code: '101170', tag: '감속기·양산', anchor: 'kr_valuechain.html', points: ['북미 B사 휴머노이드용 유성기어 감속기(관절·어깨)', '개발 시제품 200세트(약 5~6억) 납품 완료 · 1차 공급 25년 완료 · 2차 공급분 제작 중(회사 IR 26.12) · 양산 시제품 납품 완료 여부는 미확인', '"B사 공개 영상 제품에 자사 개발 시제품 포함"(회사 IR 26.6)', '2026 액추에이터 개발 착수 · 2027 시제품 목표', '로봇 정밀라인 연 최대 2만세트(실질 1만) [추정]', '로봇정밀 부문 매출 24년 11.5억 → 25년 13.9억 → 26년 1~9월 누적 6.5억(매출 비중 1.7%) · 로봇 부문 주요 고객 표기 \'북미 B사, 국내 L사·H사 외\' (분기보고서 2026.09)', '휴머노이드 감속기 개발·공급 협의 중인 업체 해외 2곳·국내 3곳(업체명 비공개, 회사 IR 26.12)'] },
    },
  },

  // Niu et al., T-Rex (2026-06), Tables 1–2 and Figure 5, arXiv:2606.17055v2.
  bodyResearch: {
    comparison: { trex: 65, egoscale: 35, taskCount: 12, trialsPerTask: 16 },
    ablation: { full: 65, withoutTouch: 42, synchronous: 60, taskCount: 6 },
    demonstrations: [10, 20, 50, 100, 200],
    efficiency: [
      { task: '치약 짜기', withMidTraining: [29, 51, 60, 66, 71], withoutMidTraining: [9, 18, 30, 34, 36] },
      { task: '컵 분리', withMidTraining: [36, 59, 70, 78, 85], withoutMidTraining: [17, 33, 42, 52, 55] },
      { task: '카드 꺼내기', withMidTraining: [26, 48, 60, 70, 78], withoutMidTraining: [12, 20, 36, 46, 50] },
    ],
  },

  /* ══════════════════════════════════════
     Update Log — 모든 페이지에 표시
     ══════════════════════════════════════ */
  updateLog: [
    {
      date: '2026-12-24',
      title: 'Optimus 공급망 조사 글 반영 — 27년 주간 생산 계획·수율·냉각·손 내구성 (회사 미확인)',
      source: '공급망 조사 글(26.12.23, 회사 미확인) · 언론 보도 기준(26.12.3 주주총회)',
      changes: [
        '기술(부품): Gen3 양산 전환 박스에 주간 생산 계획·1분기 감산 이유·수율·3D프린팅·내재화 추가, 원문 이미지 삽입 · 열관리 표에 마이크로 펌프 병용 관측 추가(기존 패시브 우선 추정은 유지) · 핸드 원가 주석에 텐던 늘어남·Tier 1 위탁 가능성 추가',
        '시장: Production Tracker Tesla 행에 27년 15만~20만대(조건 충족 시 25만~30만대 이상) 관측과 라인 현황 추가',
        '대문: 이벤트 캘린더에 1월 첫 장비 구매, 4월 라인 조정 완료·증산 시작 추가',
        '기술 설명: Q&A 테슬라 100만대 반론의 ② 데이터 항목에 실제 공장 안 로봇 생산 평가와 머스크 답글(X 게시물 26.12.24) 이미지 추가',
        '불변: 경쟁 탭 27년 Tesla 1만대, TAM 시나리오, 설계 CAPA 25만대 — 회사 미확인 자료라 계산값에는 넣지 않음',
      ],
    },
    {
      date: '2026-12-22',
      title: '하드웨어 옛 값 정정 — G1 감속비·토크·원가, Atlas·Optimus·IRON 관절, 부품·업체 수치',
      source: 'Unitree 공개 모델 파일(26.12.22 조회) · BD 사양서·기술 글(26.10) · Tesla AI Day 2022·특허 WO2024/072984·WO2024/073135 · XPeng 발표(26.9.8) · 1X 제품 페이지 · 셰플러 발표(26.10.13) · Hesai·RoboSense 3Q26 발표 · Munro Live 분해 영상',
      changes: [
        'G1: 감속비 약 15:1(부품 설명은 6~10:1) → 약 20:1(관절별 14.3~22.5:1) · 무릎 40→139Nm, 팔꿈치 15→25, 손목 3→25, 허리 50→88, 엉덩이 60→88~139, 발목 25→35 · 원가 전원·제어·기타 3,865→6,365위안(총액 41,574 불변) · 커패시터 6→8개',
        'Atlas: 56은 손 제외가 아니라 전신 자유도 · 몸체 회전 21+직선 6 → 회전 약 30(추정)+직선 0',
        'Optimus: 팔꿈치·무릎·발목을 롤러스크류로 정정(2022년 시제품 기준) · NEO 유성 → 힘줄 구동 · XPeng IRON 82(손 22) → 76(손 21)',
        '부품·업체: 로보티즈 HX5-D20 무게 15kg → 약 1.0kg(최대 하중 15kg) · 하모닉 최대 28개 문구 삭제(BOM 수량 20개 불변) · 셰플러 수주잔고 €3.5억 → 약 €4억 · 로봇용 라이다 2·3분기 출하 추가',
      ],
    },
    {
      date: '2026-12-15',
      title: '전 탭 문구 대조 — 로봇 생산 계획과 실적 구분 · 모델 버전 · 밸류에이션 기준일',
      source: '각사 IR·DART · 네이버 26.10.27 발표 · 미 하원 규칙위 · Google DeepMind · Physical Intelligence · SEC(앤트로픽 S-1·투자설명서) · 앤트로픽 연구 글 · 오픈AI 채용 게시판 · NVIDIA 연구 페이지 · 언론 보도',
      changes: ['대문: "2027 관전 포인트 — AI 기업이 로봇 하드웨어로 온다" 카드 신설(앤트로픽·오픈AI 동향, 부품 대량생산 병목) · 캘린더에 오픈AI 2027년 시연 추가','시장·밸류체인: 출하와 생산능력 구분, 규제 진행 및 RMAC·부품사 일정 정리', '기술: Gemini Robotics 2.5·π0.7, 신형 손과 양산 사양 구분, 목차와 Q&A 갱신', '밸류에이션: 8월 가정과 이후 계약·납입 내역 구분. 계산식·입력값 유지', '보정: 탭별로 남은 옛 문구(BD 옵션 일정·레퍼런스 로봇 출시·네이버 200MW 계약) 정리, 네이버 자금구조 리스크와 온디바이스 추론 설명 복원'],
    },
    {
      date: '2026-12-14',
      title: '26.12 일괄 갱신 — Agility 상장 공시 · Tesla 3Q26 Update · 출하 집계 3분기 · 미중 규제 진행 · 한국 공급망 행 신설 · 핸드·감속기 수요 · GR00T 2·에이전틱 로보틱스',
      source: 'Agility S-1/A(26.11.16)·424B3(26.10.13) · Tesla 3Q26 Update·10-Q · BD·Figure·1X·Apptronik 보도자료·블로그 · DART 분기보고서(2026.09)·각사 공시·발표 · Counterpoint·IDC·IFR·Interact Analysis·McKinsey · 미 의회·FCC·국방부 · 중국 상무부 공고 제63호 · 산업부·과기정통부 보도자료 · arXiv 논문·NVIDIA 연구 페이지·Google DeepMind 블로그 · 특허 공개 원문 · 업계 추정',
      changes: [
        '시장: Agility 공시 반영(26.11.4 합병 종결·11.5 거래 개시, Digit 5 사양, RaaS·구매 예시가, 자재비 경로, $3억+ 계약 조건) · Tesla 3Q26 Update 생산능력 표·12.3 주총 일정·목표 지연 이력 · Figure 1,000번째 F.03(26.7.23)·F.02 퇴역 · BD RMAC 26.8 소규모 가동/26.9.21 공식 개소 발표 구분·Atlas 행 신설 · Apptronik·GXO 의향서 · IFR 병기',
        '경쟁: 출하 집계 병기(Counterpoint 26H1·3분기 점유율, IDC 26H1, IFR 2025) · 26H1 실측 1.9만대 출처를 언론 보도 기준(26.8.10~11)으로 정정, 수치 불변 · 26년 전망과 2027·2030·2035 전망 병기 · 중국 다리형 로봇 수출 허가제(26.11.30 공고, 12.29 시행) · 미국 NDAA 타협안(H.R. 11244, 12.14 조회 기준 미성립)·FCC Covered List 추가(26.7.28)·국방 자석 규정 적용 범위',
        'KR: 레인보우로보틱스·원익로보틱스·우림피티에스 행 신설 · 삼현 분류 변경(액추에이터)·자동화 라인 CAPA 목표 · 로보티즈 출하·수주잔고 · 삼성SDI 원형 휴머노이드 신규 거래선·전고체 샘플 출하 · 삼성전자 RX 조직·손 특허 · 공공구매 확대안·2027 예산 확정 수치',
        'US: NVIDIA 행에 Halos for Robotics 첫 휴머노이드 파트너 추가 · 목표주가·현재가 열 삭제 · 27.1.1 국방 조달 자석 규정 안내',
        '기술: 핸드 구동 방식 표 4행 추가·하이브리드 구동·F/T·촉각 센서·핸드 부품 수요 [업계 추정] · 고감속 유성 전환·카탈로그 토크 밀도 비교 · 자석 생산능력 대 중희토 병목 · 공급망 병목 강도(McKinsey 26.4.17) · Agility 자재비 공시 사례 · Atlas 사양 2개 항목(지속 하중·배터리 지속) 추가',
        '대문: 이벤트 캘린더 개편(26.12.14 기준) — 6~12월 초 일정은 결과와 함께 지난 이벤트로 이동, 탭을 26년 12월·27년 1월·27년 상반기·27년 하반기~로 교체',
        '기술 설명: "GPT와 Claude가 VLA를 대체한다고?" 섹션 신설 — 로봇 두뇌 세 방식 비교, 논문 결과, VLA가 여전히 필요한 이유, 결합 구조',
        'SW·개요: GR00T 2(26.11)·Gemini Robotics 2(26.7.30) 버전 행 추가 · 에이전틱 로보틱스 실증 스냅샷(비교 연구 5건)·용어집 항목 신설 · Helix 02·2.5 설명 · Tesla 학습용 연산 400MW 계획 · 프레임워크 한국 정책 수치 박스 신설 · TAM 표 출처 표기 정리 · 캐시버스터 v=20261214',
      ],
    },
    {
      date: '2026-12-08',
      title: '감각·구동 연구 해설 보강 · 영상 링크 삭제',
      source: '논문 원문 · T-Rex(arXiv 2606.17055v2), HOUND(arXiv 2312.17507v1)',
      changes: [
        'T-Rex: 촉각 보정 주기와 전환 시점, 실험 장비·한계, 비교 모델 성격, 표 2 촉각 입력별 결과, 표 3 학습 단계별 결과, 학습 데이터 구성',
        'HOUND: 모터 경계가 기울어지는 이유, 범위 밖 토크를 잘라 학습한 방법, 실험별 최고속도(표 II)와 실외 100m 주행',
        '출처 캡션의 유튜브 영상 해설 링크 5개 삭제',
      ],
    },
    {
      date: '2026-12-06',
      title: '기술 탭에 감각·구동 연구 추가',
      source: '논문 원문 · T-Rex, HOUND 및 KAIST 관련 감각·구동 연구',
      changes: [
        'T-Rex 컵 분리 사진, 촉각 보정 구조, 평가 기준과 시연 횟수별 비교 해설',
        'HOUND 모터 토크·속도와 결합 관절, 라이다·청각·로봇 피부·햅틱·무릎 보조기 연구 해설',
      ],
    },
    {
      date: '2026-11-25',
      title: '26.11 일괄 갱신 — 설계 CAPA 표 신설 · 상장 완료 반영 · Digit 감속기 정정 · 미중 규제 일정 · 중희토 제약 · 공급망 공시',
      source: 'Agility 회사 설명(26.11.24) · Tesla 3Q26 컨콜 · BD·현대차 IR · DART · 각사 발표·공시 · SAG·Counterpoint·Omdia·IDC · 미 의회·FCC·대통령 포고 · 중국 MIIT·상무부 · Arnold·UN Comtrade · 자체추정',
      changes: [
        '시장: OEM②-b 연간 설계 CAPA 추정(2026~30, 가동률 미반영) 신설 [자체추정] · Unitree 26.8.19 과창판·Agility 26.11 나스닥 상장·BD 잔여지분 인수 완료 반영 · AgiBot 누적 2만대(26.9)·Tracker 행 추가(Tesla·Apptronik·Galbot) · 2025 출하·기존 2026/27 추정은 불변',
        '경쟁: 출하 집계 병기(26H1 SAG 1.9만대·중국 97%, 26 전망 5만~6만, 2025 기관별 점유율) · 미국 규제 일정(NDAA·FCC·GUARD Act·232조 포고·27.1 자석 규정) · 중국 표준화·희토류 통제 · 기업가치 표 갱신',
        'KR: 모비스 \'31개 수주 확정\' → 단독 공급 전망(업계 관측)·회사 표현 병기, 11월 의왕연구소 시제품 생산 · 삼현 북미 초도 양산 계약 · 에스비비 공급계약 정정 22.84억·별건 19.23억(DART) · LG전자의 로보티즈 지분 6.6%(1Q26 분기보고서)',
        '기술: radarOEM.digit 감속기 하모닉 → 사이클로이드(자체)·고객 정정 · NdFeB 중희토 문구 관절별 정정 + 중희토 제약 박스 · 핸드 구동 방식·센서 원가 · 감속기 공급사·관절 구성 · Jetson Thor 275 TOPS(Orin 값) → T5000 2,070 FP4 TFLOPS',
        'SW·개요: Figure Index·Nscale 계약·Generalist GEN-0→GEN-1 · 노동 공백 최신 인용(2033년 190만) 병기 · Figure 160대/월 = BotQ 생산 정정 · 캐시버스터 v=20261125',
      ],
    },
    {
      date: '2026-11-08',
      title: '탭 이동·목차 스크롤·모바일 프레임워크 표시 수정',
      source: '브라우저 동작 검증 · 자체정리',
      changes: [
        '시장·밸류체인: 해시 변경 시 탭 전환, 탭 선택 URL 및 상세 위치 유지',
        '기술: 부품 직접 링크와 중첩 위치 이동 수정, 외부 영상 로딩 중에도 본문 위치 이동',
        '기술 설명: 목차 활성 표시가 본문 스크롤을 위로 당기던 문제 제거',
        '프레임워크: 모바일 6조건·비교 카드 배치 수정 · 기존 본문·수치·TAM/BOM 계산 유지',
      ],
    },
    {
      date: '2026-11-08',
      title: '데이터 수집 설명 통합 · Generalist 평가 조건 반영',
      source: 'Generalist GEN-1(2026.04.02) · GEN-1.5(2026.08.19) · 자체정리',
      changes: [
        'SW: 데이터 확보 3방식 비교로 기존 유형 설명 교체, 수집 비용·합성 데이터 중복 해설 축약',
        'SW: 수집의 커모디티화 단정 수정, data hands·50만 시간 이상 학습 데이터 사례 반영',
        'SW: 기존 로보티즈 lock-in 점검에 하드웨어 없이 수집하는 방식의 시사점 통합',
        '프레임워크: 6조건·5종 검증 지표 유지, 데이터 조건 문구와 비용 비교 링크 정리',
        'SW: GEN-1 99%·GEN-1.5 59%/83%의 학습 조건과 자체 발표 한계를 한 표로 정리 · TAM/BOM 계산·입력값 유지',
      ],
    },
    {
      date: '2026-10-22',
      title: 'Optimus 3Q26 컨콜 일정 반영 — Fremont 고볼륨 라인 초기 생산 개시 · 주 2만대 도달 1년+ · 외부 인도 27년 말 · AI5 탑재 27.4경 · Austin 공장 건설 중',
      source: 'Tesla Q3 2026 Update(26.10.21) · Tesla 3Q26 Earnings Call(26.10.21) · TSLA 3Q26 Earnings Call 노션 노트',
      changes: [
        'data.js: radarOEM.optimus note — Gen3 지침 뒤에 3Q26 콜 일정(Fremont 초기 생산 개시·주2만대 도달 1년+·외부 인도 27년 말·AI5 27.4경) 추가, Gen4 뒤에 Austin 공장 건설 중(3Q26 덱) 추가 (components RADAR_OEM은 data.js 정본 참조라 자동 반영)',
        'components: ASP표 출처 주석에 3Q26 콜·덱 일정 병기',
        'market_company: OEM① 모델 비교표 Optimus 비고 "26.7~8월 초기생산 목표" → "3Q26 초기생산 개시(26.10.21)" 갱신 (한 줄 칸 폭에 맞춰 "라인 전환"→"라인"으로 축약, 외부 인도 27년 말은 레이더 노트·ASP 각주에 수록 · 2026 생산목표 5,000은 콜에서 수치 미제시로 불변)',
        'index 이벤트 캘린더(11~12월 Optimus 패널): 3Q26 콜 결과와 시연 영상 1~2개월 내 공개 예정 추가',
      ],
    },
    {
      date: '2026-09-06',
      title: 'GS 시나리오 base 개정 · 컨콜 교차검증 반영 — 감속기 3파전·핸드 원가 신설 (4차)',
      source: 'Goldman Sachs(26.8.30) · 로보티즈 IR(26.9.2) · 한국피아이엠 컨콜(26.8.27) · 삼성SDI IR(26.9.1) · Stanford',
      changes: [
        'scenarios.gs_bull 개정: 구 Bull(2026 5만·2030 25만·2035 140만)이 발행사 26.8.30 리포트에서 신규 base(2026 7.5만·2030 89만·2035 648만)로 대체됨 — 명칭 GS Base로 변경, 2036~40은 자체 연장 추정(성장률 49%→25% 점감). market_tam·market_company 사본 동시 갱신',
        'krValueChain 컨콜 교차검증: 한국피아이엠(448900) MIM 감속기 ASSY·티타늄 분말·BD 타임라인 최선두·body→gear 재분류(컨콜 26.8.27) · 로보티즈 우즈벡 가동 27년 초 이연·2031 CAPA 500만개(IR 26.9.2) · 삼성SDI 휴머노이드용 원형 셀 채용 확인(IR 26.9.1) — kr_valuechain.html 사본 동시 갱신',
        'components #gear-routes 신설: 감속기 3파전(하모닉 vs 유성 QDD vs 사이클로이드) — 한국피아이엠 하모닉 미검토 논거(지름 16mm 소형화 한계·0.5N·m 토크 부족) 수록, 정본 data.js gearRoutes',
        'components #hand-cost 신설: 덱스터러스 핸드 다이렉트 드라이브 vs 텐던 원가·수명 비교(텐던 수명 5주는 로보티즈 주장 표기), 정본 data.js handCost',
        'trainingDemand 보강: 한국 실측 데이터 단가(기본 시간당 $20~30, 로보티즈 IR 26.9.2) 병기 · 로봇 1대 연 24PB=LLM 코퍼스 200배(Stanford) 추가',
        'partsPriceDecline: 한국 대응가 병기 — 로보티즈 Q시리즈 80사이즈 70만원대 vs 중국 동급 80만원대(IR 26.9.2)',
        'index 이벤트 캘린더(9/6 기준 갱신): 9월 Q시리즈 출시 · 10월 우즈벡 완공 · 11월 로보티즈 3Q 보고서 검증 포인트 · CJ대한통운 AI Worker 실증 공개 추가',
        'shipments2025 집계 기준 상이 주석(합산 15,324 vs IR 인용 1.8만 vs 언론 보도 2.2만) — 수치 불변, 보고만',
        'bottleneckCapa: 희토류 리드타임 약 4개월·국내 조달 불가 주석(로보티즈 IR 26.9.2)',
      ],
    },
    {
      date: '2026-08-23',
      title: '부품 가격하락 표·훈련장 수요 구조 섹션 신설 · RMAC 개소 확정 반영 (3차)',
      source: '언론 종합(新浪·钛媒体·杭州网·蓝鲸·甲子光年 · RMAC 보도 26.8.23) · GGII · IDC · 각사 공시',
      changes: [
        'components #price-decline 신설: 국산 대체 실세가 표(하모닉 50~60%↓·롤러스크류 60~80%↓·6축 힘센서 60%↓·灵巧手 ~99%↓ 등 6종) — 데이터 정본 data.js partsPriceDecline, BOM 앵커(하모닉 $350) 하향 갱신 신호 명기',
        'physical_ai #sec-training 신설: 훈련장 수요 구조 — 중국 국비 훈련장(90개+·64 가동·데이터 환매 순환·IDC 78.4%·UBTech 59%·Leju 45%·国家电网 8,500대) vs HMG RMAC 캡티브 비교 — 데이터 정본 data.js trainingDemand',
        'RMAC 개소 확정: hmgRobotics.rmcaLaunch·index 이벤트 캘린더 갱신 — 조지아 HMGMA 인근 개소, Atlas 실라인 동일 환경 분류·조립 훈련, 소규모 진행 중→연내 본격 가동, 한·미·중 3거점 방침(언론 종합 26.8.23)',
      ],
    },
    {
      date: '2026-08-23',
      title: 'radarOEM 신규 기체 4종(부분 스펙) 추가 · chinaProduction2026 26E 정합화 (2차)',
      source: '각사 발표(Xiaomi WRC 2026·AgiBot WAIC 2026·북경인형·XPeng) · 언론종합 · [자체추정]',
      changes: [
        'radarOEM: Xiaomi 차세대(1.70m·66kg·66DoF)·AgiBot A3 Ultra(1.74m·60kg·51DoF+손20)·天工 Omni(1.35m·39kg·API 개방)·XPeng IRON 신형(82DoF·2,250TOPS) 추가 — partial 플래그로 스펙 표에만 표시, 미공개 수치가 있어 레이더 차트·ASP 시뮬레이터 선택지에서 제외(components 렌더러 필터 추가)',
        'oemSpecs(관절 해부 다이어그램)는 신규 기체의 관절별 감속기 타입·토크가 전부 미공개라 추가하지 않음 — 공개 시 반영(추측 기입 금지 원칙)',
        'chinaProduction2026 [자체추정]: 26E 출하 갱신(AgiBot 20,000>Unitree 12,000)·SAG 반기 실측(AgiBot 44%>Unitree 31%)과 정합화 — AgiBot 42%·Unitree 25%·UBTech 15%·Leju 6%(신설)·Fourier 4%·Galbot 3%·MagicLab 2%·기타 3%. 렌더 미사용 데이터로 화면 영향 없음',
      ],
    },
    {
      date: '2026-08-23',
      title: 'WRC 2026 참관 계기 출하 실적 갱신 — Leju 577대(招股书)·UBTECH 1,079대(회사 발표)·AGIBOT 26E 상향',
      source: '각사 발표·공시(乐聚 招股书·UBTech WRC 2026 발표·上海证券报) · 언론종합',
      changes: [
        'data.js·market_tam·market_competition: 2025 실적 UBTECH 1,000→1,079(WRC 현장 발표·풀사이즈 구현지능 기준)·Leju 100→577(창업판 招股书 Kuavo 판매) — 2025 합계 14,768→15,324대',
        'data.js·market_competition: 2026E AGIBOT 10,000→20,000 [자체추정] — 회사 발표 26.6 누적 생산 1.5만대(25년말 ~5.1천대) 기반 연율화',
        'tech_overview(카운트업·FAQ)·kr_valuechain(타임라인): 2025 합계 15,324대 일괄 반영',
        '보고만(미수정): chinaProduction2026 점유 파이(Unitree 49%>AgiBot 30%)가 갱신된 26E 출하(AgiBot 20,000>Unitree 12,000)와 순위 역전 — 정합화 별도 판단 필요 · UBTECH 26E 7,000은 U1 소비자 선주문 13,361대(9/16 인도 개시) 확인 후 상향 검토',
      ],
    },
    {
      date: '2026-08-12',
      title: '한국 노출 매트릭스 섹션 복원 — 표시되지 않던 표를 화면에 노출 (4차, 구조 수정)',
      source: '구조 수정 (데이터 변경 없음)',
      changes: [
        'kr_valuechain: 노출 매트릭스 데이터(EXPO)와 렌더 함수는 있었으나 표를 담을 HTML 컨테이너와 호출부가 처음부터 누락 — 레포 최초 커밋 이래 이 표는 화면에 표시되지 않던 상태였음(데이터 값은 무손실)',
        'kr_valuechain: 컨테이너(탭·설명·헤더·그리드) 마크업 신설 + 페이지 로드 시 렌더 호출 추가 → HMG Captive·독립 부품사·로봇 플랫폼/방산·SW/OS 4개 그룹 노출도 표 정상 표시. 기존 로그의 「DATA·노출 매트릭스 추가」 항목들(한라캐스트·LG이노텍·삼성SDI 등)이 실제 화면에 반영됨',
        '미복원(보고만): 양산 타임라인·현대모비스 밸류에이션 블록도 동일하게 컨테이너 부재 — 모비스분은 밸류에이션 탭 이관 완료분, 타임라인은 복원 여부 별도 판단 필요',
      ],
    },
    {
      date: '2026-08-12',
      title: '삼성SDI E-Atlas 배터리 연결·HMG 그룹사 역할 분담·로봇밀도 세계 1위·정부 로드맵 (3차)',
      source: '현대차그룹 자료 · IFR · 언론종합',
      changes: [
        'kr_valuechain: 삼성SDI DATA·노출 매트릭스에 E-Atlas 부품 도식(현대차그룹·BD 자료) 배터리 담당사 표기 추가 [미확인 — 공식 계약 발표 아님]',
        'kr_valuechain: 현대차 카드에 HMG 그룹사 역할 분담 1줄 — 현대차 AI 제조 플랫폼 / 기아 품질·서비스·운영 AI (현대차그룹 자료)',
        'kr_valuechain: 정부 3M 전략 박스에 한국 로봇밀도 1,012대/만 명 세계 1위(IFR) 배경 1줄 + 정부 타임라인(2028 휴머노이드 상용화 · 2030 피지컬 AI 목표) 1줄 추가',
      ],
    },
    {
      date: '2026-08-12',
      title: 'BD Atlas 양산 검증 체크리스트·현황 스냅샷 신설 · 모비스 11월 시제품 납품 · 훈련센터 3국 · 기능별 BoM 병기 (2차)',
      source: '언론종합 · Google DeepMind · [자체추정]',
      changes: [
        'kr_valuechain: 🛠 BD Atlas 양산 검증 체크리스트 & 현황 스냅샷 카드 신설 — 현황(RMAC 데이터 조직 2교대·머리 모듈화·원자력 해체 특수시장·28년 조지아 공장 투입→30년 부품 조립 공정), 양산 KPI(수율·로봇당 조립시간·Rework·자동화 — 현재 Tool/Jig 직접 설계 = 표준화 전), 감속기 유성·베벨·변형파동·사이클로이드 트레이드오프 동시 검토(기존 「바디 유성 2종·모비스 내재화」 확정분과 층위 구분 명시), 데이터 생성 수율 50~60%·훈련센터 3국=Data Factory·Sim-to-Real Closed-loop',
        'kr_valuechain: 현대모비스 카드에 「31개 바디 액추에이터 11월 시제품 납품 개시 예정」 + 평가 기준이 성능→양산성·신뢰성으로 이동 1줄 추가',
        'kr_valuechain: 타임라인 26년(현대차그룹 로봇훈련학습센터 한·미·중 설립 발표 8.6 — 새만금 제조→파운드리·미국 BD 설계·중국 공급망 / 모비스 11월 납품)·28년(Atlas 조지아 공장 투입) 이벤트 추가',
        'components: 원가② 섹션에 (G) 부위(기능)별 가치 분해 병기 — 옵티머스 Gen2 기준 다리 26.6·손 17.3·어깨 14.3·발 12.2·팔 10.7·골반 9.5·허리 4.8·머리 3.8·기타 0.8% [자체추정], 하체 합산 ~53%·손 단일 2위. 부품별 파이(센서 37%·배터리 0.5%)는 기존 3관점과 분류 경계 정의 상이(배터리 0.5% vs 기존 13%대 괴리·프레임/열관리 항목 부재)로 병기 보류 결정',
        'components: Dexterous Hand 섹션에 Gemini Robotics 2 공개 성공률 정량 근거 — 그리퍼(Franka Duo) 74.2/78.9/89.6% vs 다지형(Apollo+Sharpa) 나사풀기 92%·조이기 36%·쓰레받기 32%·지퍼백 40%·봉투묶기 44% (Google DeepMind 원데이터)',
      ],
    },
    {
      date: '2026-08-12',
      title: 'LG 로봇 스택 일괄 반영 — LG전자 AXIUM 액추에이터·LG이노텍 신규 등재·대기업-로봇사 지분 동맹 맵·LG그룹 스택',
      source: 'DART · 각사 공개자료 · 언론종합 · [자체추정]',
      changes: [
        'kr_valuechain: LG전자 신규 카드 — AXIUM 통합 액추에이터(모터+감속기+엔코더·브레이크 일체, 에너지 하베스팅·3D 방열·분할 스테이터), 파일럿 라인 완공·고객 인증 中, 매출 기여 2030+ 연 1~2조원 잠재 [자체추정], CLOiD(CES 2026)·로봇사업센터 CEO 직속·지분 네트워크(베어 51%·로보스타 33.4%·로보티즈 7.2%·엔젤 6.4%)',
        'kr_valuechain: LG이노텍(011070) 신규 등재 — DATA 센서·비전 카테고리 신설 + 노출 매트릭스 + 종목 카드(BD Atlas 비전센싱 모듈 공동개발 25.5·ToF·FMCW LiDAR·Aeva 투자·매출 가시화 전)',
        'kr_valuechain: 🤝 대기업-로봇사 지분 동맹 맵 신설 — 삼성→레인보우(23년 868억→24.12 콜옵션 행사 35% 최대주주·미래로봇추진단), SK→유일(371억 13.5%+콜옵션 23.1%), LG→베어/로보스타/로보티즈/엔젤, 두산 자체 TF (DART)',
        'kr_valuechain: 🧩 LG그룹 로봇 스택 표 신설(전자·이노텍·디스플레이·엔솔·CNS·로보스타 33.4%·AI연구원) + LGES 전고체·BMS 휴머노이드 공식화 1줄 + 타임라인 25/26/30년 이벤트 추가 + 종목 배지 10→14종목',
        'components: 🦾 LG AXIUM 통합 액추에이터 카드 신설(감속기② 뒤) — 3대 기술·인증 단계·픽스앤셔블 검증 경로·통합모듈화가 단품 전문사 구도에 주는 영향 [자체추정]',
        '미반영(보고만): 옵티머스 BoM 파이(부품별·기능별)는 기존 자체 BoM 3관점과 분류 경계 상이 — 사용자 확인 후 병기 여부 결정. 목표주가·멀티플·밸류에이션 수치는 규칙에 따라 배제',
      ],
    },
    {
      date: '2026-08-07',
      title: 'Novanta 서보 드라이브 계층 등재 — 휴머노이드 노출이 힘토크 센서 단일 계층에서 구동제어까지 확장',
      source: 'Novanta 2Q26 어닝콜(26-08-06)',
      changes: [
        'market_competition: 「모터 제어 레이어」 표에 「서보 드라이브(모듈)」 행 신설(게이트드라이버 다음) — MCU/FOC+게이트드라이버+전력단을 묶은 관절 구동 보드 계층. 장악 기업은 Novanta(NOVT) 단독 표기이고 26.2Q 휴머노이드 트레이닝 시설향 첫 유의미 수주가 근거. 그 외 공급사는 확인된 소스가 없어 미확인으로 명기',
        'us_valuechain·market_tam·data.js usValueChain: Novanta parts에 「서보 드라이브」 추가, note에 「휴머노이드 servo drive 첫 수주(26.2Q)」 추가. us_valuechain 계층별 분류 실행(EXECUTION) 설명에 「서보드라이브」 추가',
        '미변경(보고만): Novanta cp $136.28 스냅샷(26-08-06 종가 $163.32 대비 낮음), 로보틱스&자동화 매출 32.5%(2Q26 실측 33.2%), data.js servo(서보모터) M/S 파이 — Novanta는 모터가 아닌 드라이브 공급사라 점유율 창작을 피해 미등재',
      ],
    },
    {
      date: '2026-08-04',
      title: '26.7 로보틱스 동향 일괄 반영 — 정책·규제/펀딩/특허(교차검증)/Tracker 8행/GRoM 시나리오/장기 앵커/노동 리스크/실증 지표 5종',
      source: '정부 발표(MIIT·SASAC)·미 의회 발의안·PitchBook·GGII·Google Patents·GreyB·치차차·각사 발표·업계 추정(2025.12)·자체정리',
      changes: [
        'market_competition: 정책·규제 지형 카드(中 26년말 1만대급·시나리오 100개+ vs 美 GUARD Act 드론 전례) + 휴머노이드 한정 VC 펀딩 시계열($558M→26YTD $6.6B, CBInsights $40.7B와 분모 상이 명기) + 특허 지형 카드(3개 집계 병기 — 절대치 3~30배 괴리로 순위·추세만 채택, Roblox·Unity 키워드 혼입 증거) + GR00T 카드 보강(학계 채택·Halos 안전 스택)',
        'market_company: OEM③ Tracker 8행 추가(XPeng IRON·Walden·UBTECH Walker S2·Figure×Catalyst·Robotera×SF/中국우정·Mitsubishi×Highlanders·State Grid 발주 구성분해) + 자본시장 이벤트 트래커 신설(LimX·Agility SPAC[미확정]·현대차 BD 잔여지분[미확인]·BD 월섬 $100mn) + 노동·사회적 수용 리스크 카드(현대차 노조 Atlas 교섭) + Tesla 비고 갱신(S/X라인 46일 철거)·1X 25 DoF 핸드 병기',
        'market_tam: GRoM Base 시나리오 추가(2030 40만→2040 4,740만대, ASP 이원화 $200k→$75k/$49k→$21k, 홀수해 로그선형 보간 [자체추정]) + 장기 앵커 카드(휴머노이드 매출 비중 2030 5%→2050 30%, 누적 채택 2036 2,810만→2050 ~10억대)',
        'components: Leaderdrive 월 ~5만대 실측 병기 + 스크류·구동부품 중국 공급 구도 박스(Hengli 70%+·XCC 98만세트·Shuanglin·Leadshine 100만개 목표·Zhaowei) + 로보틱스 라이다 출하 실측(Hesai 11.8만·Robosense 18.6만대, 1Q26)',
        'physical_ai: WAM 섹션에 26.7 실증 스냅샷(Robostral Navigate 76.6%·Sunday ACT-2 99.1% — 자체보고 명기) + 데이터 밸류체인 분화 박스(수집 커모디티화 vs 라벨링·태스크분해·품질평가·post-training 차별화)',
        'framework: 실증 검증 지표 5종 카드(가동시간·개입률·유지보수·재구매·회수기간) + 6조건 카드에 ⓿ 사회적 수용(Social License) 전제조건 박스',
        '검증 노트: 특허 절대치는 Google Patents(키워드)·GreyB(분류)·치차차(중국 누적 2,895) 간 괴리 커 순위·추세만 채택. State Grid Rmb68억은 휴머노이드 500+양팔 3,000+4족 5,000 혼성 — 단독 발주 아님. Humanoid 100 지수 성과·EY EV 수치는 미반영(각각 라벨-값 매핑 불확실 / EV 대시보드 소관)',
      ],
    },
    {
      date: '2026-08-03',
      title: '네이버 SOTP — 260803 회사 공식 사업구조안 반영: 스프레드 귀속률 50/10% → 100% (Base SOTP 42.7조→54.2조, 26.8만→34.0만원, +21%→+53%)',
      source: '260803 회사 공식 「1단계 200MW 사업 구조(안)」 · 자체 재계산',
      changes: [
        '구조 확정: 네이버가 AI팩토리 운영사(OpCo)를 100% 지분 연결·고객 매출 100% 인식·SPV에 컴퓨팅 비용(1MW당 $x) 지급. SPV는 브룩필드 최대 $9B 투자로 대주주(네이버 비연결·오프밸런스), 운영사는 필요시 소수 지분. 지분 [불일치] 4소스 판정 뒤집힘 — 260727 IR "거의 100%"가 맞았고 260615 "JV 50%+1주" 채택 폐기',
        'valuation ②: Phase1·증분 귀속률 50/10% → 100/100%(시나리오 공통). B 3.7조→15.1조. 레버 표 재실측(증분확률 70% +69% / MW 200억 +68% / OPM 30% +75% / ARC Bull +178%), 결론 개정 — B 주가 기여 +5~11%p 천장 → +43%p 격상, C(ARC)는 여전히 최대 스윙(+125%p)',
        'valuation ⑥: 자금 부담 로직 재정의 — 구 "CAPEX×에쿼티×OpCo 지분" 폐기, 신규 "네이버 SPV 소수 지분(미확정 가정, 기본 10%·0~49%)" 슬라이더로 분리(B 귀속률과 무관). 구 "네이버 $1B+전략적투자자 $1B→OpCo 에쿼티" 서술 폐기(엔비디아 $1B는 본체 유증)',
        'valuation ⑦: 자금조달·지배구조 SVG를 260803 공식 도식으로 교체(NVIDIA $1B→본체 유증 / NAVER 100%→운영사 / 운영사↔SPV 컴퓨팅 비용·파워 / Brookfield 최대 $9B→SPV 대주주). 리스크 체크 ④ "연결매출 착시" → "SPV 지분법 노출"로 교체. 이벤트 표에 260803 구조안 공개 행 추가',
        '유지: MW당 매출 150억(Base)·OPM 20%·EV/EBITDA 9배·확률 100/45%·A 앵커 35조·C(ARC) 전 파라미터·CRWV 앵커. 엔비디아 역할 축소 [불일치]는 미해소 유지(260803 도식에도 백스톱 부재)',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 SOTP에 옵션 구조 분해 추가 — 본업+B(실체 층)만 +10%, C(ARC)는 +11%p짜리 공짜 콜옵션',
      source: '자체 정리(레버 분석 후속)',
      changes: [
        'valuation: SOTP 요약에 「옵션 구조 분해」(동적) 신설 — C 제외 시 38.7조·24.3만원·+10%(본업 시장검증 + B 계약 임박의 실체 층) / C 4.05조는 옵션(+11%p, 확률 45% 가중)',
        '프레임 명문화: 현 시총 35.3조 = 본업 35.0 + 0.3조 → 시장은 B·C 7.7조의 약 4%만 반영. 다운사이드는 본업 앵커가 지지, B 실현만으로 +10%, C는 현재가에 공짜로 딸려오는 콜옵션(Bull 행사 시 +145%). "스윙은 C" 표현을 "C 베팅"이 아닌 "모니터링 우선순위"로 교정',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 ② 네오클라우드 심화 사다리 추가 — 현 구조는 이미 네오클(셸·GPU 임차형), 자산 소유 3계단마다 업사이드·자본 동반 상승',
      source: '모델 슬라이더 실측 · SKT 노트 마진 벤치 · CRWV 앵커 · 자체추정',
      changes: [
        'valuation ②: 「네오클라우드 심화 사다리」 표 신설 — ①현행 임차형 +21% / ②+SW스택(OPM30) +26% / ③+셸소유 ~+26~31% / ④+GPU소유(OPM40) ~+31% / 참고상한 CRWV 완전체 69.2조(이론치). 개념 교정: 현 구조는 콜로가 아니라 부동산만 임차한 네오클라우드(GPUaaS)',
        '핵심 명문화: 업사이드↑ = 자본 기하급수↑(GPU 520억/MW). 현 구조의 낮은 업사이드는 자본을 안 대는 선택의 가격. IR "네오클 전환 2028년 이후"가 갈림길 — 자본 투입 여부가 B 리레이팅 트리거',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 — 글로벌 PSP 커버리지(260723)로 가정 교차검증: 셸 150억/MW 삼중 검증·비용 스택 분해 최초 확보 (수치 변경 없음)',
      source: '글로벌 IB PSP(전 비트코인 마이너 AI DC 전환) 커버리지 260723 · 자체 정리',
      changes: [
        '검증 통과 4건: 셸 구축비 150억/MW(딜 실측 $10~12/W=150~180억, 각 세종 163억과 삼중 정합) · 증분 확률 45%(미계약 파이프라인 벤치 50%) · B raw $18/W(딜 가치창출 $15~19/W와 정합) · 초과수요 테제 일치',
        'valuation ⑥: 셸 단가 근거를 자체추정 → 삼중 검증으로 승격. ② B 로직: 비용 스택 분해 최초 확보 — MW당 120억 = 콜로 셸 임차 28~36억($1.86~2.37/W/yr 실측) + GPU 리스·운영 85~90억, 마진 20% 가정의 하부 구조 검증',
        'Phase1 확률 Base 100% 유지(사용자 결정). 참고 기록: 스트리트 벤치는 계약 임박 사이트도 Base 75% 적용 — Bear 65%가 완충',
        '결론 불변: Base SOTP 42.7조·26.8만원·+21%. 재점검의 효과는 수치가 아니라 가정 방어력 — 세종 자체 구축 시나리오(6.6조·FCF 55%)와 B 마진 20%가 외부 실측 근거 획득',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 ② 1GW 수취액·레버 분석 추가 — 연 귀속 0.54조(매출의 3.6%), 스윙은 B가 아니라 C(ARC)',
      source: '모델 슬라이더 민감도 실측 · 자체추정',
      changes: [
        'valuation ②: 「1GW 수취액·레버 분석」 블록 신설 — 투입 대비 수익률(출자 2.85조→연 0.54조 = 에쿼티 ~19%/년, 유증 상쇄 실질 1.35조 기준 ~40%/년) + 레버 4종 실측 표(증분지분 50% 시 +32% / MW 200억 +24% / OPM 30% +26% / ARC Bull +145%)',
        '결론 명문화: B(GPU 임대)는 지분 협상을 이겨도 주가 기여 +5~11%p 천장. 유일하게 지분 희석 없는 C(ARC)가 최대 스윙(+124%p). 1GW의 전략적 의미 = ARC가 올라탈 인프라를 남의 돈 ~97%로 확보. 투자 논거 무게중심은 수주공시보다 ARC 외부고객 트랙션',
        'valuation ③: ARC desc에 "지분 희석 없는 100% 네이버 몫 — SOTP 최대 스윙 레이어" 명시. 미반영 상방 2건(1GW 초과 글로벌 확장·학습 캐파 내재화) 기록',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 A를 시장가치 앵커 35.0조로 하향 — 5-Part 이론가 45.54조는 참고로 강등 → Base SOTP 53.3조→42.7조(26.8만원, +21%)',
      source: '사용자 지시 · AIDC 부각 전 본업 시총(~35조) 앵커 · 자체추정',
      changes: [
        'valuation ①: 「본업 밸류 A — 시장가치 앵커」 슬라이더 신설(기본 35.0조, 30~55조). A 채택값 = 앵커, 5-Part 합계(45.54조)는 이론가 참고로 병기(−23% 할인 = 리레이팅 리스크·컨글로머릿 할인). 5-Part 슬라이더·AIDC 분리 로직·파이낸셜 각주는 구성 근거로 전부 유지',
        '결과: Base SOTP 53.3조→42.7조(+51%→+21%), 적정주가 33.4만→26.8만원. Bear 36.3조(22.8만원, +3%) · Bull 94.5조(59.3만원, +168%)',
        '참고: A를 5-Part 이론가(45.54조)로 되돌리면 Base 53.3조·33.4만원 — 리포트 TP 33만원과 수렴하는 케이스는 참고 시나리오로 보존(슬라이더 조절)',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 ⑦ 돈 흐름·장소 구분 정정 — 엔비디아는 순수취 +$8B(내주는 쪽 아님) · 세종 ≠ Phase1 200MW(콜로 임차)',
      source: '260727 IR 통화 Q10·11·13·21 · 260727 공시(유증·기재정정) · 자체 정리',
      changes: [
        'valuation ⑦: 「돈 흐름 — 누가 내고 누가 받나」 신설 — 브룩필드 $9B→SPV→GPU 대금→엔비디아 수취 / 엔비디아 $1B→네이버 유증(공사비 아닌 지분 매입대금) / 네이버·전략투자자 각 $1B→OpCo 에쿼티 / 운영기 고객→OpCo→SPV→대주단. 정산 시 엔비디아 순수취 +$8B — 공시 정정("GPU 공급의 주체"로 축소)·서큘러 딜 구조와 정합',
        'valuation ⑦: 「장소 구분 — 세종 ≠ 200MW」 신설 — Phase1 200MW는 타사 콜로 임차(사업자·지역 비공개, 셸·전력 콜로 부담), 세종은 증분 구간 2029~30 자체 증설분(로드맵 200~300MW). 공시 "각 세종 첫 거점"은 사업 거점 서술',
        'valuation ⑥: 자체 구축 시나리오에 "Phase1 200MW 무관 — 세종은 증분 구간" 명시',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 ⑥ 자금부담 섹션 확장 — 자금 사다리·에쿼티 해설·손익 귀속 흐름·리스크 체크 4·자체 구축 슬라이더 (기본값 결과 불변)',
      source: '260615 설명회 구조 · 각 세종 1차 투자(6,500억/40MW) · 자체추정',
      changes: [
        'valuation ⑥: 자금 사다리(동적) 신설 — 1GW 총 CAPEX → 부채·PF 80% → 에쿼티 20% → 네이버 출자로 좁아지는 구조 시각화 + 연간 부담 vs FCF 게이지. 반론("FCF 2조로 82조를 어떻게") 대응용: 질문을 연 부담액으로 전환',
        'valuation ⑥: 「지분 10%의 의미」 해설 — 지분율은 에쿼티에 대한 비율(부채는 소유권 없음). 에쿼티 비율 20/40/100% → 네이버 1.35/2.70/6.75조 사다리. Phase1은 50%×20%=총액 10%라 두 개념이 우연히 일치했음을 명시',
        'valuation ②: 1GW 풀가동 연간 손익 귀속 흐름(동적) — 매출 15조 − 리스료·비용 12조 = EBITDA 3조 → 네이버 귀속 0.54조(Phase1×50%+증분×10%). 연결/지분법 회계 표시 착시 경고(증분 매출 미표시·Phase1 전액 표시)',
        'valuation ⑦: 자금구조 리스크 체크 4 — ①임차계약=사실상 신용보강 ②파트너 에쿼티 90% 미확정 ③엔비디아 이중지위(서큘러 딜) ④연결매출 착시',
        'valuation ⑥: 자체 구축 슬라이더 2종 신설 — 자체 MW(0~600, 기본 0)·셸 단가(80~250억/MW, 기본 150=각 세종 1차 163억 정합). 켜면 총부담·연간·FCF%에 반영(세종 250MW 시 6.6조·FCF 55%). 기본 0이라 기존 결과(출자 2.85조·FCF 24%) 불변. 감가상각→A 침식은 note만(자동 연동 안 함)',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 SOTP 가정 갱신 — Phase1 확률 100%(Base·Bull) · 기존 클라우드 PSR 4.5x→세후이익×PER 20배 · 파이낸셜 두나무 교환지연 각주 · 260615 자금구조 SVG 도식 삽입 → Base SOTP 54.7조→53.3조(33.4만원)',
      source: '사용자 가정 지시 · 증권사 리포트 2건(260710·260716) · 260615 신사업 설명회 도식 · 자체추정',
      changes: [
        'valuation ②: Phase1 실현 확률 Base 80%→100%, Bull 95%→100%(Base가 Bull을 초과하는 역전 방지 동반 상향, Bear 65% 유지). 근거[자체추정]: 전략적투자자·200MW 고객사 모두 엔트로픽으로 강추정 — 260615 "엔트로픽·구글·xAI 계약 논의" + 260716 리포트 "단일 고객 200MW+, 미국 빅테크 추정". 반증 조건: 수주공시 고객사명',
        'valuation ①(4): 기존 클라우드 평가를 PSR 4.5x → (매출−AIDC 1,050) × OPM 15%(증권사 신규 클라우드 전망 준용) × (1−세율 24%) × PER 20배로 전환 = 1,997.3십억. AIDC는 B 레이어 EV/EBITDA 9배 유지. A 합계 47,481.8→45,537.1십억(45.54조)',
        'valuation ①(2): 파이낸셜 각주 추가 — 두나무 주식 교환 12/31로 지연 중(260710 리포트), 교환 무산·재협상 시 4,936십억 평가 하향 리스크',
        'valuation ⑦: 260615 설명회 자금조달·지배구조 SVG 도식 삽입(네이버 $1B + 전략적투자자 $1B → JV(OpCo) 50%+1주 / FI 80% → SPB(GPU 자산) / GPU 리스 / 컴퓨트 판매 → 고객. 엔트로픽 라벨은 자체추정 표기)',
        '결과: Base SOTP 54.7조→53.3조(+55%→+51%), 적정주가 34.3만→33.4만원 — 리포트 목표주가 33만원과 수렴. Bear 46.8조(29.4만원) · Bull 105.0조(65.9만원)',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 SOTP 정정 — 리포트 엔터프라이즈 2027E 1,926십억에 AIDC 포함 확인 → 혼입 차감 기본 1,050십억 ON, A 52.21조→47.48조, Base SOTP 59.4조→54.7조(34.3만원)',
      source: '증권사 리포트 2건(260710·260716) 부문별 전망 테이블 · 자체추정',
      changes: [
        '판정 근거: 엔터프라이즈 실적 2025 564.2십억·2026F ~655십억. AIDC 미반영 추정 2027F 784.7(organic +17%) vs AIDC 반영 추정 2,058.3. 리포트 1,926은 organic으로 도달 불가(+194%) → AIDC ~1.1조 포함 확실',
        '기존 "미포함 판단"의 오류 정정: "포함 시 기존 클라우드 0.88조로 반토막 역성장" 논거는 2025 기존 클라우드를 ~1.7조로 잘못 가정한 것(실제 0.56조). 1,926−1,050=876십억은 2026F 대비 +34%로 정상 성장',
        'valuation ①: 혼입 차감 슬라이더 기본값 0→1,050(본 모델 2027 AIDC ≈ 70MW×150억, 3개 시나리오 공통). (4) 8,667→3,942십억, A 합계 52,206.8→47,481.8십억. 차감 0(리포트 원값)이 참고 시나리오로 반전',
        '해석 전환: 리포트 목표주가 33만원 = 본업 + AIDC(P/S 4.5x 전액). 본 모델은 AIDC를 B 레이어(EBITDA×9배×확률 80%×지분 50% = 유효 ~0.7x)로 분리해 약 6배 보수적으로 평가',
        'MW당 매출 교차검증 추가: 260716 리포트 신규 클라우드 2030E 12.44조 ÷ 유효 ~630MW ≈ 197억/MW → Bull 200억을 지지하는 증권사 독립 추정(기존 "상단 지지는 회사 제시치뿐" 서술 보강). OPM 15% 전망은 Bear 마진과 일치',
        '결과: Base SOTP 59.4조→54.7조(+68%→+55%), 적정주가 37.3만→34.3만원. Bear 48.8조(30.6만원) · Bull 106.6조(66.9만원)',
      ],
    },
    {
      date: '2026-07-28',
      title: '네이버 SOTP 재구성 — A를 본업 5-Part SOTP 52.19조로 확장 + B에 OpCo 지분율(Phase1 50%+1주 / 증분 10%) 적용 → Base SOTP 64.9조→59.4조, 적정주가 40.7만→37.3만원',
      source: '260615 네이버 AI 팩토리 신사업 설명회 · 260727 네이버 IR 통화 · 260727 DART 공시 3건 · 리포트 SOTP 표 · 자체추정',
      changes: [
        'valuation ①: 「2026E 지배주주순이익 × P/E」 → 본업 5-Part SOTP로 전면 교체. (1)플랫폼 8,042.3십억×OPM 35%×(1−세율 24%)×P/E 16.0배=34,228.0 + (2)파이낸셜 4,936.0×69.0%=3,405.8 + (3)웹툰 1,860.0×63.3%×(1−할인 40%)=706.4 + (4)엔터프라이즈 1,926.0×P/S 4.5배=8,667.0 + (5)LY 26,788.5×64.7%×50.0%×(1−할인 40%)=5,199.6 → A 합계 52,206.8십억. 지분율·할인율은 상수 고정, 부문별 스윙 팩터만 슬라이더',
        'valuation ①: 엔터프라이즈 부문을 ①기존 클라우드 ②AIDC ③ARC로 3분해 — A(4)는 ①만 반영하고 ②는 B 레이어·③은 C 레이어에서 별도 평가(레이어 분리로 중복 없음). 2027E 매출 1,926십억은 ①만의 추정치로 판단(AI 팩토리 ~1.05조 포함 시 기존 클라우드가 반토막 역성장이라 비현실적·ARC 매출 미미). ②③ 혼입 대비 「AIDC·ARC 혼입 차감」 슬라이더 신설(기본 0, 1.05조 차감 시 Base 59.4조→54.6조)',
        'valuation ①: (1)플랫폼 34.2조는 AIDC 부각 전 본업 시장가치 ~35조와 사실상 일치하는 리레이팅 없는 앵커. A는 3개 시나리오 공통 고정이고 스윙은 B·C에서만 발생',
        'valuation ②: 네이버 OpCo 지분 슬라이더 2종 신설(Phase1 50% · 증분 10%) — 260615 설명회 도식(네이버 $1B + 전략적투자자 $1B + SPV 외부조달 $8B, JV=OpCo 50%+1주) 기준. B = 확률가중가치 × 구간 지분율',
        'valuation ⑥: 「네이버 직접 출자 비중」 → 「OpCo 에쿼티 비중(20%)」으로 개편하고 Phase1 CAPEX를 $10B 고정(총 CAPEX 증가분은 증분 구간에만 배분). 1GW CAPEX 기본값 $45B→$55B(260615 "1GW까지 $50~60B"), 시나리오 Bear $60B/Base $55B/Bull $50B',
        'valuation: OpCo 지분 [불일치] 3개 소스(260615 50%+ / 260703 비연결 / 260727 거의 100%) 병기하고 260615 채택 근거 명시. MW당 매출 문단에 260615 xAI 3배 단가 논의를 상단 지지 소스로 병기(급매 프리미엄·논의 단계라 Bull 근거는 IR 제시치 유지)',
        '결과: Base SOTP 64.9조→59.4조(+84%→+68%), 적정주가 40.7만원→37.3만원. Bear 38.1조→53.5조(33.6만원) · Bull 168.2조→111.3조(69.9만원). 1GW 출자 누계 6.7조→2.8조(FCF 대비 56%→23%)',
        '환율 가정 1,480.9 → 1,500원/$로 갱신. 공시 원문이 "총 인수대금 $1.0B 고정 · 최종 발행주식수는 납입일 4영업일 전 시장평균환율로 확정"이라 명시하므로 유증 원화액(1.4809→1.50조)·신주수(7,241,564→7,334,963주)·발행주식총수(159,318→159,411천주)도 함께 갱신. 웹툰 시총도 $1.24B×1,500=1,860.0십억으로 재환산(689.0→706.4십억). CoreWeave 앵커 시총/MW 683→692억, EV/MW 1,256→1,272억. 공시 원문 인용 수치(1조 4,809억·7,241,564주)는 ⑦ 섹션에 잠정치로 병기 보존',
        '참고: 리포트 목표주가 33만원은 본업 5-Part만 반영한 값(156,852천주 기준 적정주가 332,752원). 본 모델은 여기에 B+C 7.18조를 더하고 유증 반영 159,411천주를 적용해 37.3만원 — 차액 약 4.5만원이 Physical AI 프리미엄',
      ],
    },
    {
      date: '2026-07-23',
      title: 'Optimus 4 계획 반영(2Q26 컨콜) — Austin 생산·연 1,000만대 aspirational·PCB 내재화 · Fremont 1세대 라인 연내 생산(초기 물량 Optimus Academy용)',
      source: 'Tesla 2Q26 Earnings Call(26.07.22) · TSLA 2Q26 Earnings Call 노션 노트',
      changes: [
        'data.js: radarOEM.optimus note — Gen3 지침 뒤에 Gen4(Optimus 4) Austin 연 1,000만대 aspirational·PCB 내재화 추가 (components RADAR_OEM은 data.js 정본 참조라 자동 반영)',
        'components: ASP표 출처 주석에 Gen4 계획 병기',
      ],
    },
    {
      date: '2026-07-14',
      title: '휴머노이드 해부(anatomy.html) §11 "국내 연구 지도 — 로봇의 몸(KAIST)" 신설 — 뇌 편중 논지 + 감각·손·다리 부위별 KAIST 연구 매핑',
      source: 'KAIST',
      changes: [
        'anatomy: §11 신규 섹션 — 매핑 테이블 5행(감각=AMCW 코엑셜 라이다·청각지능 / 손-근육=SEA·CRSEA / 손-피부=로봇피부 임피던스+음향토모 / 손-햅틱=유전탄성체 패치 / 다리=하운드·MOR)',
        'anatomy: §11 심화 4블록(라이다 멀티패스·SEA·피부 2경로·MOR sim-to-real) + 해부 §02·§05·§06·§09 상호링크 · 정적 HTML(JS 의존 없음)',
      ],
    },
    {
      date: '2026-07-12',
      title: '휴머노이드 해부 탭(anatomy.html) 신설 — iFixit식 분해 리포트 10개 섹션·인터랙티브 위젯 6종·밸류체인 실전사례 3사',
      source: 'G1 Teardown Full KR · Optimus Gen3 열관리 스토리라인 · 260709 네오오토/한라캐스트 · 260625 우림 노트',
      changes: [
        'anatomy: 신규 탭 — 인트로 전신 열지도·액추에이터·감속기 3종·선형 스크류·손(텐덤)·다리 RSU·열관리·전력(DC버스)·센서·조립양산 10개 섹션',
        'anatomy: 위젯 6종 — 이미지 핫스팟·전신 열지도(열병목 오버레이)·감속비 슬라이더·I²R 발열 시뮬·텐덤vs다이렉트 커튼·열 인지 애니메이션',
        'data.js: anatomyData 블록 신설(핫스팟 좌표·위젯 파라미터·NEO 손 스펙·노션 3사 인용 수치)',
        'nav: 전 페이지 "부품 기술" 뒤 "휴머노이드 해부" 링크 추가 · components 열관리 섹션 id=thermal 앵커 추가(상호 링크)',
      ],
    },
    {
      date: '2026-07-12',
      title: 'Atlas 감속기 표기 유성 QDD 통일 — 누락 사본 4곳 동기화(data.js oemSpecs·radarOEM · components.html RADAR_OEM · technology.html 비교표)',
      source: 'JPM 2026 모비스 회전형 액추에이터 31개 · 260709 네오오토 그룹미팅 · 260625 우림피티에스 컨콜',
      changes: [
        'data.js: oemSpecs.atlas 관절 감속기 유형 사이클로이드(발목 하모닉) → 전 바디관절 유성(손목·손 하모닉 유지) — components.html OEM_SPECS.atlas와 완전 동기화',
        'data.js: radarOEM.atlas gear 사이클로이드 → 유성 QDD',
        'components: RADAR_OEM.atlas gear 사이클로이드 → 유성 QDD · note RMAC "2026 여름 개소" → "2026년 8월 개소" 통일',
        'technology: 부품 구성 비교표 Atlas 감속기 "24 하모닉20+RV4" → "31 유성 QDD" · 감속기 단가 $350~800에 "유성 $55~230" 병기',
      ],
    },
    {
      date: '2026-07-10',
      title: 'Optimus Gen3 양산 전환(6월말 설계승인 · 9월 주1,000대 공급사 지침) · 열관리 아키텍처 갱신(구조체 방열·열 인지 제어) · 부위별 열병목 판단표 신설',
      source: '공급망 보도 · Gen3 열관리 분석노트(26.07.10) · 자체추정',
      changes: [
        'components: Gen3 양산 전환 콜아웃 — 26.6말 임원회의 설계승인(R&D→양산), 조달 지침 9월 주1,000대→연말 주2,000~2,500대, 8월분 주문 기발부 · "연 10만대"는 공급사 추산치(공식목표 아님) 경고 병기',
        'components: 옵티머스 열 아키텍처를 "공냉 기저+수냉(미세유로)" → "구조체 방열(하우징→TIM→프레임→히트파이프·vapor chamber)+열 인지 AI 제어(작업 스케줄링·부하 분산)"로 교체 · BOM 열관리 세부내역(수랭→TIM·히트파이프 등) 동기화',
        'components: Gen3 부위별 열병목 판단표(손/전완 9/10 · 무릎/엉덩이/어깨 8/10 · 인버터 7/10 등 6개 부위) + 열팽창-정밀도 콜아웃(Al 100mm·30°C 상승→~70µm ≈ 손끝 정밀도 목표 80µm 동일 오더) 신설',
        'components: RADAR_OEM·ASP표 Optimus 노트 "V3 26H2 양산 예정" → "Gen3 26.6말 설계승인·9월 주1,000대 지침" 갱신',
      ],
    },
    {
      date: '2026-07-08',
      title: '출하량 실적·전망 갱신(각사 발표 기준) · RMAC 시점 통일(2026년 8월) · 모비스 액추에이터 31개 수주 확정 · 오토에버 ROP/RDP 역할 확정 · 스마트글래스·VLA 3세대 구조론 신설 · 시총 5종목 갱신(26.07.08 종가) · 이벤트 캘린더 보강',
      source: '언론종합 · 각사 IR·공시 · DART',
      changes: [
        'data.js·index·competition: shipments2025/competitionShipments 각사 발표 기준으로 교체(Unitree 4,200→5,500 등) · 2025 합계 13,368→14,768대',
        'data.js·technology·kr_valuechain: RMAC "2026 여름/3Q26" 표기를 "2026년 8월"로 통일',
        'kr_valuechain·valuation: 현대모비스 회전형 액추에이터 31개 단독 벤더 수주 확정 + 그리퍼 BD 공동개발 · 현대오토에버 ROP+RDP 역할 확정 · 에스비비테크 26.05.18 공시(12.07억원) · 에스피지 SDD 6→20기종',
        'technology: 스마트글래스·1인칭 데이터 서브섹션 신설(가설 단계 단서 병기) · VLA 3세대 구조론(외란 대응 기준, 기존 계보 분류와 병기) · 데이터 수집비용 시계열 $136→$118/h(1Q26)',
        'kr_valuechain·valuation: 시가총액 5종목 갱신(현대차 94.7005조·현대모비스 44.3229조·에스피지 1.4681조·에스비비테크 0.2222조·네오오토 0.1455조, 26.07.08 종가)',
        'index(휴머노이드): 5번째 시나리오 "노동인구 침투율 Bottom-up" 추가(2035년 263.5만대, 2050년 3,248만대)',
        'components·framework·physical_ai: BOM 대분류 5계층 프레임 병기(구동계52/감지21/구조소재12/연산9/전력6%) · Dexterous Hand 시장전망·가격표 · 열관리 정량치 · NdFeB 원재료비중 · 미중 정책 타임라인 · 난이도별 에피소드표',
      ],
    },
    {
      date: '2026-06-30',
      title: '로봇 두뇌 SW 계보(RT-1/RT-2·Dual System·World Model)·NVIDIA GR00T 레퍼런스 휴머노이드·정부 3M 전략·기업 정량·ASP 풀 중복합산 경고',
      source: '자체정리 [자체추정] · 산업부 3대 메가프로젝트 국민보고회(2026.06.29) · 중국전자학회 T/CIE 298 · Google RT 논문 · IDC/OMDIA · SMM · 각사 IR(원데이터)',
      changes: [
        'data.js: 용어사전 신규 5종(RT-1·RT-2·T/CIE 298 지능등급·3M 전략·JEPA) · AI Factory Energy 레이어에 2031~ 전력 병목 주석 [자체추정]',
        'technology: 두뇌 진화 계보(룰베이스→SayCan→RT-1→RT-2→Dual System) · Figure Helix 02 주파수 3계층(S2 7-9Hz/S1 200Hz/S0 1kHz) · World Model 심화(1X WM 5초동작에 12초연산·Agibot GE-Sim=Cosmos backbone·VLA 한계+왕싱싱·美中 분기표)',
        'physical_ai: 로봇 학습데이터 3유형 피라미드(실제/합성/웹·Sim2real gap)+정부 합성데이터 국책투자 연결 · 中 휴머노이드 지능등급 L1-L5(T/CIE 298, 현재 L3→L4)+로봇 3계층',
        'components: ⚠ 풀 중복합산 경고(액추 56%≈$14k 단일풀, 수직합산 금지) · BOM 앵커 $25k@scale(현 $80-120k)·카테고리 배분 · Sharpa 5지 핸드 44DoF · NdFeB 자석 대당 $150-300 [자체추정]',
        'competition: HDS 230만 vs Leaderdrive 60만→160만(27)·옵티머스向 벤더 미정[미확인] · 실증 트래커 6사(Figure/1X/Agility/Leju/EngineAI/Agibot) · GR00T 레퍼런스+Fanuc·Galbot · 기업가치표(Figure $39B/1X $10B/Agility $3.1B/中 비상장) · 2025 출하량은 기존 시뮬레이터값(Unitree 4,200) 유지',
        'company_tam: 롤러스크류 병목(100만대↔1,500-2,000만개) · BOM 앵커 정합 주석 · GR00T 레퍼런스 핸드 75DoF',
        'framework: 정부 3M 전략 카드(점유율 1%→20%·새만금·선제구매) · 5대 물리병목↔3대 취약부품 매핑 · 메가투자 3,550조·2031~ 전력 병목',
        'us_valuechain: 카테고리 적합성·대당 ASP 추정표 22사(적합/부분/의문)+풀 중복합산 경고+캐비엇 [자체추정]',
        'kr_valuechain: 정부 3M 수혜 구조 맥락 박스(개별 종목 판단은 사용자 위임·목표가 미기재)',
        'valuation: 로보티즈 정책 모멘텀 정성 코멘트(목표주가·투자의견 미기재, 투자판단 사용자 위임)',
        'index: Per-Robot BOM Editor를 $25k 앵커에 정합 — 센서 $3,750(15%)·컴퓨트 $2,250(9%)·구조 $2,500(10%)·조립통합 $1,985 신규 추가 → 총 $25,001·액추 56.9%',
        '전탭: 기존 본문 해외 브로커 리서치명 삭제 — Goldman Sachs·China Post Securities 제거(JPM 컨퍼런스=발표 행사·McKinsey=컨설팅펌은 유지)',
      ],
    },
    {
      date: '2026-06-19',
      title: '보스턴다이내믹스 100% 완전 자회사화 — 소뱅 풋옵션 행사·현대차 9.65% 인수 · RAI 인스티튜트 소뱅 매각',
      source: '언론 종합(2026.06.19) / 일부 자체추정 [자체추정]',
      changes: [
        'kr_valuechain: BD 지배구조 정정 — 소뱅 풋옵션 행사(시한 6/20)→현대차그룹 3.25억$(약 5천억) 전량 인수→100% 완전자회사(6/22 임시이사회 의결). 기존 "풋옵션 행사 가능성 낮음·콜옵션 행사 예상"[자체추정] → 사실 정정',
        'kr_valuechain: 풋/콜 타임라인 갱신 — 풋옵션 ✔행사 / 콜옵션 행사 불요(풋옵션 경로로 직접 100% 도달) · 소뱅 9.9%→9.65% 인수 표기',
        'kr_valuechain: RAI Institute 소뱅 매각(~1억$) 신규 — 마크 레이버트 2022 설립·현대/기아/모비스 4.24억$ 출자, BD↔RAI 역할 재편(패키지 딜)',
        'kr_valuechain: 빅테크 진입 시나리오 재구성 — 소뱅 재매각 경로 소멸 → 삼성 3자배정 유증 / 정의선 회장 지분 직접 매입(윈윈) → IPO fair price, 2027~28 현대차-삼성-구글 동맹',
        'kr_valuechain: BD 환산밸류 ~5조(풋옵션가 3.25억$/9.65%) — 현재가치比 낮음 주석',
        'valuation: HMG 귀속 토글 갱신 — 소뱅 인수 완료로 디폴트 100%(완전자회사), 콜옵션 시나리오 → Pre-IPO SI 유치(희석) 재정의',
        'data.js·technology: 풋/콜옵션 용어사전·모비스 타임라인 카드 동기화',
      ],
    },
    {
      date: '2026-06-16',
      title: 'components 조인트맵 유성 정정(06-09 누락분) · 손/그리퍼 2시나리오 병기 · 로봇 열관리 공냉식 · 액추에이터 정량/수주단계/삼현 보강',
      source: '현대모비스 Corp Day(2026.05.28) · 각사 IR · 언론 종합 / 자체정리 [자체추정]',
      changes: [
        'components: Atlas 조인트맵(OEM_SPECS.atlas) 유성 일원화 — 목·어깨·팔·허리·엉덩이·무릎·발목 사이클로이드/하모닉 → 유성(바디 유성 2종·모비스 내재화), 손목·손은 하모닉 유지 · 감속기 3종 박스 채택처 정정(06-09 정정이 §1.2 표에만 반영됐던 누락분 보완)',
        'components·valuation: 손/그리퍼 감속기 2개 시나리오 병기 — A) 하모닉(에스비비 노출) / B) 볼·리드 스크루(하모닉 노출 0), 둘 다 미공개 추정',
        'components: 로봇 열관리 공냉식 섹션 신설 — 전기차(수냉) vs 로봇(공냉) · 아틀라스 vs 옵티머스 아키텍처 · 액추에이터=열관리 부품사(DLC·TIM·GaN·PCM)',
        'valuation ②: Atlas 원가 BOM(회전형 액추에이터 31개×$561) + 현대모비스 아틀라스向 매출추정(2027 6,170억→2030 1.36조·납품 60%) 표 추가 [자체추정]',
        'kr_valuechain·technology: 삼현(437730) 종목카드 추가(네오오토 최근접 comp·Proto 수주) + 로봇 액추에이터 수주 4단계(Prospect→Access→Spec-in→수주확정) 사다리 + 만도·모비스 감속기 M&A·JV 내재화 벽 주석',
        'framework: 부품 수 비교(내연 3만/EV 1.2~1.5만/로봇 5천~1만)·로봇 단가 하락 경로($5만→$3만) 추가',
      ],
    },
    {
      date: '2026-06-16',
      title: '삼성전자·구글 BD 지분 투자 동향 · 풋/콜옵션 타임라인 상세화 · BD 유증밸류 추이',
      source: '언론 종합(2026.06.16) · BD·현대글로비스 공시 · 채널체크 / [자체추정]',
      changes: [
        'kr_valuechain: 빅테크 BD 지분 투자 동향 신규 섹션 — 구글(2025년 말 타진→현대차 거절) · 삼성전자(M&A 조직 검토 중)',
        'kr_valuechain: 풋/콜옵션 2단 타임라인 상세화 — 풋옵션(2021.6.21 발행, 행사 6~7월) + 콜옵션(2025.8.6 신규 체결, 행사 7~8월)',
        'kr_valuechain: BD 유증밸류 추이 바차트 — 2Q21 1.42조 → 3Q22 1.82조 → 2Q23 1.89조 → 1H24 2.70조 → 3Q25 3.57조',
        'kr_valuechain: 진입 시나리오 3가지(소뱅 매입·3자배정 유증·정의선 지분 매입) + 2027~2028 HMG-삼성-구글 동맹 시나리오',
        'valuation: HMG 귀속 비율 시나리오 토글 추가 — 현행 90.1% / 콜옵션 행사 100% / SI 투자 유치 ~90%',
        'technology: 2Q26 이벤트 패널 — 풋/콜 2단 구조·삼성전자·구글 SI 투자 가능성 반영',
        'data.js: 콜옵션 용어사전 추가 · 풋옵션 설명 상세화(행사기간·채무불이행 부담금)',
      ],
    },
    {
      date: '2026-06-15',
      title: '로보티즈 260612 탐방 반영 — 실적·밸류·2030E 시나리오 + Sim2Real 리스크',
      source: '로보티즈 260612 현장탐방(robotis_note.html 팀 공유 노트) · 회사 공시(한경에이셀 집계) · 자체추정',
      changes: [
        'company_tam: 로보티즈 실적·2030E TAM 카드 신규 — 2025 매출 389억(+30%·흑전)·순현금 2,284억 + 2030E 보수/기본/낙관(0.44/1.25/2.64조, 자체추정)',
        'valuation: 로보티즈 밸류에이션 카드 신규 — Trailing PER~900x·PBR15.4 + 현시총÷2030E 순익 ~26배(기본 OPM18% 가정)',
        'technology: STM×NVIDIA(2026.03.16) Sim2Real 상용화 = 로보티즈 액추에이터별 Sim2Real 희소 해자 약화 옐로플래그 추가',
        'kr_valuechain: 로보티즈 감속기 표기 정정 — 유성 → 사이클로이드(DYD)·유성 QDD 하이브리드 / 우즈벡 26.4Q 가동 / 시총 5.94→4.84조',
        '확정 수치: 우즈벡 2026 4Q 가동 · 데이터 비중 궁극 50% · 올해 51만대/잔고 40만 · 합산 1.5조 목표 2030년',
        'competition: 로보티즈 액추에이터 역량 매트릭스(vs Unitree·MyActuator·mjbots) + 한국 부품사(만도·모비스·LG전자·LG이노텍·삼성전기) 진입역량 표 추가',
        'components: Dexterous Hand 원가·내구 비교(로보티즈 800만원·핑거 18만원 교체 vs 텐던 통째 교체, 글로벌 $65k/$16.5k/$5.5k) + 부위별 액추에이터 방식 표 추가',
        '26Q1 검증: 영업손실 -118.4억은 자기주식 보상 117.8억(일회성·판관비) 거의 전부 — 영업 훼손 아님(언론종합)',
      ],
    },
    {
      date: '2026-06-09',
      title: 'Atlas 감속기 = 유성 2종(모비스 내재화) 정정 · 네오오토 기술력 재기술 · 밸류에이션 ③ 재설계',
      source: '현대모비스 Corp Day(2026.05.28) · 현대차 Corp Day(2026.05.27) · 기아 NDR · 네오오토 사업보고서(2026.03.19)·분기보고서(2026.05.15)·언론종합 / 자체정리',
      changes: [
        'valuation·components: Atlas 바디 액추에이터 = 유성(planetary) 2종(토크 차이)·모비스 기어 내재화로 정정 — 기존 하모닉+사이클로이드 전제 폐기(손/그리퍼는 별도·미공개)',
        'valuation ③ 재설계: 2층 구조(바디 유성 모비스 내재화 + 한국 외부사) — 네오오토 유성 부분품(모비스 외주) · 에스비비 손그리퍼 하모닉(미공개) · 에스피지 Atlas 미채택(타로봇)',
        'valuation ②: 대당 액추에이터 31개(손가락 제외) 정정 · 액추에이터=Atlas 원가 ~60%·ASP 서비스 포함가 주석',
        'kr_valuechain·technology·components: 네오오토 정정 — "로봇용 하모닉 한계 극복 특허"(공시 미확인) 삭제 → 유성기어 EV 2단변속기 IP·美특허·모비스 인휠감속기 협업·로봇팔 관절 소형감속기·AMR 구동모듈·로봇부품 정관추가(26.3)·가동률 84%',
        'kr_valuechain·valuation: 네오오토 예산 제4공장(2026.6 준공·CAPA 940억·기어가공 7,452㎡·로봇 액추에이터 감속기 정밀부품 생산거점) + 생산거점 국내 단일/북미 현대트랜시스 경유 간접공급(자체 해외공장 없음)',
      ],
    },
    {
      date: '2026-06-04',
      title: '현대차·NVIDIA AI 기술센터 새만금 · 젠슨 황 방한 일정 확정 · 빅테크 RMAC 지분 투자 가능성',
      source: '언론 종합 · 각사 공시 · 자체정리',
      changes: [
        'technology: 이벤트 캘린더 6월 초 업데이트 — 6/4 방한→6/5 성수동 제2의 깐부회동(정의선·최태원·구광모·이해진)→6/8 양재·LG·네이버',
        'technology: HMG 전략에 새만금 AI 거점(9조원 · L1+L3+L5a 물리 통합) + 빅테크 RMAC 지분 투자 가능성 [미확인]',
        'kr_valuechain: BD 밸류에이션 시뮬레이터에 빅테크 지분 투자 촉매 주석',
      ],
    },
    {
      date: '2026-06-08',
      title: 'Naver IR 교차검증 — NVIDIA vs Google 풀스택 전쟁 · Physical AI 데이터 지형 · 레이어 간 부가가치 경쟁',
      source: 'Naver IR (2026.06.08) / 자체정리',
      changes: [
        'data.js: Layer 3 kr 업데이트 — 네이버클라우드 AI 팩토리 200MW→1GW 스케일 반영',
        'data.js: Layer 4 kr 업데이트 — 네이버 (하이퍼클로바X · Nemotron LLM 연합)',
        'competition: NVIDIA vs Google 풀스택 전쟁 카드 신설 — 5개 레이어 양방향 침투 + 연합군 전략',
        'physical_ai: Physical AI 데이터 지형도 테이블 (Tesla·Google·Naver 보유 자산 비교)',
        'technology: 레이어 간 부가가치 경쟁 프레임 추가 — pricing power·수직통합·연합 전략',
      ],
    },
    {
      date: '2026-06-03',
      title: 'π0.7 데이터 전략 · L5 운영OS 분리(L5a/L5b) · VLA 한계·Demo Gap · 네오오토 종목등재',
      source: 'Physical Intelligence π0.7 논문 · 젠슨 황 스탠포드 강연 · NVIDIA · 네이버 IR / 자체정리',
      changes: [
        'technology: NVIDIA AI Factory 레이어를 L5a(시뮬·학습·배포=OSMO) / L5b(현장 운영OS=★네이버 ARC)로 분리 + 레이어별 한국 대응 기업 매핑 컬럼',
        'technology: VLA 구조적 한계 카드(카메라 비관측 물리량 7종) + Demo vs Reality Gap(데모 1회≠현장 매일, L5a→L5b 전환이 갭의 구조적 원인)',
        'technology: π0.7 카드 신설(π0→π0.6→π0.7) — 에피소드 메타데이터(실패도 라벨링)·계층형(하이레벨+월드모델 서브골+VLA)·언어 코칭으로 텔레오퍼레이션 대체',
        'technology: Q&A 18문항 — "데모 보면 곧 상용화 아니냐"(BD·Tesla·AGIBOT·Figure 현장 배치 실적 vs 데모)',
        'technology·kr_valuechain: 네오오토(212560) 종목카드 등재 — 현대차그룹 EV감속기 납품 트랙레코드 기반 BD 액추에이터 벤더 후보',
        'physical_ai: Action Representation 5유형 비교 + Sim-to-Real 실패 5대 원인 + π0.7 월드모델 실용 사례',
        'competition: 월드 모델 글로벌 6진영 비교(NVIDIA·Google·Meta·xAI·NC AI·네이버 서울WM)',
        'kr_valuechain: SHG(024410) 빈 항목 삭제 + 에스비비테크 상세카드 정합(8→10종목)',
        'components: AI 레이어 포함 풀스택 파이프라인(센서→VLA→제어→ROS→모터) 흐름도',
      ],
    },
    {
      date: '2026-06-03',
      title: '네이버 운영 OS 레이어 · 상용화 6조건 · 네오오토 등재 · 테슬라 100만대 반론',
      source: 'NVIDIA(Isaac Mega·OSMO) · 네이버 IR · NYT(2026.6.2) · 공시 · 언론 종합 / 자체정리',
      changes: [
        'framework: 상용화 5조건 → 6조건 (⑥ 운영·플릿 OS = 네이버 ARC, 한국 소버린)',
        'technology: "상용화 3조건과 운영 OS 레이어" 기술 섹션 신설(디지털트윈 2종·System1/2 브레인리스·플릿OS 한계 병기·QNX 자동차 스택 심화)',
        'technology: 한국 노출 매핑 표를 두뇌·모델 / 운영·플릿 OS(★네이버 ARC) 2행으로 분리',
        'technology: Domain Randomization 카드에 일반화 스케일바 + 메커니즘 설명 보강',
        'technology: 에스비비테크 종목카드(9종목) + Bear case PSR 25E/26E 31.3/42.2(Bloomberg) + 테슬라 100만대 반론 Q&A(NYT 19% rule 와플)',
        'kr_valuechain: 네이버 소버린 풀스택 상세화 + 네오오토(212560) 등재(EV감속기·우주로버 국책)',
        'competition: 한국 소버린 운영 OS 포지션 카드(네이버 vs Mega/OSMO vs InOrbit)',
        'components: 부위별 감속기 × 국내 벤더 매핑 표 신설(에스비비테크·에스피지·로보티즈·네오오토)',
        'physical_ai·company_tam: 액추에이터 % 출처·범위(40~60/66/34.5) 병기 주석',
      ],
    },
    {
      date: '2026-06-02',
      title: 'Atlas 버전 진화 타임라인 · 휴머노이드 풀 BOM · 현대모비스 BD Actuator 무상이관',
      source: 'Boston Dynamics · 현대모비스·BD 공시 / 일부 자체추정',
      changes: [
        'Part 7: Atlas 버전 진화 타임라인 추가 (1.0~New Electric, 유압→전기·28→56 DoF) — 출처 Boston Dynamics',
        'components: 풀스택 휴머노이드 풀 BOM($55~78K, 8개 카테고리, 액추에이터 34.5%) — G1 66%와 병기, 자체추정',
        'components: Body vs Hand Actuator 구분(65~70% vs 30~35%) 추가',
        'KR 밸류체인: 현대모비스 BD Body Actuator 무상이관(2026.5)·2028 35만개·Hand 이관·미국 세일즈 로드쇼 카탈리스트 반영',
      ],
    },
    {
      date: '2026-06-02',
      title: 'NVIDIA GR00T 레퍼런스 휴머노이드 · Jetson Thor 풀스펙 · DreamGen 반영',
      source: 'NVIDIA GTC Taipei 2026 (Computex)',
      changes: [
        'Part 7 양산 타임라인: GR00T Reference Humanoid(2026.10) 카드 — Unitree H2 Plus 31-DOF + Sharpa Hands 22-DOF + GR00T 1.7',
        'Part 7: Jetson Thor 풀스펙(2,070 FP4 TFLOPS · 14-Core ARM · 128GB · 전세대 대비 AI 7.5배) 박스 추가',
        'Part 6: DreamGen 데이터 생성 파이프라인(영상생성→역동역학→합성학습) + 잠재액션 박스 — 데이터 병목 thesis 실증',
        'components.html: 전력 흐름도에 Jetson Thor 풀스펙 보강',
        'competition.html: Unitree H2 Plus = NVIDIA GR00T 레퍼런스 채택 노트',
        'physical_ai.html: WFM 카드에 GR00T 진화·DreamGen 박스',
      ],
    },
    {
      date: '2026-05-31',
      title: 'technology.html 발표용 대규모 개편 — 스토리 라인·수치·영상·디자인 전면 업데이트',
      source: 'McKinsey · Omdia · Octo/OpenVLA · Pi0 · BD 공식 · NVIDIA · 현대차IR · 로보티즈IR / 일부 자체추정',
      changes: [
        '⚡ Before→After 스냅샷 카드 신설 (원가·학습시간·출하량·액추에이터·조작성공률 5개 수치)',
        '부품비교 테이블 (산업용→기본→풀스택 10행, 인버터/PMIC·MLCC 포함) + 기술진화 Before→After 테이블',
        '📌 소결 콜아웃 (온디바이스·칩주변반도체·감속기·학습데이터 투자 착지) + Part 1~7 맥락텍스트·브릿지 7개',
        'Part 7: 양산 타임라인 2028 빅뱅 + 한국 노출 매핑 6행 + 착지 소결 7줄',
        'Part 7: Atlas FRU 다이어그램 교체 + Handstand 영상 자동재생',
        'Part 6.5: BD Workhorse Grippers 영상 자동재생',
        'Part 6: Jensen Huang "실제 데이터를 모아야" 블록 + RMAC/로보티즈 팩토리',
        '팩트체크: 결론 상단 배치 (로보티즈 경쟁력 ①다이나믹셀 ②우즈벡 ③NVIDIA ④수직통합)',
        '팩트체크 하단: ROBOTIS Kimodo 영상 자동재생',
        'AI 침투율 수치 박스 (유료 AI 사용자 전 세계 1%)',
        '디자인: 히어로·WAM·Jim Fan 밝은톤 통일, 초보자 블록 6문장 빨간 강조, 용어해설 토글 12개',
        '사이드바: ⚡Before→After, 📌소결, 🦾Part 6.5 탭 추가',
      ],
    },
    {
      date: '2026-05-29',
      title: 'Boston Dynamics 지배구조·밸류에이션 + 공장 ROI 시나리오 반영',
      source: '보스턴다이내믹스 · 현대차 공시 / 일부 자체추정',
      changes: [
        'KR 밸류체인: BD 지배구조 CSS 도식 신설 (HMG Global 56.3%, 정의선 22.5%, 글로비스 11.25%, 소프트뱅크 9.9%)',
        'KR 밸류체인: BD 밸류에이션(자체추정) 현재가치 123.4조원 / 2030년 180.7조원 / 매출 55억$ / Peer PSR 21.9배',
        'Physical AI: 휴머노이드 도입 공장 누적 ROI 시나리오(자체추정) 7년차 $281K~$521K 추가',
        'Physical AI: 현대차 기술·생산·정비직 인력 추이(66.4K→61.9K) 추가',
        '용어 사전: PSR, 풋옵션 2개 항목 추가',
      ],
    },
    {
      date: '2026-05-28',
      title: 'Jim Fan "The Great Parallel" 로보틱스 프레임워크 반영',
      source: 'NVIDIA Jim Fan (AI Infrastructure Network 2026)',
      changes: [
        'Part 2: VLA→WAM 패러다임 전환 (Dream Zero, Joint Decoding) 섹션 추가',
        'Part 6: Ego Scale (21K시간 1인칭 비디오) + Dream Dojo (신경망 시뮬레이터) 추가',
        'Physical AI: The End Game 3대 업적 + 2040 타임라인 섹션 신설',
        'VLA 진화 타임라인 5세대 WAM 항목 추가',
        '용어 사전: WAM, Dream Zero, Ego Scale 3개 항목 추가',
        'Great Parallel 프레임워크 + 데이터 확장성 비교를 CSS 다이어그램으로 시각화',
      ],
    },
    {
      date: '2026-05-25',
      title: '초보자용 기술 개요 5섹션 추가 + 수요 논거 프레임워크 이전',
      source: 'Octo, OpenVLA, π0, CogACT, GR00T N1, RD-VLA, bVLA, PD-VLA, RTC, BLS, Deloitte',
      changes: [
        '기술 설명 탭: 초보자용 기술 개요 5섹션 신설 (패러다임 시프트 / 플로우 매칭 / 뇌·몸 분리 / WFM / 온디바이스)',
        '5단계 로드맵 배너 추가 (범용 OS → 부드러운 제어 → 뇌·몸 분리 → 물리적 상상력 → 실전 경량화)',
        '각 섹션에 논문 Figure 이미지, 정량 수치(num-box), 초보자 설명 텍스트 포함',
        '기존 도입부 4카드 → 프레임워크 탭으로 이전 (수요 논거 4 Pillars)',
      ],
    },
    {
      date: '2026-05-22',
      title: 'Physical AI 기술 심화 7개 섹션 추가',
      source: 'DexCap, AirExo, AirExo-2, GRS, Gen2Sim, RoboTwin, SplatSim, Cosmos Policy, VPP, DreamVLA, V-JEPA 2, π0.6, RD-VLA, MeM, NVIDIA GTC 2025',
      changes: [
        '로봇 행동 데이터 수집 파이프라인 (DexCap/AirExo/AirExo-2) 섹션 추가',
        '디지털 트윈 학습 환경 7편 논문 분석 (GRS/Gen2Sim/RoboTwin/SplatSim/SyncTwin/TwinRL)',
        'WFM 심화 분석 (Cosmos Policy/VPP/DreamVLA/V-JEPA 2/Generators=Policies)',
        'VLA 아키텍처 진화 (π0.6 RECAP/RD-VLA/MeM) 섹션 추가',
        'VLA 3대장 비교 (GR00T vs Gemini Robotics vs π0) 매트릭스',
        'AI Factory 인프라 (NVIDIA 5-Layer Cake + Robotics Stack) 섹션 추가',
        '핵심 기술 용어 사전 20개 항목 추가',
      ],
    },
    {
      date: '2026-05-20',
      title: 'JPM Conference 2026 발표 내용 반영',
      source: 'JPM Healthcare Conference 2026 / Boston Dynamics IR / HMG IR',
      changes: [
        'Atlas 스펙 업데이트: payload 50kg, IP67, -20~40°C, self-swappable battery, 360° camera',
        '액추에이터 8종 → 2종 통합 설계 반영',
        '현대모비스 BD 모든 액추에이터 부품 100% 공급 공식 발표',
        'HMG 역할 분담: 모비스(부품) / 오토에버(SI) / 글로비스(물류)',
        'RMAC(Robot Metaplant Application Center) 2026 여름 개소',
        'HMG 내부 배포 2.5만대 captive demand',
        'Robotics in America (양산공장) 2028 개소, 초기 CAPA 30,000 units/yr',
        'Actuator Manufacturing Facility 2028 개소, CAPA 350,000+ units/yr',
        'Google DeepMind AI Partnership: Reasoning + Physical AI 듀얼 브레인',
        'Spot: 3,000시간 무인 운영, 30M+ inspections, 500+ 고객, 40+ 국가',
        'B2B Industrial First 전략 (가정용은 시기상조 — Interim CEO Amanda McMaster)',
      ],
    },
    {
      date: '2026-05-20',
      title: '기술 설명 탭 신설',
      source: 'NVIDIA, Google DeepMind, Physical Intelligence, BD IR, Tesla IR',
      changes: [
        'AI 기술 스택 (VLA/Diffusion/LBM/World Model/RL) 설명 추가',
        'Locomotion vs Manipulation 비교 매트릭스',
        'Data Flywheel 구조도',
        'Atlas 상세 스펙 카드',
        '원가 로드맵 시각화',
      ],
    },
    {
      date: '2026-05-20',
      title: 'KR 밸류체인 업데이트',
      source: 'HMG IR, JPM Conference 2026',
      changes: [
        '현대오토에버 (SI·Robot OS) 추가',
        '현대글로비스 (생산·판매 물류) 추가',
        '현대모비스 역할 BD 전량 100% 공급으로 업데이트',
      ],
    },
  ],

};
