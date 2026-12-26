import React, { useMemo, useState } from 'react';
import {
  PORTFOLIO_PRESETS,
  PortfolioAsset,
  PortfolioInput,
  calculatePortfolio,
} from '../engine/portfolio';
import {
  HeroBanner,
  NumberField,
  SectionCard,
  formatNumber,
  formatPercent,
} from './FormControls';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { useI18n } from '../i18n/I18nContext';
import { Plus, RotateCcw, Scale, Trash2 } from 'lucide-react';

export const PortfolioView: React.FC = () => {
  const { lang } = useI18n();
  const [input, setInput] = useState<PortfolioInput>(PORTFOLIO_PRESETS[0].input);
  const output = useMemo(() => calculatePortfolio(input), [input]);

  const copy = {
    en: {
      title: 'Portfolio Risk, Return & VaR Lab',
      subtitle:
        'Markowitz mean-variance analytics, diversification benefit, Sharpe / Treynor / Jensen’s Alpha, and Parametric Value-at-Risk (VaR).',
      eyebrow: 'Expected Annual Portfolio Return',
      sharpeBadge: 'Sharpe',
      volLabel: 'Portfolio Volatility (σ)',
      divSaved: 'Diversification saved',
      betaAlphaLabel: 'Beta / Jensen’s Alpha',
      varLabel: '1-Yr VaR (95% / 99%)',
      macroTitle: 'Portfolio Settings & Market Benchmark',
      capitalLabel: input.currency === 'KRW' ? 'Investment Capital (만원)' : 'Investment Capital ($)',
      rfLabel: 'Risk-Free Rate (Rf)',
      benchLabel: 'Market Benchmark Return',
      corrLabel: 'Avg. Pairwise Correlation (ρ)',
      assetsTitle: 'Portfolio Holdings & Assumptions',
      assetsSub: 'Edit weights, expected returns, volatility, and beta in real time',
      normalizeBtn: 'Normalize to 100%',
      addAssetBtn: 'Add Asset',
      colName: 'Asset',
      colWeight: 'Weight %',
      colRet: 'Exp. Ret %',
      colVol: 'Vol (σ) %',
      colBeta: 'Beta',
      colRiskShare: 'Risk Share',
      chartTitle: 'Risk–Return Map & Efficient Frontier',
      chartSub: 'Blue dot marks your diversified portfolio; gray dots show individual holdings',
      riskTitle: 'Weight vs. Risk Contribution Breakdown',
      riskSub: 'Compare capital allocation weight against actual variance contribution',
      weightWord: 'Weight',
      riskWord: 'Risk',
      reset: 'Reset',
    },
    ko: {
      title: '포트폴리오 수익 · 리스크 · VaR 분석 랩',
      subtitle:
        '마코위츠 평균-분산 분석, 분산투자 위험 감소 효과, 샤프·트레이너·젠센 알파 및 95%/99% 최대손실예상액(VaR) 계산기.',
      eyebrow: '포트폴리오 연 기대수익률',
      sharpeBadge: '샤프지수',
      volLabel: '포트폴리오 변동성 (σ)',
      divSaved: '분산효과 위험 절감',
      betaAlphaLabel: '포트폴리오 베타 / 젠센 알파',
      varLabel: '연간 VaR (95% / 99%)',
      macroTitle: '포트폴리오 기본 설정 및 벤치마크',
      capitalLabel: input.currency === 'KRW' ? '총 투자금액 (만원)' : '총 투자금액 ($)',
      rfLabel: '무위험이자율 (Rf)',
      benchLabel: '시장 벤치마크 기대수익률',
      corrLabel: '자산 간 평균 상관계수 (ρ)',
      assetsTitle: '편입 자산 및 비중 설정',
      assetsSub: '자산 비중, 기대수익률, 변동성, 베타를 자유롭게 수정하거나 추가하세요',
      normalizeBtn: '비중 100% 자동 맞춤',
      addAssetBtn: '자산 추가',
      colName: '자산명',
      colWeight: '비중 %',
      colRet: '기대수익 %',
      colVol: '변동성 %',
      colBeta: '베타',
      colRiskShare: '위험기여도',
      chartTitle: '위험-수익 분포 및 효율적 투자선 (Efficient Frontier)',
      chartSub: '파란 점이 현재 분산 포트폴리오, 회색 점이 개별 편입 자산입니다',
      riskTitle: '자본 비중 vs. 실제 리스크 기여도',
      riskSub: '투자 비중 대비 각 자산이 전체 포트폴리오 변동성에 미치는 영향 비교',
      weightWord: '투자비중',
      riskWord: '리스크기여',
      reset: '초기화',
    },
    zh: {
      title: '投资组合收益、风险与 VaR 实验室',
      subtitle:
        '马科维茨均值-方差分析、分散化降险效应、夏普/特雷诺/詹森阿尔法及 95%/99% 在险价值 (VaR) 计算器。',
      eyebrow: '投资组合预期年化收益率',
      sharpeBadge: '夏普比率',
      volLabel: '组合年化波动率 (σ)',
      divSaved: '分散化降低波动',
      betaAlphaLabel: '组合 Beta / 詹森 Alpha',
      varLabel: '年度 VaR (95% / 99%)',
      macroTitle: '投资组合参数与市场基准',
      capitalLabel: input.currency === 'KRW' ? '投资本金 (万韩元)' : '投资本金 ($)',
      rfLabel: '无风险利率 (Rf)',
      benchLabel: '市场基准预期收益',
      corrLabel: '资产平均相关系数 (ρ)',
      assetsTitle: '持仓资产与权重配置',
      assetsSub: '实时调整资产权重、预期收益、波动率与 Beta',
      normalizeBtn: '权重归一化至 100%',
      addAssetBtn: '添加资产',
      colName: '资产名称',
      colWeight: '权重 %',
      colRet: '预期收益 %',
      colVol: '波动率 %',
      colBeta: 'Beta',
      colRiskShare: '风险贡献',
      chartTitle: '风险-收益分布与有效前沿 (Efficient Frontier)',
      chartSub: '蓝点代表当前分散化组合，灰点代表各单项资产',
      riskTitle: '资金权重 vs. 实际风险贡献',
      riskSub: '对比各资产的资金占比与对组合总方差的实际贡献',
      weightWord: '权重',
      riskWord: '风险贡献',
      reset: '重置',
    },
  }[lang];

  const formatMoney = (amount: number) => {
    if (input.currency === 'KRW') {
      if (Math.abs(amount) >= 10000) {
        return `${(amount / 10000).toFixed(2)}억원`;
      }
      return `${Math.round(amount).toLocaleString('ko-KR')}만원`;
    }
    return `$${Math.round(amount).toLocaleString('en-US')}`;
  };

  const updateAsset = (id: string, patch: Partial<PortfolioAsset>) => {
    setInput((prev) => ({
      ...prev,
      presetId: 'custom',
      assets: prev.assets.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  };

  const addAsset = () => {
    const nextId = String(Date.now());
    setInput((prev) => ({
      ...prev,
      presetId: 'custom',
      assets: [
        ...prev.assets,
        {
          id: nextId,
          name: lang === 'ko' ? '신규 자산' : lang === 'zh' ? '新增资产' : 'New Asset',
          weight: 0.1,
          expectedReturn: 0.08,
          volatility: 0.18,
          beta: 1.0,
        },
      ],
    }));
  };

  const removeAsset = (id: string) => {
    setInput((prev) => ({
      ...prev,
      presetId: 'custom',
      assets: prev.assets.length > 1 ? prev.assets.filter((a) => a.id !== id) : prev.assets,
    }));
  };

  const normalizeWeights = () => {
    const sum = input.assets.reduce((acc, a) => acc + Math.max(0, a.weight), 0);
    if (sum <= 0) return;
    setInput((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => ({
        ...a,
        weight: Number((Math.max(0, a.weight) / sum).toFixed(4)),
      })),
    }));
  };

  // SVG Risk-Return Scatter Geometry
  const svgW = 540;
  const svgH = 230;
  const padX = 46;
  const padY = 22;
  const allVols = [
    ...input.assets.map((a) => a.volatility),
    output.volatility,
    ...output.frontierCurve.map((f) => f.volatility),
  ];
  const allRets = [
    ...input.assets.map((a) => a.expectedReturn),
    output.expectedReturn,
    ...output.frontierCurve.map((f) => f.expectedReturn),
  ];
  const minV = Math.max(0, Math.min(...allVols) * 0.8);
  const maxV = Math.max(0.1, Math.max(...allVols) * 1.12);
  const minR = Math.min(0, Math.min(...allRets) * 0.8);
  const maxR = Math.max(0.05, Math.max(...allRets) * 1.15);

  const mapX = (v: number) => padX + ((v - minV) / Math.max(0.01, maxV - minV)) * (svgW - padX * 2);
  const mapY = (r: number) => padY + ((maxR - r) / Math.max(0.01, maxR - minR)) * (svgH - padY * 2);

  const frontierPath = output.frontierCurve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.volatility).toFixed(1)} ${mapY(pt.expectedReturn).toFixed(1)}`)
    .join(' ');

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
          <SpreadsheetToolbar
            filenameBase="damodaran-portfolio-risk"
            getSheets={() => [
              {
                sheetName: 'Portfolio_Holdings',
                rows: [
                  ['Asset', 'Normalized Weight', 'Expected Return', 'Volatility', 'Beta', 'Risk Contribution'],
                  ...output.normalizedAssets.map((a) => [
                    a.name,
                    a.normalizedWeight,
                    a.expectedReturn,
                    a.volatility,
                    a.beta,
                    a.riskContributionPct,
                  ]),
                ],
              },
              {
                sheetName: 'Portfolio_Summary',
                rows: [
                  ['Metric', 'Value'],
                  ['Expected Annual Return', output.expectedReturn],
                  ['Portfolio Volatility', output.volatility],
                  ['Diversification Benefit', output.diversificationBenefit],
                  ['Portfolio Beta', output.portfolioBeta],
                  ['Sharpe Ratio', output.sharpeRatio],
                  ['Treynor Ratio', output.treynorRatio],
                  ['Jensen Alpha', output.jensensAlpha],
                  ['Annual 95% VaR (%)', output.var95AnnualPct],
                  ['Annual 99% VaR (%)', output.var99AnnualPct],
                ],
              },
            ]}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/risk.xls"
            officialLabel="risk.xls"
          />
          <button
            onClick={() => setInput(PORTFOLIO_PRESETS[0].input)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {copy.reset}
          </button>
        </div>
      </div>

      {/* Preset Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {PORTFOLIO_PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => setInput(p.input)}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition active:scale-[0.97] ${
              input.presetId === p.id
                ? 'bg-[#3182F6] text-white shadow-sm'
                : 'bg-white text-[#4E5968] shadow-toss hover:text-[#191F28] dark:bg-[#1B1D21] dark:text-[#9EA6B2]'
            }`}
          >
            {p.name[lang]}
          </button>
        ))}
      </div>

      {/* Hero Summary Banner */}
      <HeroBanner
        eyebrow={copy.eyebrow}
        primaryValue={formatPercent(output.expectedReturn, 2)}
        badgeText={`${copy.sharpeBadge} ${formatNumber(output.sharpeRatio, 2)}`}
        badgeTone={output.sharpeRatio >= 0.5 ? 'green' : 'blue'}
        description={`${formatMoney(output.expectedAnnualProfit)} / yr · Treynor ${formatPercent(output.treynorRatio, 2)}`}
        secondaryMetrics={[
          {
            label: copy.volLabel,
            value: formatPercent(output.volatility, 2),
            subtext: `${copy.divSaved}: −${formatPercent(output.diversificationBenefit, 2)}`,
          },
          {
            label: copy.betaAlphaLabel,
            value: `${formatNumber(output.portfolioBeta, 2)} β`,
            subtext: `α: ${output.jensensAlpha >= 0 ? '+' : ''}${formatPercent(output.jensensAlpha, 2)}`,
          },
          {
            label: copy.varLabel,
            value: `−${formatPercent(output.var95AnnualPct, 1)}`,
            subtext: `95%: ${formatMoney(output.var95AnnualAmount)} · 99%: ${formatMoney(output.var99AnnualAmount)}`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Settings & Editable Holdings */}
        <div className="space-y-6 xl:col-span-7">
          <SectionCard title={copy.macroTitle}>
            <div className="mb-3 flex gap-1.5 rounded-2xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]">
              {(['KRW', 'USD'] as const).map((cur) => (
                <button
                  key={cur}
                  onClick={() =>
                    setInput((p) => ({
                      ...p,
                      currency: cur,
                      totalCapital: cur === 'KRW' ? 10000 : 100000,
                    }))
                  }
                  className={`flex-1 rounded-xl py-1.5 text-[12px] font-bold transition ${
                    input.currency === cur
                      ? 'bg-white text-[#3182F6] shadow-sm dark:bg-[#3182F6] dark:text-white'
                      : 'text-[#6B7684]'
                  }`}
                >
                  {cur === 'KRW' ? 'KRW (원 / 만원)' : 'USD ($)'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              <NumberField
                label={copy.capitalLabel}
                value={input.totalCapital}
                onChange={(v) => setInput((p) => ({ ...p, totalCapital: Math.max(1, v) }))}
                step={input.currency === 'KRW' ? 1000 : 10000}
              />
              <NumberField
                label={copy.rfLabel}
                value={input.riskFreeRate}
                onChange={(v) => setInput((p) => ({ ...p, riskFreeRate: v }))}
                isPercent
                step={0.1}
              />
              <NumberField
                label={copy.benchLabel}
                value={input.benchmarkReturn}
                onChange={(v) => setInput((p) => ({ ...p, benchmarkReturn: v }))}
                isPercent
                step={0.25}
              />
              <NumberField
                label={copy.corrLabel}
                value={input.avgCorrelation}
                onChange={(v) => setInput((p) => ({ ...p, avgCorrelation: Math.max(-0.5, Math.min(0.99, v)) }))}
                step={0.05}
                min={-0.5}
                max={0.99}
              />
            </div>
          </SectionCard>

          <SectionCard
            title={copy.assetsTitle}
            subtitle={copy.assetsSub}
            action={
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={normalizeWeights}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#E8F3FF] px-3 py-1.5 text-[12px] font-bold text-[#1B64DA] transition active:scale-[0.98] hover:bg-[#D4E7FF] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]"
                >
                  <Scale className="h-3.5 w-3.5" /> {copy.normalizeBtn}
                </button>
                <button
                  onClick={addAsset}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#3182F6] px-3 py-1.5 text-[12px] font-bold text-white shadow-sm transition active:scale-[0.98] hover:bg-[#1B64DA]"
                >
                  <Plus className="h-3.5 w-3.5" /> {copy.addAssetBtn}
                </button>
              </div>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2 pr-2 font-semibold">{copy.colName}</th>
                    <th className="px-1.5 py-2 text-right font-semibold">{copy.colWeight}</th>
                    <th className="px-1.5 py-2 text-right font-semibold">{copy.colRet}</th>
                    <th className="px-1.5 py-2 text-right font-semibold">{copy.colVol}</th>
                    <th className="px-1.5 py-2 text-right font-semibold">{copy.colBeta}</th>
                    <th className="px-1.5 py-2 text-right font-semibold text-[#3182F6]">
                      {copy.colRiskShare}
                    </th>
                    <th className="w-8 py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {input.assets.map((asset) => {
                    const norm = output.normalizedAssets.find((n) => n.id === asset.id);
                    return (
                      <tr key={asset.id}>
                        <td className="py-2 pr-2">
                          <input
                            type="text"
                            value={asset.name}
                            onChange={(e) => updateAsset(asset.id, { name: e.target.value })}
                            className="w-full min-w-[120px] rounded-xl bg-[#F2F4F6] px-2.5 py-1.5 text-[12px] font-semibold text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                          />
                        </td>
                        <td className="px-1.5 py-2">
                          <input
                            type="number"
                            step={5}
                            value={Number((asset.weight * 100).toFixed(1))}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value);
                              if (!Number.isNaN(v)) updateAsset(asset.id, { weight: Math.max(0, v / 100) });
                            }}
                            className="w-16 rounded-xl bg-[#F2F4F6] px-2 py-1.5 text-right font-bold text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                          />
                        </td>
                        <td className="px-1.5 py-2">
                          <input
                            type="number"
                            step={0.5}
                            value={Number((asset.expectedReturn * 100).toFixed(1))}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value);
                              if (!Number.isNaN(v)) updateAsset(asset.id, { expectedReturn: v / 100 });
                            }}
                            className="w-16 rounded-xl bg-[#F2F4F6] px-2 py-1.5 text-right font-semibold text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                          />
                        </td>
                        <td className="px-1.5 py-2">
                          <input
                            type="number"
                            step={1}
                            value={Number((asset.volatility * 100).toFixed(1))}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value);
                              if (!Number.isNaN(v)) updateAsset(asset.id, { volatility: Math.max(0.005, v / 100) });
                            }}
                            className="w-16 rounded-xl bg-[#F2F4F6] px-2 py-1.5 text-right font-semibold text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                          />
                        </td>
                        <td className="px-1.5 py-2">
                          <input
                            type="number"
                            step={0.05}
                            value={asset.beta}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value);
                              if (!Number.isNaN(v)) updateAsset(asset.id, { beta: v });
                            }}
                            className="w-16 rounded-xl bg-[#F2F4F6] px-2 py-1.5 text-right font-semibold text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                          />
                        </td>
                        <td className="px-1.5 py-2 text-right font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                          {norm ? formatPercent(norm.riskContributionPct, 1) : '—'}
                        </td>
                        <td className="py-2 text-right">
                          <button
                            onClick={() => removeAsset(asset.id)}
                            className="rounded-lg p-1 text-[#8B95A1] transition hover:bg-[#FFECEE] hover:text-[#F04452]"
                            aria-label="Remove asset"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-3 text-right text-[12px] font-semibold text-[#6B7684]">
              Total Raw Weight:{' '}
              <span
                className={
                  Math.abs(output.totalWeight - 1) < 0.005
                    ? 'text-[#008C5F] dark:text-[#3EE0A8]'
                    : 'text-[#F04452]'
                }
              >
                {formatPercent(output.totalWeight, 1)}
              </span>
            </div>
          </SectionCard>
        </div>

        {/* Right: Efficient Frontier Scatter & Risk Contribution */}
        <div className="space-y-6 xl:col-span-5">
          <SectionCard title={copy.chartTitle} subtitle={copy.chartSub}>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-56 w-full overflow-visible">
              {/* Frontier Curve */}
              {frontierPath && (
                <path
                  d={frontierPath}
                  fill="none"
                  stroke="#3182F6"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  opacity="0.55"
                />
              )}
              {/* Individual Assets */}
              {input.assets.map((a) => (
                <g key={a.id}>
                  <circle
                    cx={mapX(a.volatility)}
                    cy={mapY(a.expectedReturn)}
                    r="5.5"
                    fill="#8B95A1"
                    opacity="0.75"
                  />
                  <text
                    x={mapX(a.volatility) + 8}
                    y={mapY(a.expectedReturn) + 3}
                    fontSize="10"
                    fill="#6B7684"
                  >
                    {a.name.slice(0, 14)}
                  </text>
                </g>
              ))}
              {/* Portfolio Dot */}
              <circle
                cx={mapX(output.volatility)}
                cy={mapY(output.expectedReturn)}
                r="8.5"
                fill="#3182F6"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={mapX(output.volatility)}
                y={mapY(output.expectedReturn) - 13}
                fontSize="11"
                fontWeight="800"
                fill="#3182F6"
                textAnchor="middle"
              >
                Portfolio ({formatPercent(output.expectedReturn, 1)})
              </text>
              {/* Axis labels */}
              <text x={padX} y={svgH - 2} fontSize="10" fill="#8B95A1">
                σ {formatPercent(minV, 0)}
              </text>
              <text x={svgW - padX} y={svgH - 2} fontSize="10" fill="#8B95A1" textAnchor="end">
                σ {formatPercent(maxV, 0)}
              </text>
              <text x={4} y={padY + 4} fontSize="10" fill="#8B95A1">
                {formatPercent(maxR, 0)}
              </text>
            </svg>
          </SectionCard>

          <SectionCard title={copy.riskTitle} subtitle={copy.riskSub}>
            <div className="space-y-4">
              {output.normalizedAssets.map((a) => (
                <div key={a.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold text-[#191F28] dark:text-white">{a.name}</span>
                    <span className="tabular-nums text-[#6B7684] dark:text-[#9EA6B2]">
                      {copy.weightWord} {formatPercent(a.normalizedWeight, 1)} ·{' '}
                      <strong className="text-[#3182F6]">
                        {copy.riskWord} {formatPercent(a.riskContributionPct, 1)}
                      </strong>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-2 overflow-hidden rounded-full bg-[#F2F4F6] dark:bg-[#25272C]">
                      <div
                        className="h-full rounded-full bg-[#8B95A1]"
                        style={{ width: `${Math.min(100, a.normalizedWeight * 100)}%` }}
                      />
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#F2F4F6] dark:bg-[#25272C]">
                      <div
                        className="h-full rounded-full bg-[#3182F6]"
                        style={{ width: `${Math.min(100, Math.max(0, a.riskContributionPct) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
