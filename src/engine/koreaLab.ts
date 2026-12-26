import { normCdf, normPdf } from './options';
import { Language } from '../i18n/translations';

// ============================================================
// 1. Korea Corporate Valuation & Value-Up (KRW 억원 / 원)
// ============================================================

export interface KoreaValueUpInput {
  archetypeId: string;
  currentSharePriceKrw: number; // 원
  bpsKrw: number; // 주당순자산 (원)
  epsKrw: number; // 주당순이익 (원)
  sharesMillion: number; // 발행주식수 (백만주)
  koreaRf: number; // 국고채 10년물 (e.g., 0.032)
  matureErp: number; // 선진시장 ERP (e.g., 0.046)
  koreaCrp: number; // 한국 국가위험프리미엄 (Damodaran 기준 약 0.0065)
  leveredBeta: number;
  currentRoe: number; // 현재 ROE
  targetRoeValueUp: number; // 밸류업 목표 ROE (자사주 소각·자본효율화)
  stableGrowth: number; // 장기 성장률 g
  currentShareholderReturn: number; // 현재 총주주환원율 (배당+자사주)
  targetShareholderReturn: number; // 밸류업 목표 주주환원율
  treasuryCancelPercent: number; // 자사주 소각 비율 (예: 0.03 = 3%)
}

export interface KoreaValueUpOutput {
  costOfEquity: number;
  currentPbr: number;
  currentPer: number;
  marketCapBillionKrw: number; // 시가총액 (억원)
  justifiedPbrCurrent: number;
  justifiedPbrValueUp: number;
  fairPriceCurrentKrw: number;
  fairPriceValueUpKrw: number;
  koreaDiscountPercent: number; // 현재가 대비 펀더멘털 괴리율
  valueUpUpsidePercent: number; // 밸류업 달성 시 상승 여력
  postCancelEpsKrw: number;
  error?: string;
}

export interface KoreaArchetypePreset {
  id: string;
  name: Record<Language, string>;
  tag: Record<Language, string>;
  input: KoreaValueUpInput;
}

export const KOREA_ARCHETYPES: KoreaArchetypePreset[] = [
  {
    id: 'semi',
    name: {
      en: 'Semiconductor Large-Cap',
      ko: '반도체 대형주 (메모리·파운드리)',
      zh: '韩国半导体龙头 (存储/晶圆)',
    },
    tag: { en: 'Cyclical Tech', ko: 'R&D·Capex 집중', zh: '高研发周期股' },
    input: {
      archetypeId: 'semi',
      currentSharePriceKrw: 68000,
      bpsKrw: 56000,
      epsKrw: 5200,
      sharesMillion: 5969,
      koreaRf: 0.032,
      matureErp: 0.046,
      koreaCrp: 0.0065,
      leveredBeta: 1.15,
      currentRoe: 0.095,
      targetRoeValueUp: 0.125,
      stableGrowth: 0.03,
      currentShareholderReturn: 0.30,
      targetShareholderReturn: 0.45,
      treasuryCancelPercent: 0.02,
    },
  },
  {
    id: 'auto_valueup',
    name: {
      en: 'Auto & Low-PBR Value-Up',
      ko: '자동차 · 저PBR 밸류업 대표',
      zh: '汽车与低 PBR 价值提升型',
    },
    tag: { en: 'Value-Up Focus', ko: '저PBR · 고배당', zh: '低估高派息' },
    input: {
      archetypeId: 'auto_valueup',
      currentSharePriceKrw: 235000,
      bpsKrw: 380000,
      epsKrw: 45000,
      sharesMillion: 209,
      koreaRf: 0.032,
      matureErp: 0.046,
      koreaCrp: 0.0065,
      leveredBeta: 1.05,
      currentRoe: 0.118,
      targetRoeValueUp: 0.138,
      stableGrowth: 0.025,
      currentShareholderReturn: 0.28,
      targetShareholderReturn: 0.40,
      treasuryCancelPercent: 0.04,
    },
  },
  {
    id: 'platform',
    name: {
      en: 'Internet & AI Platform',
      ko: '인터넷 · AI 플랫폼',
      zh: '互联网与 AI 平台',
    },
    tag: { en: 'Growth / R&D', ko: '고마진 · 플랫폼', zh: '成长平台型' },
    input: {
      archetypeId: 'platform',
      currentSharePriceKrw: 195000,
      bpsKrw: 155000,
      epsKrw: 11200,
      sharesMillion: 158,
      koreaRf: 0.032,
      matureErp: 0.046,
      koreaCrp: 0.0065,
      leveredBeta: 1.22,
      currentRoe: 0.088,
      targetRoeValueUp: 0.12,
      stableGrowth: 0.035,
      currentShareholderReturn: 0.22,
      targetShareholderReturn: 0.35,
      treasuryCancelPercent: 0.025,
    },
  },
  {
    id: 'financial',
    name: {
      en: 'Korea Financial Holding (Bank)',
      ko: '국내 금융지주 (은행·밸류업)',
      zh: '韩国金融控股 (银行股)',
    },
    tag: { en: 'CET1 / Buyback', ko: '총주주환원 50%', zh: '高回购派息' },
    input: {
      archetypeId: 'financial',
      currentSharePriceKrw: 86000,
      bpsKrw: 145000,
      epsKrw: 13800,
      sharesMillion: 390,
      koreaRf: 0.032,
      matureErp: 0.046,
      koreaCrp: 0.0065,
      leveredBeta: 0.92,
      currentRoe: 0.095,
      targetRoeValueUp: 0.112,
      stableGrowth: 0.022,
      currentShareholderReturn: 0.38,
      targetShareholderReturn: 0.50,
      treasuryCancelPercent: 0.045,
    },
  },
];

