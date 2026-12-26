import React, { useMemo, useState } from 'react';
import {
  DEFAULT_KRX_OPTION_INPUT,
  KOREA_ARCHETYPES,
  KRX_CONTRACT_SPECS,
  KoreaValueUpInput,
  KrxContractType,
  KrxOptionInput,
  calculateKoreaValueUp,
  calculateKrxOption,
} from '../engine/koreaLab';
import {
  HeroBanner,
  NumberField,
  SectionCard,
  formatNumber,
  formatPercent,
} from './FormControls';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { useI18n } from '../i18n/I18nContext';
import { RotateCcw } from 'lucide-react';

type KoreaSubTab = 'valueup' | 'krx_options';

function formatKrw(val: number): string {
  if (!Number.isFinite(val)) return '—';
  const sign = val < 0 ? '-' : '';
  return `${sign}₩${Math.round(Math.abs(val)).toLocaleString('ko-KR')}`;
}

export const KoreaLabView: React.FC = () => {
  const { lang } = useI18n();
  const [subTab, setSubTab] = useState<KoreaSubTab>('valueup');

  // Value-Up state
  const [vuInput, setVuInput] = useState<KoreaValueUpInput>(KOREA_ARCHETYPES[1].input);
  const vuOut = useMemo(() => calculateKoreaValueUp(vuInput), [vuInput]);

  // KRX Options state
  const [optInput, setOptInput] = useState<KrxOptionInput>(DEFAULT_KRX_OPTION_INPUT);
  const optOut = useMemo(() => calculateKrxOption(optInput), [optInput]);

  const copy = {
    en: {
      title: 'Korea Market & KRX Options Lab',
      subtitle:
        'Tailored for Korean equities (KRW, Korea CRP, Value-Up PBR/ROE, treasury stock cancellation) and KRX KOSPI 200 / Mini / KOSDAQ 150 options.',
      tabValueUp: 'Korea Equities & Value-Up (KRW)',
      tabKrxOptions: 'KRX Options Pricer (KOSPI 200)',
      archetypeHint: 'Illustrative Korean sector archetypes (editable with Open DART / KRX raw data):',
      vuEyebrow: 'Value-Up Implied Fair Price (KRW)',
      vuMarket: 'Current Price',
      vuCurrentFair: 'Current ROE Fair Price',
      vuKe: 'Korea Cost of Equity (Ke)',
      vuPostEps: 'Post-Cancel EPS',
      vuInputsTitle: 'Korean Stock & Macro Inputs (KRW)',
      vuValueUpTitle: 'Korea Value-Up & Capital Efficiency',
      vuBarTitle: 'PBR Re-Rating Comparison (Korea Discount vs. Value-Up)',
      vuBarSub: 'Damodaran Fundamental PBR = (ROE − g) / (Ke − g)',
      vuCurrentPbr: 'Current Market PBR',
      vuJustPbr: 'Current ROE Justified PBR',
      vuTargetPbr: 'Value-Up Target PBR',
      curPriceKrw: 'Current Price (₩)',
      bpsKrw: 'BPS (₩)',
      epsKrw: 'EPS (₩)',
      sharesM: 'Shares Out. (M)',
      ktb10: 'KTB 10Y Risk-Free (Rf)',
      matureErp: 'Mature Market ERP',
      krCrp: 'Korea CRP (Damodaran)',
      beta: 'Levered Beta',
      curRoe: 'Current ROE',
      targetRoe: 'Value-Up Target ROE',
      stableG: 'Stable Growth (g)',
      curReturn: 'Current Payout + Buyback',
      targetReturn: 'Target Shareholder Return',
      cancelPct: 'Treasury Share Cancellation',
      // KRX Options
      optEyebrow: 'Theoretical Option Premium',
      optPerContract: 'Per Contract',
      optTotal: 'Total Position Premium',
      optBep: 'Breakeven Index',
      optTheta: 'Daily Theta (KRW/day)',
      optVega: 'Vega (+1%p VKOSPI)',
      optParamsTitle: 'KRX Option Contract & Market Inputs',
      optPayoffTitle: 'Expiration Payoff Curve (KRW)',
      optPayoffSub: 'Shows net profit/loss at expiry across ±10% index moves',
      optMatrixTitle: 'KOSPI 200 Index × VKOSPI Sensitivity Matrix (pt)',
      optMatrixSub: 'Rows: Underlying Index (±4%) | Columns: VKOSPI Volatility (±4%p)',
      call: 'Call (콜)',
      put: 'Put (풋)',
      long: 'Long (매수)',
      short: 'Short (매도)',
      spot: 'Underlying Index (pt)',
      strike: 'Strike Price (pt)',
      days: 'Days to Expiry',
      vkospi: 'VKOSPI Volatility',
      cd91: 'CD 91D / KTB Rate',
      divY: 'Index Dividend Yield',
      contracts: 'Contracts',
      daysSuffix: 'd',
      contractsSuffix: 'ct',
    },
    ko: {
      title: '한국 기업 밸류업 · KRX 옵션 랩',
      subtitle:
        '원화(KRW)·국고채 10년물·한국 CRP·자사주 소각 기반 코리아 밸류업 분석 및 KRX 코스피200/미니/코스닥150 옵션 프라이서.',
      tabValueUp: '한국 기업 밸류업 · PBR 진단',
      tabKrxOptions: 'KRX 코스피200 옵션 프라이서',
      archetypeHint: '한국 대표 업종 시나리오 프리셋 (Open DART / KRX 원시데이터로 자유롭게 수정 가능):',
      vuEyebrow: '밸류업 달성 시 추정 적정주가 (KRW)',
      vuMarket: '현재 주가',
      vuCurrentFair: '현재 ROE 기준 적정가',
      vuKe: '한국 자기자본비용 (Ke)',
      vuPostEps: '자사주 소각 후 EPS',
      vuInputsTitle: '종목 기본정보 및 한국 거시 변수',
      vuValueUpTitle: '코리아 밸류업 · 주주환원 시뮬레이션',
      vuBarTitle: 'PBR 리레이팅 비교 (코리아 디스카운트 vs. 밸류업)',
      vuBarSub: '다모다란 펀더멘털 적정 PBR 공식 = (ROE − g) / (Ke − g)',
      vuCurrentPbr: '현재 시장 PBR',
      vuJustPbr: '현재 ROE 기준 적정 PBR',
      vuTargetPbr: '밸류업 목표 적정 PBR',
      curPriceKrw: '현재 주가 (원)',
      bpsKrw: '주당순자산 BPS (원)',
      epsKrw: '주당순이익 EPS (원)',
      sharesM: '발행주식수 (백만주)',
      ktb10: '국고채 10년물 (Rf)',
      matureErp: '선진시장 ERP',
      krCrp: '한국 국가위험프리미엄',
      beta: '레버드 베타',
      curRoe: '현재 ROE',
      targetRoe: '밸류업 목표 ROE',
      stableG: '장기 성장률 (g)',
      curReturn: '현재 총주주환원율',
      targetReturn: '목표 총주주환원율',
      cancelPct: '자사주 소각 비율',
      optEyebrow: '옵션 이론가 (포인트 / 1계약 원화)',
      optPerContract: '1계약 프리미엄',
      optTotal: '총 포지션 프리미엄',
      optBep: '만기 손익분기점 (BEP)',
      optTheta: '일일 세타 (시간가치 감소)',
      optVega: '베가 (VKOSPI +1%p당)',
      optParamsTitle: 'KRX 옵션 계약 및 시장 변수',
      optPayoffTitle: '만기 지수별 손익(Payoff) 곡선 (KRW)',
      optPayoffSub: '현재 지수 대비 ±10% 구간에서의 만기 순손익 시뮬레이션',
      optMatrixTitle: '기초지수 × VKOSPI 이론가 민감도 표 (pt)',
      optMatrixSub: '행: 기초지수 (±4%) | 열: VKOSPI 내재변동성 (±4%p)',
      call: '콜옵션 (Call)',
      put: '풋옵션 (Put)',
      long: '매수 (Long)',
      short: '매도 (Short)',
      spot: '기초자산 지수 (pt)',
      strike: '행사가격 (pt)',
      days: '잔존 만기일수',
      vkospi: 'VKOSPI 변동성',
      cd91: 'CD 91일 금리',
      divY: '지수 배당수익률',
      contracts: '계약 수량',
      daysSuffix: '일',
      contractsSuffix: '계약',
    },
    zh: {
      title: '韩国股市 Value-Up 与 KRX 期权实验室',
      subtitle:
        '专为韩国企业（韩元、韩国 10 年期国债、韩国 CRP、库存股注销 Value-Up）及 KRX KOSPI 200 / 迷你 / KOSDAQ 150 期权设计。',
      tabValueUp: '韩国企业 Value-Up 与 PBR 诊断',
      tabKrxOptions: 'KRX KOSPI 200 期权定价器',
      archetypeHint: '韩国代表行业示例预设（可结合 Open DART / KRX 原始数据自由修改）：',
      vuEyebrow: 'Value-Up 达成后合理目标价 (KRW)',
      vuMarket: '当前股价',
      vuCurrentFair: '当前 ROE 合理价',
      vuKe: '韩国股权资本成本 (Ke)',
      vuPostEps: '注销库存股后 EPS',
      vuInputsTitle: '个股基础数据与韩国宏观参数',
      vuValueUpTitle: '韩国 Value-Up 与股东回报模拟',
      vuBarTitle: 'PBR 重估对比 (韩国折价 vs. Value-Up)',
      vuBarSub: '达摩达兰基本面合理 PBR = (ROE − g) / (Ke − g)',
      vuCurrentPbr: '当前市场 PBR',
      vuJustPbr: '当前 ROE 合理 PBR',
      vuTargetPbr: 'Value-Up 目标 PBR',
      curPriceKrw: '当前股价 (韩元)',
      bpsKrw: '每股净资产 BPS (韩元)',
      epsKrw: '每股收益 EPS (韩元)',
      sharesM: '总股本 (百万股)',
      ktb10: '韩国 10 年国债 (Rf)',
      matureErp: '成熟市场 ERP',
      krCrp: '韩国国家风险溢价',
      beta: '杠杆 Beta',
      curRoe: '当前 ROE',
      targetRoe: 'Value-Up 目标 ROE',
      stableG: '长期增长率 (g)',
      curReturn: '当前股东回报率',
      targetReturn: '目标股东回报率',
      cancelPct: '库存股注销比例',
      optEyebrow: '期权理论价 (点数 / 单张韩元)',
      optPerContract: '单张权利金',
      optTotal: '总头寸权利金',
      optBep: '到期盈亏平衡点 (BEP)',
      optTheta: '每日 Theta (时间衰减)',
      optVega: 'Vega (VKOSPI +1%p)',
      optParamsTitle: 'KRX 期权合约与市场参数',
      optPayoffTitle: '到期盈亏 (Payoff) 曲线 (KRW)',
      optPayoffSub: '展示标的指数 ±10% 变动时的到期净盈亏',
      optMatrixTitle: '标的指数 × VKOSPI 理论价敏感性矩阵 (pt)',
      optMatrixSub: '行：标的指数 (±4%) | 列：VKOSPI 波动率 (±4%p)',
      call: '看涨 (Call)',
      put: '看跌 (Put)',
      long: '买入 (Long)',
      short: '卖出 (Short)',
      spot: '标的指数 (pt)',
      strike: '行权价 (pt)',
      days: '剩余到期天数',
      vkospi: 'VKOSPI 波动率',
      cd91: 'CD 91天利率',
      divY: '指数股息率',
      contracts: '合约张数',
      daysSuffix: '天',
      contractsSuffix: '张',
    },
  }[lang];

  const handleContractChange = (ct: KrxContractType) => {
    const spec = KRX_CONTRACT_SPECS[ct];
    setOptInput((prev) => ({
      ...prev,
      contractType: ct,
      spotIndex: spec.defaultSpot,
      strikeIndex: spec.defaultStrike,
    }));
  };

  // Payoff SVG geometry
  const svgW = 540;
  const svgH = 210;
  const padX = 44;
  const padY = 20;
  const minPnl = Math.min(-1, ...optOut.payoffCurve.map((p) => p.pnlKrw));
  const maxPnl = Math.max(1, ...optOut.payoffCurve.map((p) => p.pnlKrw));
  const pnlSpan = Math.max(1, maxPnl - minPnl);
  const minIdx = optOut.payoffCurve[0]?.expiryIndex ?? 0;
  const maxIdx = optOut.payoffCurve[optOut.payoffCurve.length - 1]?.expiryIndex ?? 1;
  const idxSpan = Math.max(0.01, maxIdx - minIdx);

  const mapX = (idx: number) => padX + ((idx - minIdx) / idxSpan) * (svgW - padX * 2);
  const mapY = (pnl: number) => padY + ((maxPnl - pnl) / pnlSpan) * (svgH - padY * 2);
  const zeroY = mapY(0);

  const pathD = optOut.payoffCurve
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.expiryIndex).toFixed(1)} ${mapY(p.pnlKrw).toFixed(1)}`)
    .join(' ');

  const maxPbrBar = Math.max(
    1.5,
    vuOut.currentPbr,
    vuOut.justifiedPbrCurrent,
    vuOut.justifiedPbrValueUp
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {copy.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {subTab === 'valueup' ? (
            <SpreadsheetToolbar
              filenameBase="korea-valueup-valuation"
              getSheets={() => [
                {
                  sheetName: 'Korea_ValueUp',
                  rows: [
                    ['Metric', 'Value'],
                    ['Current Price (KRW)', vuInput.currentSharePriceKrw],
                    ['BPS (KRW)', vuInput.bpsKrw],
                    ['EPS (KRW)', vuInput.epsKrw],
                    ['Korea Cost of Equity (Ke)', vuOut.costOfEquity],
                    ['Current PBR', vuOut.currentPbr],
                    ['Justified PBR (Current ROE)', vuOut.justifiedPbrCurrent],
                    ['Justified PBR (Value-Up)', vuOut.justifiedPbrValueUp],
                    ['Fair Price Current ROE (KRW)', vuOut.fairPriceCurrentKrw],
                    ['Fair Price Value-Up (KRW)', vuOut.fairPriceValueUpKrw],
                    ['Value-Up Upside', vuOut.valueUpUpsidePercent],
                  ],
                },
              ]}
              officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/datasets/ctryprem.xlsx"
              officialLabel="ctryprem.xlsx"
            />
          ) : (
            <SpreadsheetToolbar
              filenameBase={`krx-${optInput.contractType}-option`}
              getSheets={() => [
                {
                  sheetName: 'KRX_Option',
                  rows: [
                    ['Metric', 'Value'],
                    ['Contract', optInput.contractType],
                    ['Side / Position', `${optInput.position} ${optInput.side}`],
                    ['Spot Index (pt)', optInput.spotIndex],
                    ['Strike (pt)', optInput.strikeIndex],
                    ['Days to Expiry', optInput.daysToExpiry],
                    ['VKOSPI', optInput.vkospiVol],
                    ['Theoretical Price (pt)', optOut.theoreticalPricePt],
                    ['Premium / Contract (KRW)', optOut.premiumPerContractKrw],
                    ['Breakeven Index (pt)', optOut.breakevenIndex],
                    ['Delta', optOut.delta],
                    ['Daily Theta (KRW)', optOut.dailyThetaKrw],
                    ['Vega (+1%p, KRW)', optOut.vegaKrwPer1Pct],
                  ],
                },
              ]}
              officialUrl="https://data.krx.co.kr/"
              officialLabel="KRX Data"
            />
          )}
          <button
            onClick={() =>
              subTab === 'valueup'
                ? setVuInput(KOREA_ARCHETYPES[1].input)
                : setOptInput(DEFAULT_KRX_OPTION_INPUT)
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Sub-tab Segmented Switcher */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-toss dark:bg-[#1B1D21]">
        <button
          onClick={() => setSubTab('valueup')}
          className={`rounded-xl px-4 py-2 text-[13px] font-bold transition active:scale-[0.98] ${
            subTab === 'valueup'
              ? 'bg-[#3182F6] text-white shadow-sm'
              : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2]'
          }`}
        >
          {copy.tabValueUp}
        </button>
        <button
          onClick={() => setSubTab('krx_options')}
          className={`rounded-xl px-4 py-2 text-[13px] font-bold transition active:scale-[0.98] ${
            subTab === 'krx_options'
              ? 'bg-[#3182F6] text-white shadow-sm'
              : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2]'
          }`}
        >
          {copy.tabKrxOptions}
        </button>
      </div>

      {/* ================= MODULE A: KOREA VALUE-UP ================= */}
      {subTab === 'valueup' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="text-[12px] font-medium text-[#8B95A1]">{copy.archetypeHint}</div>
            <div className="flex flex-wrap gap-2">
              {KOREA_ARCHETYPES.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setVuInput(a.input)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition active:scale-[0.97] ${
                    vuInput.archetypeId === a.id
                      ? 'bg-[#3182F6] text-white shadow-sm'
                      : 'bg-white text-[#4E5968] shadow-toss hover:text-[#191F28] dark:bg-[#1B1D21] dark:text-[#9EA6B2]'
                  }`}
                >
                  {a.name[lang]}
                </button>
              ))}
            </div>
          </div>

          <HeroBanner
            eyebrow={copy.vuEyebrow}
            primaryValue={formatKrw(vuOut.fairPriceValueUpKrw)}
            badgeText={`${vuOut.valueUpUpsidePercent >= 0 ? '+' : ''}${formatPercent(vuOut.valueUpUpsidePercent, 1)}`}
            badgeTone={vuOut.valueUpUpsidePercent >= 0 ? 'green' : 'red'}
            description={`${copy.vuMarket}: ${formatKrw(vuInput.currentSharePriceKrw)} · PBR ${formatNumber(vuOut.currentPbr, 2)}x → ${formatNumber(vuOut.justifiedPbrValueUp, 2)}x`}
            secondaryMetrics={[
              {
                label: copy.vuCurrentFair,
                value: formatKrw(vuOut.fairPriceCurrentKrw),
                subtext: `PBR ${formatNumber(vuOut.justifiedPbrCurrent, 2)}x`,
              },
              {
                label: copy.vuKe,
                value: formatPercent(vuOut.costOfEquity, 2),
                subtext: `Rf ${formatPercent(vuInput.koreaRf, 2)} + CRP ${formatPercent(vuInput.koreaCrp, 2)}`,
              },
              {
                label: copy.vuPostEps,
                value: formatKrw(vuOut.postCancelEpsKrw),
                subtext: `PER ${formatNumber(vuOut.currentPer, 1)}x`,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            <div className="space-y-5 xl:col-span-5">
              <SectionCard title={copy.vuInputsTitle}>
                <div className="grid grid-cols-2 gap-3.5">
                  <NumberField
                    label={copy.curPriceKrw}
                    value={vuInput.currentSharePriceKrw}
                    onChange={(v) => setVuInput((p) => ({ ...p, archetypeId: 'custom', currentSharePriceKrw: v }))}
                    step={1000}
                    prefix="₩"
                  />
                  <NumberField
                    label={copy.bpsKrw}
                    value={vuInput.bpsKrw}
                    onChange={(v) => setVuInput((p) => ({ ...p, archetypeId: 'custom', bpsKrw: v }))}
                    step={1000}
                    prefix="₩"
                  />
                  <NumberField
                    label={copy.epsKrw}
                    value={vuInput.epsKrw}
                    onChange={(v) => setVuInput((p) => ({ ...p, archetypeId: 'custom', epsKrw: v }))}
                    step={500}
                    prefix="₩"
                  />
                  <NumberField
                    label={copy.sharesM}
                    value={vuInput.sharesMillion}
                    onChange={(v) => setVuInput((p) => ({ ...p, archetypeId: 'custom', sharesMillion: v }))}
                    step={10}
                  />
                  <NumberField
                    label={copy.ktb10}
                    value={vuInput.koreaRf}
                    onChange={(v) => setVuInput((p) => ({ ...p, koreaRf: v }))}
                    isPercent
                    step={0.1}
                  />
                  <NumberField
                    label={copy.krCrp}
                    value={vuInput.koreaCrp}
                    onChange={(v) => setVuInput((p) => ({ ...p, koreaCrp: v }))}
                    isPercent
                    step={0.05}
                  />
                  <NumberField
                    label={copy.matureErp}
                    value={vuInput.matureErp}
                    onChange={(v) => setVuInput((p) => ({ ...p, matureErp: v }))}
                    isPercent
                    step={0.1}
                  />
                  <NumberField
                    label={copy.beta}
                    value={vuInput.leveredBeta}
                    onChange={(v) => setVuInput((p) => ({ ...p, leveredBeta: v }))}
                    step={0.05}
                  />
                </div>
              </SectionCard>

              <SectionCard title={copy.vuValueUpTitle}>
                <div className="grid grid-cols-2 gap-3.5">
                  <NumberField
                    label={copy.curRoe}
                    value={vuInput.currentRoe}
                    onChange={(v) => setVuInput((p) => ({ ...p, currentRoe: v }))}
                    isPercent
                    step={0.5}
                  />
                  <NumberField
                    label={copy.targetRoe}
                    value={vuInput.targetRoeValueUp}
                    onChange={(v) => setVuInput((p) => ({ ...p, targetRoeValueUp: v }))}
                    isPercent
                    step={0.5}
                  />
                  <NumberField
                    label={copy.stableG}
                    value={vuInput.stableGrowth}
                    onChange={(v) => setVuInput((p) => ({ ...p, stableGrowth: v }))}
                    isPercent
                    step={0.25}
                  />
                  <NumberField
                    label={copy.cancelPct}
                    value={vuInput.treasuryCancelPercent}
                    onChange={(v) => setVuInput((p) => ({ ...p, treasuryCancelPercent: v }))}
                    isPercent
                    step={0.5}
                  />
                  <NumberField
                    label={copy.curReturn}
                    value={vuInput.currentShareholderReturn}
                    onChange={(v) => setVuInput((p) => ({ ...p, currentShareholderReturn: v }))}
                    isPercent
                    step={1}
                  />
                  <NumberField
                    label={copy.targetReturn}
                    value={vuInput.targetShareholderReturn}
                    onChange={(v) => setVuInput((p) => ({ ...p, targetShareholderReturn: v }))}
                    isPercent
                    step={1}
                  />
                </div>
              </SectionCard>
            </div>

            <div className="space-y-6 xl:col-span-7">
              <SectionCard title={copy.vuBarTitle} subtitle={copy.vuBarSub}>
                <div className="space-y-5">
                  {[
                    {
                      label: copy.vuCurrentPbr,
                      pbr: vuOut.currentPbr,
                      price: vuInput.currentSharePriceKrw,
                      color: 'bg-[#8B95A1]',
                    },
                    {
                      label: copy.vuJustPbr,
                      pbr: vuOut.justifiedPbrCurrent,
                      price: vuOut.fairPriceCurrentKrw,
                      color: 'bg-[#3182F6]',
                    },
                    {
                      label: copy.vuTargetPbr,
                      pbr: vuOut.justifiedPbrValueUp,
                      price: vuOut.fairPriceValueUpKrw,
                      color: 'bg-[#00B87C]',
                    },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="font-semibold text-[#4E5968] dark:text-[#D1D6DB]">
                          {item.label}
                        </span>
                        <span className="font-extrabold tabular-nums text-[#191F28] dark:text-white">
                          {formatNumber(item.pbr, 2)}x ({formatKrw(item.price)})
                        </span>
                      </div>
                      <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#F2F4F6] dark:bg-[#25272C]">
                        <div
                          className={`h-full rounded-full ${item.color} transition-all duration-300`}
                          style={{ width: `${Math.min(100, (item.pbr / maxPbrBar) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODULE B: KRX OPTIONS PRICER ================= */}
      {subTab === 'krx_options' && (
        <div className="space-y-6">
          {/* Contract selector */}
          <div className="flex flex-wrap gap-2">
            {(['kospi200', 'mini_kospi200', 'kosdaq150'] as KrxContractType[]).map((ct) => (
              <button
                key={ct}
                onClick={() => handleContractChange(ct)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition active:scale-[0.97] ${
                  optInput.contractType === ct
                    ? 'bg-[#3182F6] text-white shadow-sm'
                    : 'bg-white text-[#4E5968] shadow-toss hover:text-[#191F28] dark:bg-[#1B1D21] dark:text-[#9EA6B2]'
                }`}
              >
                {KRX_CONTRACT_SPECS[ct].label[lang]}
              </button>
            ))}
          </div>

          <HeroBanner
            eyebrow={copy.optEyebrow}
            primaryValue={`${formatNumber(optOut.theoreticalPricePt, 2)} pt`}
            badgeText={`${formatKrw(optOut.premiumPerContractKrw)} / ${copy.contractsSuffix}`}
            badgeTone="blue"
            description={`${copy.optTotal} (${optInput.contracts}${copy.contractsSuffix}): ${formatKrw(optOut.totalPremiumKrw)} · ITM Prob: ${formatPercent(optOut.itmProbability, 1)}`}
            secondaryMetrics={[
              {
                label: copy.optBep,
                value: `${formatNumber(optOut.breakevenIndex, 2)} pt`,
                subtext: `Δ ${formatNumber(optOut.delta, 3)} (${formatKrw(optOut.deltaKrwPerPt)}/pt)`,
              },
              {
                label: copy.optTheta,
                value: formatKrw(optOut.dailyThetaKrw),
                subtext: `${formatNumber(optOut.dailyThetaPt, 3)} pt/day`,
              },
              {
                label: copy.optVega,
                value: formatKrw(optOut.vegaKrwPer1Pct),
                subtext: `${formatNumber(optOut.vegaPtPer1Pct, 3)} pt / +1%p`,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            <div className="xl:col-span-5">
              <SectionCard title={copy.optParamsTitle}>
                <div className="mb-4 grid grid-cols-2 gap-2">
                  <div className="flex gap-1 rounded-2xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]">
                    {(['call', 'put'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setOptInput((p) => ({ ...p, side: s }))}
                        className={`flex-1 rounded-xl py-1.5 text-[12px] font-bold transition ${
                          optInput.side === s
                            ? 'bg-white text-[#3182F6] shadow-sm dark:bg-[#3182F6] dark:text-white'
                            : 'text-[#6B7684]'
                        }`}
                      >
                        {s === 'call' ? copy.call : copy.put}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1 rounded-2xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]">
                    {(['long', 'short'] as const).map((pos) => (
                      <button
                        key={pos}
                        onClick={() => setOptInput((p) => ({ ...p, position: pos }))}
                        className={`flex-1 rounded-xl py-1.5 text-[12px] font-bold transition ${
                          optInput.position === pos
                            ? 'bg-white text-[#191F28] shadow-sm dark:bg-[#3182F6] dark:text-white'
                            : 'text-[#6B7684]'
                        }`}
                      >
                        {pos === 'long' ? copy.long : copy.short}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <NumberField
                    label={copy.spot}
                    value={optInput.spotIndex}
                    onChange={(v) => setOptInput((p) => ({ ...p, spotIndex: v }))}
                    step={1}
                    suffix="pt"
                  />
                  <NumberField
                    label={copy.strike}
                    value={optInput.strikeIndex}
                    onChange={(v) => setOptInput((p) => ({ ...p, strikeIndex: v }))}
                    step={KRX_CONTRACT_SPECS[optInput.contractType].strikeStep}
                    suffix="pt"
                  />
                  <NumberField
                    label={copy.days}
                    value={optInput.daysToExpiry}
                    onChange={(v) => setOptInput((p) => ({ ...p, daysToExpiry: Math.max(1, Math.round(v)) }))}
                    step={1}
                    min={1}
                    suffix={copy.daysSuffix}
                  />
                  <NumberField
                    label={copy.vkospi}
                    value={optInput.vkospiVol}
                    onChange={(v) => setOptInput((p) => ({ ...p, vkospiVol: Math.max(0.02, v) }))}
                    isPercent
                    step={0.5}
                  />
                  <NumberField
                    label={copy.cd91}
                    value={optInput.cd91Rate}
                    onChange={(v) => setOptInput((p) => ({ ...p, cd91Rate: v }))}
                    isPercent
                    step={0.1}
                  />
                  <NumberField
                    label={copy.divY}
                    value={optInput.dividendYield}
                    onChange={(v) => setOptInput((p) => ({ ...p, dividendYield: v }))}
                    isPercent
                    step={0.1}
                  />
                  <NumberField
                    label={copy.contracts}
                    value={optInput.contracts}
                    onChange={(v) => setOptInput((p) => ({ ...p, contracts: Math.max(1, Math.round(v)) }))}
                    step={1}
                    min={1}
                    suffix={copy.contractsSuffix}
                  />
                </div>
              </SectionCard>
            </div>

            <div className="space-y-6 xl:col-span-7">
              {/* Expiration Payoff SVG */}
              <SectionCard title={copy.optPayoffTitle} subtitle={copy.optPayoffSub}>
                <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-52 w-full overflow-visible">
                  {/* Zero P&L dashed line */}
                  <line
                    x1={padX}
                    x2={svgW - padX}
                    y1={zeroY}
                    y2={zeroY}
                    stroke="#8B95A1"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  {/* Strike vertical line */}
                  {optInput.strikeIndex >= minIdx && optInput.strikeIndex <= maxIdx && (
                    <line
                      x1={mapX(optInput.strikeIndex)}
                      x2={mapX(optInput.strikeIndex)}
                      y1={padY}
                      y2={svgH - padY}
                      stroke="#3182F6"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                      opacity="0.6"
                    />
                  )}
                  {/* Payoff Line */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#3182F6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Breakeven marker */}
                  {optOut.breakevenIndex >= minIdx && optOut.breakevenIndex <= maxIdx && (
                    <circle
                      cx={mapX(optOut.breakevenIndex)}
                      cy={zeroY}
                      r="5"
                      fill="#00B87C"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  )}
                  <text x={padX} y={svgH - 4} fontSize="11" fill="#8B95A1">
                    {minIdx.toFixed(1)} pt
                  </text>
                  <text
                    x={svgW - padX}
                    y={svgH - 4}
                    fontSize="11"
                    fill="#8B95A1"
                    textAnchor="end"
                  >
                    {maxIdx.toFixed(1)} pt
                  </text>
                  <text x={padX} y={padY - 4} fontSize="11" fill="#00B87C" fontWeight="700">
                    +{formatKrw(maxPnl)}
                  </text>
                  <text
                    x={svgW - padX}
                    y={padY - 4}
                    fontSize="11"
                    fill="#F04452"
                    fontWeight="700"
                    textAnchor="end"
                  >
                    BEP: {optOut.breakevenIndex.toFixed(2)} pt
                  </text>
                </svg>
              </SectionCard>

              {/* Spot x VKOSPI 5x5 Matrix */}
              <SectionCard title={copy.optMatrixTitle} subtitle={copy.optMatrixSub}>
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-[12px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                        <th className="py-2 text-left font-semibold">Index \ VKOSPI</th>
                        {optOut.volGrid.map((v, i) => (
                          <th key={i} className="px-2 py-2 font-semibold">
                            {formatPercent(v, 1)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                      {optOut.spotGrid.map((s, rIdx) => (
                        <tr key={rIdx}>
                          <td className="py-2 text-left font-bold text-[#4E5968] dark:text-[#D1D6DB]">
                            {s.toFixed(1)} pt
                          </td>
                          {optOut.priceMatrixPt[rIdx].map((val, cIdx) => {
                            const isCenter = rIdx === 2 && cIdx === 2;
                            return (
                              <td key={cIdx} className="p-1">
                                <div
                                  className={`rounded-xl py-1.5 font-bold ${
                                    isCenter
                                      ? 'bg-[#3182F6] text-white shadow-sm'
                                      : 'bg-[#F2F4F6] text-[#191F28] dark:bg-[#25272C] dark:text-[#F2F4F6]'
                                  }`}
                                >
                                  {val.toFixed(2)}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