export function calculateKoreaValueUp(input: KoreaValueUpInput): KoreaValueUpOutput {
  const costOfEquity =
    input.koreaRf + input.leveredBeta * (input.matureErp + input.koreaCrp);

  if (costOfEquity <= input.stableGrowth) {
    return {
      costOfEquity,
      currentPbr: 0,
      currentPer: 0,
      marketCapBillionKrw: 0,
      justifiedPbrCurrent: 0,
      justifiedPbrValueUp: 0,
      fairPriceCurrentKrw: 0,
      fairPriceValueUpKrw: 0,
      koreaDiscountPercent: 0,
      valueUpUpsidePercent: 0,
      postCancelEpsKrw: 0,
      error: 'Cost of Equity must exceed Stable Growth Rate.',
    };
  }

  const safeBps = Math.max(1, input.bpsKrw);
  const safePrice = Math.max(1, input.currentSharePriceKrw);
  const cancelRate = Math.max(0, Math.min(0.4, input.treasuryCancelPercent));

  const currentPbr = safePrice / safeBps;
  const currentPer = input.epsKrw > 0 ? safePrice / input.epsKrw : 0;
  // Market cap in 억원: (price in 원 * shares in 백만주) / 100
  const marketCapBillionKrw = (safePrice * input.sharesMillion) / 100;

  // Damodaran Fundamental PBR = (ROE - g) / (Ke - g)
  const justifiedPbrCurrent = Math.max(
    0.1,
    (input.currentRoe - input.stableGrowth) / (costOfEquity - input.stableGrowth)
  );

  // Value-Up: improved ROE + treasury stock cancellation boost to per-share metrics
  const effectiveTargetRoe = input.targetRoeValueUp / (1 - cancelRate * 0.5);
  const justifiedPbrValueUp = Math.max(
    0.1,
    (effectiveTargetRoe - input.stableGrowth) / (costOfEquity - input.stableGrowth)
  );

  const fairPriceCurrentKrw = safeBps * justifiedPbrCurrent;
  const fairPriceValueUpKrw = safeBps * justifiedPbrValueUp;
  const koreaDiscountPercent = (fairPriceCurrentKrw - safePrice) / safePrice;
  const valueUpUpsidePercent = (fairPriceValueUpKrw - safePrice) / safePrice;
  const postCancelEpsKrw = input.epsKrw / (1 - cancelRate);

  return {
    costOfEquity,
    currentPbr,
    currentPer,
    marketCapBillionKrw,
    justifiedPbrCurrent,
    justifiedPbrValueUp,
    fairPriceCurrentKrw,
    fairPriceValueUpKrw,
    koreaDiscountPercent,
    valueUpUpsidePercent,
    postCancelEpsKrw,
  };
}

// ============================================================
// 2. KRX Options Market Pricer (KOSPI 200 / Mini / KOSDAQ 150)
// ============================================================

export type KrxContractType = 'kospi200' | 'mini_kospi200' | 'kosdaq150';
export type KrxOptionSide = 'call' | 'put';
export type KrxPosition = 'long' | 'short';

export const KRX_CONTRACT_SPECS: Record<
  KrxContractType,
  {
    multiplierKrw: number;
    defaultSpot: number;
    defaultStrike: number;
    strikeStep: number;
    label: Record<Language, string>;
  }
> = {
  kospi200: {
    multiplierKrw: 250000,
    defaultSpot: 350,
    defaultStrike: 355,
    strikeStep: 2.5,
    label: {
      en: 'KOSPI 200 Options (₩250,000/pt)',
      ko: '코스피200 옵션 (승수 25만원)',
      zh: 'KOSPI 200 期权 (乘数 25万韩元)',
    },
  },
  mini_kospi200: {
    multiplierKrw: 50000,
    defaultSpot: 350,
    defaultStrike: 355,
    strikeStep: 2.5,
    label: {
      en: 'Mini KOSPI 200 Options (₩50,000/pt)',
      ko: '미니 코스피200 옵션 (승수 5만원)',
      zh: '迷你 KOSPI 200 期权 (乘数 5万韩元)',
    },
  },
  kosdaq150: {
    multiplierKrw: 10000,
    defaultSpot: 1350,
    defaultStrike: 1375,
    strikeStep: 25,
    label: {
      en: 'KOSDAQ 150 Options (₩10,000/pt)',
      ko: '코스닥150 옵션 (승수 1만원)',
      zh: 'KOSDAQ 150 期权 (乘数 1万韩元)',
    },
  },
};

export interface KrxOptionInput {
  contractType: KrxContractType;
  side: KrxOptionSide;
  position: KrxPosition;
  spotIndex: number; // 기초자산 지수 (pt)
  strikeIndex: number; // 행사가격 (pt)
  daysToExpiry: number; // 잔존일수 (일)
  vkospiVol: number; // VKOSPI 변동성 (e.g., 0.185)
  cd91Rate: number; // 무위험금리 CD 91일 (e.g., 0.0325)
  dividendYield: number; // 코스피200 배당수익률 (e.g., 0.018)
  contracts: number; // 계약 수량
}

export interface KrxPayoffPoint {
  expiryIndex: number;
  pnlKrw: number;
}

export interface KrxOptionOutput {
  multiplierKrw: number;
  theoreticalPricePt: number;
  premiumPerContractKrw: number;
  totalPremiumKrw: number;
  intrinsicPt: number;
  timeValuePt: number;
  breakevenIndex: number;
  delta: number;
  deltaKrwPerPt: number;
  gamma: number;
  dailyThetaPt: number;
  dailyThetaKrw: number;
  vegaPtPer1Pct: number;
  vegaKrwPer1Pct: number;
  itmProbability: number;
  payoffCurve: KrxPayoffPoint[];
  spotGrid: number[];
  volGrid: number[];
  priceMatrixPt: number[][];
}

export const DEFAULT_KRX_OPTION_INPUT: KrxOptionInput = {
  contractType: 'kospi200',
  side: 'call',
  position: 'long',
  spotIndex: 350,
  strikeIndex: 355,
  daysToExpiry: 30,
  vkospiVol: 0.185,
  cd91Rate: 0.0325,
  dividendYield: 0.018,
  contracts: 1,
};

function bsmPrice(
  S: number,
  K: number,
  T: number,
  r: number,
  sigma: number,
  y: number,
  side: KrxOptionSide
) {
  const safeS = Math.max(1e-6, S);
  const safeK = Math.max(1e-6, K);
  const safeT = Math.max(1 / 3650, T);
  const safeSig = Math.max(0.005, sigma);
  const sqrtT = Math.sqrt(safeT);

  const d1 =
    (Math.log(safeS / safeK) + (r - y + 0.5 * safeSig * safeSig) * safeT) /
    (safeSig * sqrtT);
  const d2 = d1 - safeSig * sqrtT;

  const expY = Math.exp(-y * safeT);
  const expR = Math.exp(-r * safeT);
  const pdfD1 = normPdf(d1);

  if (side === 'call') {
    const nd1 = normCdf(d1);
    const nd2 = normCdf(d2);
    const price = Math.max(0, safeS * expY * nd1 - safeK * expR * nd2);
    const delta = expY * nd1;
    const gamma = (expY * pdfD1) / (safeS * safeSig * sqrtT);
    const annualTheta =
      -(safeS * expY * pdfD1 * safeSig) / (2 * sqrtT) -
      r * safeK * expR * nd2 +
      y * safeS * expY * nd1;
    const vega = (safeS * expY * pdfD1 * sqrtT) / 100;
    return { price, delta, gamma, annualTheta, vega, itmProb: nd2 };
  } else {
    const nNegD1 = normCdf(-d1);
    const nNegD2 = normCdf(-d2);
    const price = Math.max(0, safeK * expR * nNegD2 - safeS * expY * nNegD1);
    const delta = -expY * nNegD1;
    const gamma = (expY * pdfD1) / (safeS * safeSig * sqrtT);
    const annualTheta =
      -(safeS * expY * pdfD1 * safeSig) / (2 * sqrtT) +
      r * safeK * expR * nNegD2 -
      y * safeS * expY * nNegD1;
    const vega = (safeS * expY * pdfD1 * sqrtT) / 100;
    return { price, delta, gamma, annualTheta, vega, itmProb: nNegD2 };
  }
}

export function calculateKrxOption(input: KrxOptionInput): KrxOptionOutput {
  const spec = KRX_CONTRACT_SPECS[input.contractType];
  const mult = spec.multiplierKrw;
  const qty = Math.max(1, Math.round(input.contracts));
  const T = Math.max(1, input.daysToExpiry) / 365;
  const dir = input.position === 'long' ? 1 : -1;

  const res = bsmPrice(
    input.spotIndex,
    input.strikeIndex,
    T,
    input.cd91Rate,
    input.vkospiVol,
    input.dividendYield,
    input.side
  );

  const theoreticalPricePt = res.price;
  const premiumPerContractKrw = theoreticalPricePt * mult;
  const totalPremiumKrw = premiumPerContractKrw * qty;

  const intrinsicPt =
    input.side === 'call'
      ? Math.max(0, input.spotIndex - input.strikeIndex)
      : Math.max(0, input.strikeIndex - input.spotIndex);
  const timeValuePt = Math.max(0, theoreticalPricePt - intrinsicPt);

  const breakevenIndex =
    input.side === 'call'
      ? input.strikeIndex + theoreticalPricePt
      : input.strikeIndex - theoreticalPricePt;

  const signedDelta = res.delta * dir;
  const dailyThetaPt = (res.annualTheta / 365) * dir;
  const vegaPtPer1Pct = res.vega * dir;

  // Payoff curve across ±10% around spot
  const payoffCurve: KrxPayoffPoint[] = [];
  const minSpot = input.spotIndex * 0.9;
  const maxSpot = input.spotIndex * 1.1;
  const steps = 24;
  for (let i = 0; i <= steps; i++) {
    const idx = minSpot + ((maxSpot - minSpot) * i) / steps;
    const expiryIntrinsic =
      input.side === 'call'
        ? Math.max(0, idx - input.strikeIndex)
        : Math.max(0, input.strikeIndex - idx);
    const pnlPt = (expiryIntrinsic - theoreticalPricePt) * dir;
    payoffCurve.push({ expiryIndex: idx, pnlKrw: pnlPt * mult * qty });
  }

  // 5x5 Sensitivity Matrix: Spot Index (-4%, -2%, 0, +2%, +4%) x VKOSPI (-4%p, -2%p, 0, +2%p, +4%p)
  const spotOffsets = [-0.04, -0.02, 0, 0.02, 0.04];
  const volOffsets = [-0.04, -0.02, 0, 0.02, 0.04];
  const spotGrid = spotOffsets.map((d) => Number((input.spotIndex * (1 + d)).toFixed(2)));
  const volGrid = volOffsets.map((d) => Math.max(0.03, input.vkospiVol + d));

  const priceMatrixPt = spotGrid.map((s) =>
    volGrid.map(
      (v) =>
        bsmPrice(s, input.strikeIndex, T, input.cd91Rate, v, input.dividendYield, input.side).price
    )
  );

  return {
    multiplierKrw: mult,
    theoreticalPricePt,
    premiumPerContractKrw,
    totalPremiumKrw,
    intrinsicPt,
    timeValuePt,
    breakevenIndex,
    delta: signedDelta,
    deltaKrwPerPt: signedDelta * mult * qty,
    gamma: res.gamma * dir,
    dailyThetaPt,
    dailyThetaKrw: dailyThetaPt * mult * qty,
    vegaPtPer1Pct,
    vegaKrwPer1Pct: vegaPtPer1Pct * mult * qty,
    itmProbability: res.itmProb,
    payoffCurve,
    spotGrid,
    volGrid,
    priceMatrixPt,
  };
}
