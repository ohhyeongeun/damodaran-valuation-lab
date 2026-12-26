export type Language = 'en' | 'ko' | 'zh';

export interface TranslationDict {
  app: {
    title: string;
    subtitle: string;
    resetDefaults: string;
    footerPrefix: string;
    footerAuthor: string;
    footerSuffix: string;
    tabs: {
      fcff: { label: string; short: string };
      wacc: { label: string; short: string };
      rd: { label: string; short: string };
      lease: { label: string; short: string };
      options: { label: string; short: string };
      ddm: { label: string; short: string };
      license: { label: string; short: string };
    };
  };
  fcff: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    errorWaccGrowth: string;
    kpiValuePerShare: string;
    kpiMarketPrice: string;
    kpiUpside: string;
    kpiUndervalued: string;
    kpiOvervalued: string;
    kpiEv: string;
    kpiPvTvShare: string;
    kpiEquityCommon: string;
    kpiTermReinv: string;
    secOperatingTitle: string;
    secOperatingSub: string;
    secBridgeTitle: string;
    baseRevenues: string;
    salesToCap: string;
    revGrowth1To5: string;
    termGrowth: string;
    curMargin: string;
    targetMargin: string;
    yrsToMargin: string;
    termRoic: string;
    effTax: string;
    margTax: string;
    initWacc: string;
    termWacc: string;
    cash: string;
    totalDebt: string;
    minority: string;
    nonOpAssets: string;
    empOptions: string;
    sharesOut: string;
    curPrice: string;
    probFailure: string;
    chartTitle: string;
    chartSub: string;
    nominalFcff: string;
    pvFcff: string;
    tableTitle: string;
    colYear: string;
    colGrowth: string;
    colRevenue: string;
    colMargin: string;
    colEbitAfterTax: string;
    colReinv: string;
    colFcff: string;
    colWacc: string;
    colPv: string;
    yearPrefix: string;
    terminal: string;
    sensTitle: string;
    sensSub: string;
    sensCorner: string;
    yrsSuffix: string;
  };
  wacc: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    kpiWacc: string;
    kpiEquityDebtSplit: string;
    kpiKe: string;
    kpiLeveredBeta: string;
    kpiKdAfter: string;
    kpiPreTax: string;
    kpiMvDebt: string;
    kpiCoverage: string;
    secKeTitle: string;
    rf: string;
    matureErp: string;
    crp: string;
    unleveredBeta: string;
    margTax: string;
    mktCap: string;
    secDebtTitle: string;
    largeCap: string;
    smallCap: string;
    bookDebt: string;
    intExp: string;
    ebit: string;
    avgMaturity: string;
    countrySpread: string;
    overrideSpread: string;
    customSpread: string;
    secCapStructTitle: string;
    equityLabel: string;
    debtLabel: string;
    deRatio: string;
    companySpread: string;
    ratingTableTitle: string;
    ratingTableSub: string;
    colRating: string;
    colMinCov: string;
    colMaxCov: string;
    colSpread: string;
  };
  rd: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    kpiAsset: string;
    kpiAssetSub: string;
    kpiAmort: string;
    kpiAmortSub: string;
    kpiAdjEbit: string;
    kpiDelta: string;
    kpiAdjEquity: string;
    kpiTaxEffect: string;
    secInputsTitle: string;
    amortLife: string;
    curRd: string;
    repEbit: string;
    repEquity: string;
    margTax: string;
    secHistTitle: string;
    histLabel: string;
    tableTitle: string;
    tableSub: string;
    colPeriod: string;
    colRdExp: string;
    colUnamortPct: string;
    colUnamortVal: string;
    colAmortThisYr: string;
    currentRow: string;
    yearAgoRow: string;
    totalRow: string;
  };
  lease: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    kpiDebtVal: string;
    kpiLifeSub: string;
    kpiAdjDebt: string;
    kpiBookDebtSub: string;
    kpiAdjEbitDep: string;
    kpiImpDep: string;
    kpiAdjEbitInt: string;
    kpiImpInt: string;
    secInputsTitle: string;
    preTaxKd: string;
    curLeaseExp: string;
    repEbit: string;
    repBookDebt: string;
    secCommitTitle: string;
    yrCommit: string;
    beyondYr5: string;
    tableTitle: string;
    tableSub: string;
    colPeriod: string;
    colCommit: string;
    colDf: string;
    colPv: string;
    totalDebtVal: string;
  };
  options: {
    title: string;
    modes: {
      employee: {
        title: string;
        sLabel: string;
        kLabel: string;
        tLabel: string;
        yLabel: string;
        desc: string;
      };
      patent: {
        title: string;
        sLabel: string;
        kLabel: string;
        tLabel: string;
        yLabel: string;
        desc: string;
      };
      distressed: {
        title: string;
        sLabel: string;
        kLabel: string;
        tLabel: string;
        yLabel: string;
        desc: string;
      };
    };
    kpiEquityCall: string;
    kpiPatentVal: string;
    kpiCallPerOpt: string;
    kpiIntrinsic: string;
    kpiTimeVal: string;
    kpiTotalOptVal: string;
    kpiTotalOptSub: string;
    kpiImpliedDebt: string;
    kpiImpliedYtm: string;
    kpiStaticNpv: string;
    kpiStaticNpvSub: string;
    kpiPutVal: string;
    kpiDelta: string;
    secParamsTitle: string;
    rf: string;
    vol: string;
    sharesOut: string;
    optsOut: string;
    applyDilution: string;
    secGreeksTitle: string;
    greeks: {
      delta: string;
      gamma: string;
      vega: string;
      theta: string;
      rho: string;
      nd2: string;
    };
  };
  ddm: {
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    errorKeGrowth: string;
    kpiIntrinsic: string;
    kpiMarketPrice: string;
    kpiUpside: string;
    kpiImpliedPe: string;
    kpiJustPe: string;
    kpiJustPeSub: string;
    kpiJustPbPs: string;
    secInputsTitle: string;
    twoStage: string;
    hModel: string;
    curEps: string;
    curPrice: string;
    curPayout: string;
    stablePayout: string;
    highGrowth: string;
    highGrowthYrs: string;
    stableGrowth: string;
    ke: string;
    roe: string;
    netMargin: string;
    tableTitle: string;
    tableSub: string;
    colYear: string;
    colEps: string;
    colCf: string;
    colPv: string;
    termValue: string;
  };
  license: {
    title: string;
    subtitle: string;
    policyTitle: string;
    policySub: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    p4Title: string;
    p4Desc: string;
    safeTitle: string;
    safeSub: string;
    safeBody1: string;
    safeBodyStrong: string;
    safeBody2: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    btnSpreadsheets: string;
    btnDatasets: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    app: {
      title: 'Damodaran Valuation Lab',
      subtitle: 'Open-Source Corporate Finance & Valuation Toolkit',
      resetDefaults: 'Reset Defaults',
      footerPrefix: 'Methodologies inspired by ',
      footerAuthor: 'Prof. Aswath Damodaran (NYU Stern)',
      footerSuffix:
        '. Independent non-commercial open-source implementation (MIT License). No proprietary spreadsheets or third-party datasets redistributed.',
      tabs: {
        fcff: { label: 'FCFF Ginzu DCF', short: 'FCFF DCF' },
        wacc: { label: 'WACC & Rating', short: 'WACC' },
        rd: { label: 'R&D Converter', short: 'R&D' },
        lease: { label: 'Lease Converter', short: 'Leases' },
        options: { label: 'Options / Real Opt.', short: 'Options' },
        ddm: { label: 'DDM / FCFE & Mult.', short: 'DDM/FCFE' },
        license: { label: 'License & Source', short: 'License' },
      },
    },
    fcff: {
      title: 'FCFF Ginzu DCF Valuation Model',
      subtitlePrefix: "Inspired by Damodaran's ",
      subtitleSuffix: ' — 10-year dynamic growth, margin, tax & WACC convergence + Terminal Value.',
      errorWaccGrowth: 'Terminal WACC must be strictly greater than Terminal Growth Rate.',
      kpiValuePerShare: 'Estimated Value / Share',
      kpiMarketPrice: 'Market Price',
      kpiUpside: 'Implied Upside / Downside',
      kpiUndervalued: 'Undervalued vs Price',
      kpiOvervalued: 'Overvalued vs Price',
      kpiEv: 'Value of Operating Assets (EV)',
      kpiPvTvShare: 'PV(TV) Share',
      kpiEquityCommon: 'Equity Value (Common)',
      kpiTermReinv: 'Term Reinv. Rate',
      secOperatingTitle: 'Operating & Growth Drivers',
      secOperatingSub: 'All monetary values in $ Millions',
      secBridgeTitle: 'Balance Sheet & Equity Bridge',
      baseRevenues: 'Base Revenues ($M)',
      salesToCap: 'Sales / Capital Ratio',
      revGrowth1To5: 'Rev. Growth (Y1–Y5)',
      termGrowth: 'Terminal Growth (g)',
      curMargin: 'Current EBIT Margin',
      targetMargin: 'Target EBIT Margin',
      yrsToMargin: 'Years to Target Margin',
      termRoic: 'Terminal ROIC',
      effTax: 'Effective Tax Rate',
      margTax: 'Marginal Tax Rate',
      initWacc: 'Initial WACC (Y1–Y5)',
      termWacc: 'Terminal WACC',
      cash: 'Cash & Marketable Sec.',
      totalDebt: 'Total Debt ($M)',
      minority: 'Minority Interests',
      nonOpAssets: 'Non-Operating Assets',
      empOptions: 'Employee Options Val.',
      sharesOut: 'Shares Out. (M)',
      curPrice: 'Current Share Price',
      probFailure: 'Prob. of Failure',
      chartTitle: 'Projected FCFF vs. Present Value of FCFF (Years 1–10)',
      chartSub: 'Bars compare nominal Free Cash Flow to the Firm (indigo) against discounted PV (emerald)',
      nominalFcff: 'Nominal FCFF',
      pvFcff: 'PV of FCFF',
      tableTitle: '10-Year + Terminal Projection Schedule ($M)',
      colYear: 'Year',
      colGrowth: 'Growth',
      colRevenue: 'Revenue',
      colMargin: 'Margin',
      colEbitAfterTax: 'EBIT(1-t)',
      colReinv: 'Reinv.',
      colFcff: 'FCFF',
      colWacc: 'WACC',
      colPv: 'PV',
      yearPrefix: 'Year',
      terminal: 'Terminal',
      sensTitle: 'Sensitivity Matrix — Estimated Value per Share ($)',
      sensSub: 'Rows: Terminal WACC (±1.0%) | Columns: Terminal Growth Rate (±1.0%)',
      sensCorner: 'WACC \\ Term g',
      yrsSuffix: 'yrs',
    },
    wacc: {
      title: 'WACC, Bottom-Up Beta & Synthetic Credit Rating',
      subtitlePrefix: "Inspired by Damodaran's ",
      subtitleSuffix:
        ' — CAPM, Hamada levered beta, interest-coverage synthetic rating, and market value of debt.',
      kpiWacc: 'Weighted Avg. Cost of Capital',
      kpiEquityDebtSplit: 'Equity / Debt Weights',
      kpiKe: 'Cost of Equity (CAPM)',
      kpiLeveredBeta: 'Levered Beta',
      kpiKdAfter: 'After-Tax Cost of Debt',
      kpiPreTax: 'Pre-tax',
      kpiMvDebt: 'Est. Market Value of Debt',
      kpiCoverage: 'Interest Coverage',
      secKeTitle: 'Cost of Equity & Capital Structure',
      rf: 'Risk-Free Rate (Rf)',
      matureErp: 'Mature Market ERP',
      crp: 'Country Risk Premium',
      unleveredBeta: 'Unlevered Beta (βu)',
      margTax: 'Marginal Tax Rate',
      mktCap: 'Market Cap Equity ($M)',
      secDebtTitle: 'Synthetic Rating & Debt Inputs',
      largeCap: 'Large Cap (> $5B)',
      smallCap: 'Small / Risky (≤ $5B)',
      bookDebt: 'Book Value of Debt ($M)',
      intExp: 'Interest Expense ($M)',
      ebit: 'Operating Income EBIT ($M)',
      avgMaturity: 'Avg. Debt Maturity',
      countrySpread: 'Country Default Spread',
      overrideSpread: 'Override default spread',
      customSpread: 'Custom Spread',
      secCapStructTitle: 'Capital Structure & WACC Contribution',
      equityLabel: 'Equity',
      debtLabel: 'Debt',
      deRatio: 'D / E Ratio (Market Value)',
      companySpread: 'Company Default Spread',
      ratingTableTitle: 'Synthetic Rating Table',
      ratingTableSub:
        'Illustrative baseline spreads. Highlighted row matches current Interest Coverage Ratio.',
      colRating: 'Rating',
      colMinCov: 'Min Coverage',
      colMaxCov: 'Max Coverage',
      colSpread: 'Default Spread',
    },
    rd: {
      title: 'R&D Expense Capitalization Converter',
      subtitlePrefix: "Inspired by Damodaran's ",
      subtitleSuffix:
        ' — reclassifies R&D from an operating expense into a capital asset to restate EBIT & Book Equity.',
      kpiAsset: 'Value of Research Asset',
      kpiAssetSub: 'Added to Book Equity & Invested Capital',
      kpiAmort: 'Current Year Amortization',
      kpiAmortSub: 'amortizable life',
      kpiAdjEbit: 'Adjusted Operating Income',
      kpiDelta: 'Delta',
      kpiAdjEquity: 'Adjusted Book Equity',
      kpiTaxEffect: 'Tax Effect',
      secInputsTitle: 'Company Financials & R&D Life',
      amortLife: 'Amortizable Life (Years)',
      curRd: 'Current Year R&D ($M)',
      repEbit: 'Reported EBIT ($M)',
      repEquity: 'Reported Book Equity ($M)',
      margTax: 'Marginal Tax Rate',
      secHistTitle: 'Historical R&D Expenses ($M)',
      histLabel: 'Year -{n} R&D',
      tableTitle: 'R&D Capitalization & Amortization Schedule ($M)',
      tableSub: 'Straight-line amortization over the chosen research life',
      colPeriod: 'Period',
      colRdExp: 'R&D Expense',
      colUnamortPct: 'Unamortized %',
      colUnamortVal: 'Unamortized Value',
      colAmortThisYr: 'Amortization (This Yr)',
      currentRow: 'Current (t = 0)',
      yearAgoRow: 'Year -{n}',
      totalRow: 'Total',
    },
    lease: {
      title: 'Operating Lease to Debt Converter',
      subtitlePrefix: "Inspired by Damodaran's ",
      subtitleSuffix:
        ' — discounts future operating lease commitments at pre-tax cost of debt to compute Debt Value of Leases and Adjusted EBIT.',
      kpiDebtVal: 'Debt Value of Leases',
      kpiLifeSub: 'Total implied lease life',
      kpiAdjDebt: 'Adjusted Total Debt',
      kpiBookDebtSub: 'Book Debt + Leases',
      kpiAdjEbitDep: 'Adjusted EBIT (Dep. Method)',
      kpiImpDep: 'Imputed Dep.',
      kpiAdjEbitInt: 'Adjusted EBIT (Int. Approx.)',
      kpiImpInt: 'Imputed Interest',
      secInputsTitle: 'Lease Discount Rate & Financials',
      preTaxKd: 'Pre-Tax Cost of Debt',
      curLeaseExp: 'Current Lease Expense',
      repEbit: 'Reported EBIT ($M)',
      repBookDebt: 'Reported Book Debt ($M)',
      secCommitTitle: 'Future Operating Lease Commitments ($M)',
      yrCommit: 'Year {n} Commitment',
      beyondYr5: 'Beyond Year 5 (Lump Sum)',
      tableTitle: 'Present Value Breakdown of Lease Commitments ($M)',
      tableSub: 'Commitments beyond Year 5 are converted into an annuity over embedded years',
      colPeriod: 'Period',
      colCommit: 'Commitment',
      colDf: 'Discount Factor',
      colPv: 'Present Value',
      totalDebtVal: 'Total Debt Value',
    },
    options: {
      title: 'Black-Scholes-Merton & Real Options Valuation',
      modes: {
        employee: {
          title: 'Employee Stock Options',
          sLabel: 'Current Stock Price (S)',
          kLabel: 'Exercise / Strike Price (K)',
          tLabel: 'Avg. Maturity (T)',
          yLabel: 'Dividend Yield (y)',
          desc: 'Black-Scholes-Merton with iterative warrant dilution adjustment (Damodaran fcfeginzu / empopt).',
        },
        patent: {
          title: 'Real Option: Patent / Delay',
          sLabel: 'PV of Expected Cash Flows ($M)',
          kLabel: 'Development Cost ($M)',
          tLabel: 'Patent Life (Years)',
          yLabel: 'Cost of Delay (1/Life)',
          desc: 'Values a product patent or natural resource reserve as a call option to delay investment (optval.xls).',
        },
        distressed: {
          title: 'Equity as Call Option (Distressed)',
          sLabel: 'Value of Firm Assets ($M)',
          kLabel: 'Face Value of Debt ($M)',
          tLabel: 'Debt Duration (Years)',
          yLabel: 'Asset Payout / Leakage',
          desc: 'Values equity in a deeply distressed firm as a call option on firm assets (optval.xls).',
        },
      },
      kpiEquityCall: 'Equity Value (Call)',
      kpiPatentVal: 'Value of Patent / Option',
      kpiCallPerOpt: 'Call Value / Option',
      kpiIntrinsic: 'Intrinsic',
      kpiTimeVal: 'Time Val',
      kpiTotalOptVal: 'Total Value of Options',
      kpiTotalOptSub: 'Subtract from Equity Value',
      kpiImpliedDebt: 'Implied Market Value of Debt',
      kpiImpliedYtm: 'Implied YTM',
      kpiStaticNpv: 'Static NPV (S − K)',
      kpiStaticNpvSub: 'Option value captures upside flexibility',
      kpiPutVal: 'Put Value (BSM)',
      kpiDelta: 'Call Delta (Δ)',
      secParamsTitle: 'Option Parameters',
      rf: 'Risk-Free Rate (r)',
      vol: 'Volatility (σ)',
      sharesOut: 'Shares Out. (M)',
      optsOut: 'Options Out. (M)',
      applyDilution: 'Apply iterative warrant dilution adjustment',
      secGreeksTitle: 'Option Greeks & Diagnostics',
      greeks: {
        delta: '∂C / ∂S',
        gamma: '∂²C / ∂S²',
        vega: 'Per +1% σ',
        theta: 'Annual decay',
        rho: 'Per +1% r',
        nd2: 'Risk-neutral ITM prob.',
      },
    },
    ddm: {
      title: 'DDM / FCFE Equity Valuation & Fundamental Multiples',
      subtitlePrefix: "Inspired by Damodaran's ",
      subtitleSuffix:
        ' — 2-Stage & H-Model equity valuation plus justified P/E, P/B, and P/S multiples.',
      errorKeGrowth: 'Cost of Equity must be strictly greater than Stable Growth Rate.',
      kpiIntrinsic: 'Intrinsic Value / Share',
      kpiMarketPrice: 'Market Price',
      kpiUpside: 'Implied Upside / Downside',
      kpiImpliedPe: 'Implied Trailing P/E',
      kpiJustPe: 'Justified Leading P/E',
      kpiJustPeSub: 'Stable Payout / (Ke − g)',
      kpiJustPbPs: 'Justified P/B | P/S',
      secInputsTitle: 'Equity Cash Flow & Growth Inputs',
      twoStage: '2-Stage Model',
      hModel: 'H-Model (Linear Fade)',
      curEps: 'Current EPS ($)',
      curPrice: 'Current Share Price',
      curPayout: 'Current Payout / FCFE %',
      stablePayout: 'Stable Payout / FCFE %',
      highGrowth: 'High Growth Rate',
      highGrowthYrs: 'High Growth Years',
      stableGrowth: 'Stable Growth Rate',
      ke: 'Cost of Equity (Ke)',
      roe: 'Return on Equity (ROE)',
      netMargin: 'Net Profit Margin',
      tableTitle: 'Projected Dividends / FCFE per Share ($)',
      tableSub: 'PV of High-Growth Stage vs. PV of Terminal Value',
      colYear: 'Year',
      colEps: 'EPS',
      colCf: 'Div / FCFE',
      colPv: 'Present Value',
      termValue: 'Terminal Value',
    },
    license: {
      title: 'License, Attribution & Deployment Compliance',
      subtitle: 'License review and source attribution for',
      policyTitle: "Prof. Aswath Damodaran's Official Site Policy",
      policySub: "Based on 'Guide to Site' on NYU Stern Damodaran Online",
      p1Title: 'Free Educational & Professional Use:',
      p1Desc:
        'You are welcome to use the methodologies and models freely for personal study, academic research, and professional valuation work.',
      p2Title: 'Attribution Required:',
      p2Desc:
        'Acknowledge the parentage/source (Prof. Aswath Damodaran, Stern School of Business, NYU) when referencing the models.',
      p3Title: 'No Commercial Exploitation:',
      p3Desc:
        'Reselling or commercially exploiting Prof. Damodaran’s original Excel spreadsheets or compiled datasets is prohibited.',
      p4Title: 'Third-Party Data Restrictions:',
      p4Desc:
        'Raw company-level datasets are restricted by commercial providers (Bloomberg, S&P Capital IQ) and are therefore NOT bundled in this app.',
      safeTitle: 'Why This App Is Safe to Open-Source & Deploy',
      safeSub: 'MIT License (Original Code) + Strict Non-Redistribution Architecture',
      safeBody1:
        'This application implements standard corporate finance & valuation formulas (FCFF DCF, CAPM/Hamada Beta, R&D capitalization, operating lease conversion, Black-Scholes-Merton, DDM/FCFE) as an ',
      safeBodyStrong: 'independent TypeScript/React open-source implementation from scratch',
      safeBody2: ' for non-commercial educational use.',
      disclaimerTitle: 'Non-Affiliation Disclaimer',
      disclaimerBody:
        'This project is an independent open-source educational toolkit and is not affiliated with, endorsed by, or sponsored by Professor Aswath Damodaran or New York University Stern School of Business.',
      btnSpreadsheets: 'Official Spreadsheets',
      btnDatasets: 'Official Annual Datasets',
    },
  },

  ko: {
    app: {
      title: '다모다란 밸류에이션 랩',
      subtitle: '오픈소스 기업재무 · 가치평가 툴킷',
      resetDefaults: '기본값 초기화',
      footerPrefix: '모델 방법론 출처: ',
      footerAuthor: 'Aswath Damodaran 교수 (NYU Stern)',
      footerSuffix:
        '. 독립 비상업적 오픈소스 구현체 (MIT 라이선스). 원본 엑셀 파일이나 제3자 유료 데이터셋을 재배포하지 않습니다.',
      tabs: {
        fcff: { label: 'FCFF Ginzu DCF', short: 'FCFF' },
        wacc: { label: 'WACC · 신용등급', short: 'WACC' },
        rd: { label: 'R&D 자산화', short: 'R&D' },
        lease: { label: '운용리스 부채화', short: '리스' },
        options: { label: '옵션 · 실물옵션', short: '옵션' },
        ddm: { label: 'DDM · FCFE · 멀티플', short: 'DDM' },
        license: { label: '라이선스 · 출처', short: '라이선스' },
      },
    },
    fcff: {
      title: 'FCFF Ginzu DCF 가치평가 모델',
      subtitlePrefix: 'Damodaran 교수의 ',
      subtitleSuffix: ' 기반 — 10년 동적 성장률·영업이익률·세율·WACC 수렴 및 영구가치(Terminal Value) 산출.',
      errorWaccGrowth: '영구 WACC는 영구 성장률(Terminal Growth Rate)보다 반드시 커야 합니다.',
      kpiValuePerShare: '주당 추정 내재가치',
      kpiMarketPrice: '현재 주가',
      kpiUpside: '상승 / 하락 여력',
      kpiUndervalued: '현재 주가 대비 저평가',
      kpiOvervalued: '현재 주가 대비 고평가',
      kpiEv: '영업자산 가치 (EV)',
      kpiPvTvShare: '영구가치 비중',
      kpiEquityCommon: '보통주 주주가치',
      kpiTermReinv: '영구 재투자율',
      secOperatingTitle: '영업 및 성장 가정',
      secOperatingSub: '모든 금액 단위: 백만 달러 ($M)',
      secBridgeTitle: '재무상태표 및 주주가치 브리지',
      baseRevenues: '기준 매출액 ($M)',
      salesToCap: '매출/자본 비율',
      revGrowth1To5: '매출 성장률 (1~5년)',
      termGrowth: '영구 성장률 (g)',
      curMargin: '현재 영업이익률',
      targetMargin: '목표 영업이익률',
      yrsToMargin: '목표 마진 도달 연수',
      termRoic: '영구 ROIC',
      effTax: '유효 법인세율',
      margTax: '한계 법인세율',
      initWacc: '초기 WACC (1~5년)',
      termWacc: '영구 WACC',
      cash: '현금 및 현금성자산',
      totalDebt: '총부채 ($M)',
      minority: '비지배지분',
      nonOpAssets: '비영업자산',
      empOptions: '임직원 스톡옵션 가치',
      sharesOut: '발행주식수 (백만주)',
      curPrice: '현재 주가 ($)',
      probFailure: '부실(파산) 확률',
      chartTitle: '추정 FCFF vs. FCFF 현재가치 (1~10년)',
      chartSub: '명목 기업잉여현금흐름(인디고)과 할인된 현재가치(에메랄드) 비교',
      nominalFcff: '명목 FCFF',
      pvFcff: 'FCFF 현재가치',
      tableTitle: '10년 + 영구연도 현금흐름 추정표 ($M)',
      colYear: '연도',
      colGrowth: '성장률',
      colRevenue: '매출액',
      colMargin: '영업이익률',
      colEbitAfterTax: '세후영업이익',
      colReinv: '재투자',
      colFcff: 'FCFF',
      colWacc: 'WACC',
      colPv: '현재가치',
      yearPrefix: 'Year',
      terminal: '영구연도',
      sensTitle: '민감도 분석표 — 주당 추정 가치 ($)',
      sensSub: '행: 영구 WACC (±1.0%) | 열: 영구 성장률 (±1.0%)',
      sensCorner: 'WACC \\ 영구 g',
      yrsSuffix: '년',
    },
    wacc: {
      title: 'WACC, 상향식 베타 및 합성 신용등급',
      subtitlePrefix: 'Damodaran 교수의 ',
      subtitleSuffix: ' 기반 — CAPM, Hamada 레버드 베타, 이자보상배율 합성 신용등급, 부채 시장가치 추정.',
      kpiWacc: '가중평균자본비용 (WACC)',
      kpiEquityDebtSplit: '자기자본 / 부채 비중',
      kpiKe: '자기자본비용 (CAPM)',
      kpiLeveredBeta: '레버드 베타',
      kpiKdAfter: '세후 타인자본비용',
      kpiPreTax: '세전',
      kpiMvDebt: '부채 추정 시장가치',
      kpiCoverage: '이자보상배율',
      secKeTitle: '자기자본비용 및 자본구조',
      rf: '무위험이자율 (Rf)',
      matureErp: '선진시장 ERP',
      crp: '국가위험프리미엄 (CRP)',
      unleveredBeta: '언레버드 베타 (βu)',
      margTax: '한계 법인세율',
      mktCap: '시가총액 ($M)',
      secDebtTitle: '합성 신용등급 및 부채 입력',
      largeCap: '대형주 (> $5B)',
      smallCap: '중소형주 (≤ $5B)',
      bookDebt: '부채 장부가치 ($M)',
      intExp: '이자비용 ($M)',
      ebit: '영업이익 EBIT ($M)',
      avgMaturity: '평균 부채 만기',
      countrySpread: '국가 부도스프레드',
      overrideSpread: '스프레드 직접 입력',
      customSpread: '사용자 스프레드',
      secCapStructTitle: '자본구조 비중 및 스프레드',
      equityLabel: '자기자본',
      debtLabel: '부채',
      deRatio: '부채/자본 비율 (시장가치)',
      companySpread: '기업 부도스프레드',
      ratingTableTitle: '합성 신용등급 기준표',
      ratingTableSub: '예시 기준 스프레드입니다. 강조된 행이 현재 이자보상배율에 해당합니다.',
      colRating: '등급',
      colMinCov: '최소 배율',
      colMaxCov: '최대 배율',
      colSpread: '부도 스프레드',
    },
    rd: {
      title: 'R&D 비용 자산화 변환기',
      subtitlePrefix: 'Damodaran 교수의 ',
      subtitleSuffix: ' 기반 — R&D를 영업비용에서 자본적 지출로 재분류하여 영업이익과 자기자본을 재산정합니다.',
      kpiAsset: '연구개발 자산 가치',
      kpiAssetSub: '자기자본 및 투하자본에 가산',
      kpiAmort: '당기 R&D 상각비',
      kpiAmortSub: '상각 내용연수',
      kpiAdjEbit: '조정 영업이익 (EBIT)',
      kpiDelta: '조정 증감',
      kpiAdjEquity: '조정 자기자본',
      kpiTaxEffect: '세금 효과',
      secInputsTitle: '기업 재무정보 및 상각 연수',
      amortLife: 'R&D 상각 연수',
      curRd: '당기 R&D 비용 ($M)',
      repEbit: '보고 영업이익 ($M)',
      repEquity: '보고 자기자본 ($M)',
      margTax: '한계 법인세율',
      secHistTitle: '과거 연도별 R&D 비용 ($M)',
      histLabel: '{n}년 전 R&D',
      tableTitle: 'R&D 자산화 및 상각 스케줄 ($M)',
      tableSub: '선택한 내용연수에 따른 정액 상각 기준',
      colPeriod: '기간',
      colRdExp: 'R&D 지출',
      colUnamortPct: '미상각 비율',
      colUnamortVal: '미상각 잔액',
      colAmortThisYr: '당기 상각비',
      currentRow: '당기 (t = 0)',
      yearAgoRow: '{n}년 전',
      totalRow: '합계',
    },
    lease: {
      title: '운용리스 부채화 변환기',
      subtitlePrefix: 'Damodaran 교수의 ',
      subtitleSuffix: ' 기반 — 미래 운용리스 약정을 세전 부채비용으로 할인하여 리스 부채가치와 조정 EBIT을 산출합니다.',
      kpiDebtVal: '운용리스 부채가치',
      kpiLifeSub: '추정 총 리스 기간',
      kpiAdjDebt: '조정 총부채',
      kpiBookDebtSub: '장부부채 + 리스부채',
      kpiAdjEbitDep: '조정 EBIT (감가상각법)',
      kpiImpDep: '추정 감가상각',
      kpiAdjEbitInt: '조정 EBIT (이자근사법)',
      kpiImpInt: '추정 이자비용',
      secInputsTitle: '할인율 및 재무정보',
      preTaxKd: '세전 타인자본비용',
      curLeaseExp: '당기 리스비용',
      repEbit: '보고 영업이익 ($M)',
      repBookDebt: '보고 장부부채 ($M)',
      secCommitTitle: '미래 운용리스 약정액 ($M)',
      yrCommit: '{n}년차 약정액',
      beyondYr5: '5년 이후 일괄 약정액',
      tableTitle: '운용리스 약정 현재가치 내역 ($M)',
      tableSub: '5년 이후 약정액은 내재 연수 동안의 연금으로 환산하여 할인합니다',
      colPeriod: '기간',
      colCommit: '리스 약정액',
      colDf: '할인계수',
      colPv: '현재가치',
      totalDebtVal: '총 리스 부채가치',
    },
    options: {
      title: '블랙-숄즈-머튼 & 실물옵션 가치평가',
      modes: {
        employee: {
          title: '임직원 스톡옵션',
          sLabel: '현재 주가 (S)',
          kLabel: '행사가격 (K)',
          tLabel: '평균 잔존만기 (T)',
          yLabel: '배당수익률 (y)',
          desc: '반복 희석(Warrant Dilution) 조정을 반영한 블랙-숄즈-머튼 임직원 스톡옵션 가치평가 (fcfeginzu / empopt).',
        },
        patent: {
          title: '실물옵션: 특허 · 투자연기',
          sLabel: '예상 현금흐름 현재가치 ($M)',
          kLabel: '개발 투자비용 ($M)',
          tLabel: '특허 잔존기간 (년)',
          yLabel: '지연 비용 (1/기간)',
          desc: '제품 특허나 천연자원 개발권을 투자 연기 콜옵션으로 평가합니다 (optval.xls).',
        },
        distressed: {
          title: '부실기업 자본 콜옵션',
          sLabel: '기업 자산가치 ($M)',
          kLabel: '부채 액면가치 ($M)',
          tLabel: '부채 가중평균 만기 (년)',
          yLabel: '자산 유출률',
          desc: '재무적 곤경 기업의 자기자본을 기업 자산에 대한 콜옵션으로 평가합니다 (optval.xls).',
        },
      },
      kpiEquityCall: '자기자본 가치 (콜옵션)',
      kpiPatentVal: '특허 / 실물옵션 가치',
      kpiCallPerOpt: '옵션 1단위당 콜 가치',
      kpiIntrinsic: '내재가치',
      kpiTimeVal: '시간가치',
      kpiTotalOptVal: '스톡옵션 총가치',
      kpiTotalOptSub: '주주가치에서 차감',
      kpiImpliedDebt: '추정 부채 시장가치',
      kpiImpliedYtm: '내재 만기수익률(YTM)',
      kpiStaticNpv: '정적 NPV (S − K)',
      kpiStaticNpvSub: '옵션 가치는 상승 유연성을 반영',
      kpiPutVal: '풋옵션 가치 (BSM)',
      kpiDelta: '콜 델타 (Δ)',
      secParamsTitle: '옵션 입력 변수',
      rf: '무위험이자율 (r)',
      vol: '변동성 (σ)',
      sharesOut: '발행주식수 (백만주)',
      optsOut: '옵션 수량 (백만개)',
      applyDilution: '반복 워런트 희석 조정 적용',
      secGreeksTitle: '옵션 그릭스 및 진단 지표',
      greeks: {
        delta: '기초자산 민감도 (∂C/∂S)',
        gamma: '델타 변화율 (∂²C/∂S²)',
        vega: '변동성 +1%p당 변화',
        theta: '연간 시간가치 감소',
        rho: '금리 +1%p당 변화',
        nd2: '위험중립 내가격(ITM) 확률',
      },
    },
    ddm: {
      title: 'DDM / FCFE 주식가치평가 & 적정 멀티플',
      subtitlePrefix: 'Damodaran 교수의 ',
      subtitleSuffix: ' 기반 — 2단계 및 H-Model 주식가치평가와 펀더멘털 적정 P/E, P/B, P/S 산출.',
      errorKeGrowth: '자기자본비용(Ke)은 영구 성장률보다 반드시 커야 합니다.',
      kpiIntrinsic: '주당 내재가치',
      kpiMarketPrice: '현재 주가',
      kpiUpside: '상승 / 하락 여력',
      kpiImpliedPe: '내재 후행 P/E',
      kpiJustPe: '적정 선행 P/E',
      kpiJustPeSub: '안정기 배당성향 / (Ke − g)',
      kpiJustPbPs: '적정 P/B | P/S',
      secInputsTitle: '주주 현금흐름 및 성장 입력',
      twoStage: '2단계 모델 (2-Stage)',
      hModel: 'H-Model (선형 감속)',
      curEps: '현재 주당순이익 (EPS)',
      curPrice: '현재 주가 ($)',
      curPayout: '고성장기 배당/FCFE 성향',
      stablePayout: '안정기 배당/FCFE 성향',
      highGrowth: '고성장기 성장률',
      highGrowthYrs: '고성장 기간',
      stableGrowth: '안정기 성장률',
      ke: '자기자본비용 (Ke)',
      roe: '자기자본이익률 (ROE)',
      netMargin: '순이익률',
      tableTitle: '주당 추정 배당 / FCFE 현금흐름 ($)',
      tableSub: '고성장기 현재가치 vs. 영구가치 현재가치',
      colYear: '연도',
      colEps: 'EPS',
      colCf: '배당 / FCFE',
      colPv: '현재가치',
      termValue: '영구가치 (TV)',
    },
    license: {
      title: '라이선스, 출처 표기 및 배포 준수 안내',
      subtitle: '라이선스 검토 결과 및 원작자 출처 표기 —',
      policyTitle: 'Aswath Damodaran 교수 공식 사이트 정책',
      policySub: 'NYU Stern Damodaran Online "Guide to Site" 기준',
      p1Title: '교육·연구·실무 무료 활용:',
      p1Desc: '개인 학습, 학술 연구, 실무 밸류에이션 분석 목적으로 자유롭게 모델과 방법론을 활용할 수 있습니다.',
      p2Title: '출처 표기 (Attribution):',
      p2Desc: '모델 및 방법론의 출처(Prof. Aswath Damodaran, Stern School of Business, NYU)를 명시합니다.',
      p3Title: '상업적 재판매 금지:',
      p3Desc: 'Damodaran 교수의 원본 엑셀 스프레드시트나 데이터셋을 상업적으로 재판매·유료 상품화하는 것은 금지됩니다.',
      p4Title: '제3자 데이터 제약 (원시 데이터 미포함):',
      p4Desc: '개별 기업 원시 데이터는 Bloomberg, S&P Capital IQ 등의 상업적 라이선스 제약이 있어 본 앱에 번들링하지 않습니다.',
      safeTitle: '본 앱이 오픈소스 배포에 적합한 이유',
      safeSub: 'MIT 라이선스 (독립 코드) + 원본 비재배포 아키텍처',
      safeBody1:
        '본 애플리케이션은 표준 기업재무·밸류에이션 수학 공식(FCFF DCF, CAPM/Hamada Beta, R&D 자산화, 운용리스 부채화, Black-Scholes-Merton, DDM/FCFE)을 ',
      safeBodyStrong: '처음부터 TypeScript/React로 독립 구현한 비상업적 오픈소스 도구',
      safeBody2: '입니다.',
      disclaimerTitle: '비제휴 고지 (Non-Affiliation Disclaimer)',
      disclaimerBody:
        '본 프로젝트는 독립적인 비상업적 오픈소스 교육 도구이며, Aswath Damodaran 교수 또는 뉴욕대학교 스턴 경영대학원(NYU Stern)과 제휴하거나 공식 승인받은 서비스가 아닙니다.',
      btnSpreadsheets: '공식 스프레드시트 바로가기',
      btnDatasets: '공식 연간 데이터셋 바로가기',
    },
  },

  zh: {
    app: {
      title: '达摩达兰估值实验室',
      subtitle: '开源公司金融与估值工具箱',
      resetDefaults: '重置默认值',
      footerPrefix: '模型方法论灵感源自 ',
      footerAuthor: 'Aswath Damodaran 教授 (纽约大学斯特恩商学院)',
      footerSuffix:
        '。本项目为独立非商业开源实现（MIT 许可证），不重新分发原版 Excel 表格或第三方商业数据集。',
      tabs: {
        fcff: { label: 'FCFF Ginzu 估值', short: 'FCFF' },
        wacc: { label: 'WACC 与合成评级', short: 'WACC' },
        rd: { label: '研发费用资本化', short: '研发' },
        lease: { label: '经营租赁转债务', short: '租赁' },
        options: { label: '期权与实物期权', short: '期权' },
        ddm: { label: 'DDM / FCFE 与倍数', short: 'DDM' },
        license: { label: '许可与出处', short: '许可' },
      },
    },
    fcff: {
      title: 'FCFF Ginzu 自由现金流折现模型',
      subtitlePrefix: '灵感源自 Damodaran 教授的 ',
      subtitleSuffix: ' — 10 年动态增长率、营业利润率、税率与 WACC 收敛 + 终值计算。',
      errorWaccGrowth: '永续 WACC 必须严格大于永续增长率 (Terminal Growth Rate)。',
      kpiValuePerShare: '每股内在估值',
      kpiMarketPrice: '当前股价',
      kpiUpside: '潜在涨跌幅',
      kpiUndervalued: '相对市价低估',
      kpiOvervalued: '相对市价高估',
      kpiEv: '经营资产价值 (EV)',
      kpiPvTvShare: '终值现值占比',
      kpiEquityCommon: '普通股股权价值',
      kpiTermReinv: '永续再投资率',
      secOperatingTitle: '经营与增长假设',
      secOperatingSub: '所有金额单位：百万美元 ($M)',
      secBridgeTitle: '资产负债表与股权桥接',
      baseRevenues: '基准营业收入 ($M)',
      salesToCap: '销售/资本比率',
      revGrowth1To5: '营收增长率 (1–5年)',
      termGrowth: '永续增长率 (g)',
      curMargin: '当前营业利润率',
      targetMargin: '目标营业利润率',
      yrsToMargin: '利润率收敛年数',
      termRoic: '永续资本回报率 (ROIC)',
      effTax: '有效税率',
      margTax: '边际税率',
      initWacc: '初始 WACC (1–5年)',
      termWacc: '永续 WACC',
      cash: '现金及有价证券',
      totalDebt: '总债务 ($M)',
      minority: '少数股东权益',
      nonOpAssets: '非经营性资产',
      empOptions: '员工期权价值',
      sharesOut: '总股本 (百万股)',
      curPrice: '当前股价 ($)',
      probFailure: '违约/破产概率',
      chartTitle: '预测 FCFF 与 FCFF 现值对比 (第 1–10 年)',
      chartSub: '柱状图对比名义企业自由现金流（靛蓝色）与折现现值（翠绿色）',
      nominalFcff: '名义 FCFF',
      pvFcff: 'FCFF 现值',
      tableTitle: '10 年 + 永续期现金流预测表 ($M)',
      colYear: '年份',
      colGrowth: '增长率',
      colRevenue: '营业收入',
      colMargin: '利润率',
      colEbitAfterTax: '税后息前利润',
      colReinv: '再投资',
      colFcff: 'FCFF',
      colWacc: 'WACC',
      colPv: '现值',
      yearPrefix: '第',
      terminal: '永续期',
      sensTitle: '敏感性分析矩阵 — 每股估计价值 ($)',
      sensSub: '行：永续 WACC (±1.0%) | 列：永续增长率 (±1.0%)',
      sensCorner: 'WACC \\ 永续 g',
      yrsSuffix: '年',
    },
    wacc: {
      title: 'WACC、自下而上 Beta 与合成信用评级',
      subtitlePrefix: '灵感源自 Damodaran 教授的 ',
      subtitleSuffix: ' — CAPM、Hamada 杠杆 Beta、利息覆盖倍数合成评级及债务市场价值估算。',
      kpiWacc: '加权平均资本成本 (WACC)',
      kpiEquityDebtSplit: '股权 / 债务权重',
      kpiKe: '股权资本成本 (CAPM)',
      kpiLeveredBeta: '杠杆 Beta',
      kpiKdAfter: '税后债务成本',
      kpiPreTax: '税前',
      kpiMvDebt: '估算债务市场价值',
      kpiCoverage: '利息覆盖倍数',
      secKeTitle: '股权成本与资本结构',
      rf: '无风险利率 (Rf)',
      matureErp: '成熟市场股权风险溢价',
      crp: '国家风险溢价 (CRP)',
      unleveredBeta: '无杠杆 Beta (βu)',
      margTax: '边际税率',
      mktCap: '股权总市值 ($M)',
      secDebtTitle: '合成信用评级与债务输入',
      largeCap: '大盘股 (> $5B)',
      smallCap: '中小盘 / 高风险 (≤ $5B)',
      bookDebt: '债务账面价值 ($M)',
      intExp: '利息支出 ($M)',
      ebit: '息税前利润 EBIT ($M)',
      avgMaturity: '债务平均期限',
      countrySpread: '国家违约利差',
      overrideSpread: '手动覆盖利差',
      customSpread: '自定义利差',
      secCapStructTitle: '资本结构权重与违约利差',
      equityLabel: '股权',
      debtLabel: '债务',
      deRatio: '债务/股权比率 (市场价值)',
      companySpread: '公司违约利差',
      ratingTableTitle: '合成信用评级对照表',
      ratingTableSub: '示例基准利差，高亮行对应当前利息覆盖倍数。',
      colRating: '评级',
      colMinCov: '最低倍数',
      colMaxCov: '最高倍数',
      colSpread: '违约利差',
    },
    rd: {
      title: '研发 (R&D) 费用资本化转换器',
      subtitlePrefix: '灵感源自 Damodaran 教授的 ',
      subtitleSuffix: ' — 将研发支出从营业费用重分类为资本性资产，重述营业利润与账面净资产。',
      kpiAsset: '研发资产价值',
      kpiAssetSub: '计入账面权益与投入资本',
      kpiAmort: '当期研发摊销',
      kpiAmortSub: '摊销年限',
      kpiAdjEbit: '调整后营业利润 (EBIT)',
      kpiDelta: '调整差额',
      kpiAdjEquity: '调整后账面权益',
      kpiTaxEffect: '税收影响',
      secInputsTitle: '公司财务与研发摊销年限',
      amortLife: '研发摊销年限',
      curRd: '当期研发支出 ($M)',
      repEbit: '报告营业利润 ($M)',
      repEquity: '报告账面权益 ($M)',
      margTax: '边际税率',
      secHistTitle: '历史年度研发支出 ($M)',
      histLabel: '第 -{n} 年研发',
      tableTitle: '研发资本化与摊销明细表 ($M)',
      tableSub: '按所选研发寿命采用直线法摊销',
      colPeriod: '期间',
      colRdExp: '研发支出',
      colUnamortPct: '未摊销比例',
      colUnamortVal: '未摊销价值',
      colAmortThisYr: '当期摊销额',
      currentRow: '当期 (t = 0)',
      yearAgoRow: '第 -{n} 年',
      totalRow: '合计',
    },
    lease: {
      title: '经营租赁转债务转换器',
      subtitlePrefix: '灵感源自 Damodaran 教授的 ',
      subtitleSuffix: ' — 以税前债务成本折现未来经营租赁承诺，计算租赁债务价值与调整后 EBIT。',
      kpiDebtVal: '经营租赁债务价值',
      kpiLifeSub: '隐含总租赁期限',
      kpiAdjDebt: '调整后总债务',
      kpiBookDebtSub: '账面债务 + 租赁债务',
      kpiAdjEbitDep: '调整后 EBIT (折旧法)',
      kpiImpDep: '推算折旧',
      kpiAdjEbitInt: '调整后 EBIT (利息近似法)',
      kpiImpInt: '推算利息',
      secInputsTitle: '折现率与财务数据',
      preTaxKd: '税前债务成本',
      curLeaseExp: '当期租赁费用',
      repEbit: '报告营业利润 ($M)',
      repBookDebt: '报告账面债务 ($M)',
      secCommitTitle: '未来经营租赁承诺 ($M)',
      yrCommit: '第 {n} 年承诺额',
      beyondYr5: '5 年以后总额',
      tableTitle: '租赁承诺现值明细 ($M)',
      tableSub: '5 年以后的承诺总额按隐含年数折算为年金现值',
      colPeriod: '期间',
      colCommit: '租赁承诺',
      colDf: '折现因子',
      colPv: '现值',
      totalDebtVal: '租赁债务总价值',
    },
    options: {
      title: 'Black-Scholes-Merton 与实物期权估值',
      modes: {
        employee: {
          title: '员工股票期权',
          sLabel: '当前股价 (S)',
          kLabel: '行权价 (K)',
          tLabel: '平均期限 (T)',
          yLabel: '股息率 (y)',
          desc: '包含迭代权证稀释调整的 Black-Scholes-Merton 员工期权估值 (fcfeginzu / empopt)。',
        },
        patent: {
          title: '实物期权：专利 / 延迟投资',
          sLabel: '预期现金流现值 ($M)',
          kLabel: '开发投资成本 ($M)',
          tLabel: '专利期限 (年)',
          yLabel: '延迟成本 (1/期限)',
          desc: '将产品专利或自然资源储备作为延迟投资的看涨期权进行估值 (optval.xls)。',
        },
        distressed: {
          title: '困境企业股权看涨期权',
          sLabel: '企业资产价值 ($M)',
          kLabel: '债务面值 ($M)',
          tLabel: '债务久期 (年)',
          yLabel: '资产流出率',
          desc: '将财务困境公司的股权视为对公司资产的看涨期权进行估值 (optval.xls)。',
        },
      },
      kpiEquityCall: '股权价值 (看涨期权)',
      kpiPatentVal: '专利 / 实物期权价值',
      kpiCallPerOpt: '单份看涨期权价值',
      kpiIntrinsic: '内在价值',
      kpiTimeVal: '时间价值',
      kpiTotalOptVal: '期权总价值',
      kpiTotalOptSub: '从股权总价值中扣除',
      kpiImpliedDebt: '隐含债务市场价值',
      kpiImpliedYtm: '隐含到期收益率 (YTM)',
      kpiStaticNpv: '静态净现值 (S − K)',
      kpiStaticNpvSub: '期权价值捕捉上行灵活性',
      kpiPutVal: '看跌期权价值 (BSM)',
      kpiDelta: '看涨 Delta (Δ)',
      secParamsTitle: '期权参数输入',
      rf: '无风险利率 (r)',
      vol: '波动率 (σ)',
      sharesOut: '总股本 (百万股)',
      optsOut: '期权数量 (百万份)',
      applyDilution: '应用迭代权证稀释调整',
      secGreeksTitle: '期权希腊字母与诊断指标',
      greeks: {
        delta: '标的敏感度 (∂C/∂S)',
        gamma: 'Delta 变化率 (∂²C/∂S²)',
        vega: '波动率 +1% 变化',
        theta: '年度时间衰减',
        rho: '利率 +1% 变化',
        nd2: '风险中性实值概率',
      },
    },
    ddm: {
      title: 'DDM / FCFE 股权估值与基本面倍数',
      subtitlePrefix: '灵感源自 Damodaran 教授的 ',
      subtitleSuffix: ' — 两阶段及 H 模型股权估值与合理 P/E、P/B、P/S 倍数推导。',
      errorKeGrowth: '股权资本成本 (Ke) 必须严格大于稳定增长率。',
      kpiIntrinsic: '每股内在价值',
      kpiMarketPrice: '当前股价',
      kpiUpside: '潜在涨跌幅',
      kpiImpliedPe: '隐含静态市盈率',
      kpiJustPe: '合理预期 P/E',
      kpiJustPeSub: '稳定派息率 / (Ke − g)',
      kpiJustPbPs: '合理 P/B | P/S',
      secInputsTitle: '股权现金流与增长参数',
      twoStage: '两阶段模型 (2-Stage)',
      hModel: 'H 模型 (线性衰减)',
      curEps: '当前每股收益 (EPS)',
      curPrice: '当前股价 ($)',
      curPayout: '高增长期派息/FCFE率',
      stablePayout: '稳定期派息/FCFE率',
      highGrowth: '高增长期增长率',
      highGrowthYrs: '高增长年限',
      stableGrowth: '稳定期增长率',
      ke: '股权资本成本 (Ke)',
      roe: '净资产收益率 (ROE)',
      netMargin: '净利润率',
      tableTitle: '每股预测股利 / FCFE 现金流 ($)',
      tableSub: '高增长期现值与终值现值汇总',
      colYear: '年份',
      colEps: 'EPS',
      colCf: '股利 / FCFE',
      colPv: '现值',
      termValue: '终值 (TV)',
    },
    license: {
      title: '许可证、出处说明与部署合规',
      subtitle: '许可证核查与原作者出处说明 —',
      policyTitle: 'Aswath Damodaran 教授官方网站使用政策',
      policySub: '依据 NYU Stern Damodaran Online "Guide to Site"',
      p1Title: '免费用于学习、研究与实务：',
      p1Desc: '可自由将模型与方法论用于个人学习、学术研究及专业估值分析。',
      p2Title: '须注明出处 (Attribution)：',
      p2Desc: '引用模型与方法论时须注明来源（纽约大学斯特恩商学院 Aswath Damodaran 教授）。',
      p3Title: '禁止商业化转售：',
      p3Desc: '严禁将 Damodaran 教授的原版 Excel 表格或数据集用于商业销售或盈利性再分发。',
      p4Title: '第三方数据限制（不含原始公司数据）：',
      p4Desc: '由于 Bloomberg、S&P Capital IQ 等商业数据商的授权限制，本应用不内置任何第三方原始公司数据集。',
      safeTitle: '本项目为何可安全开源与部署',
      safeSub: 'MIT 许可证（原创代码）+ 严格非再分发架构',
      safeBody1:
        '本应用将标准公司金融与估值数学公式（FCFF DCF、CAPM/Hamada Beta、研发资本化、经营租赁转债务、Black-Scholes-Merton、DDM/FCFE）',
      safeBodyStrong: '从零开始以 TypeScript/React 独立编写为非商业开源工具',
      safeBody2: '。',
      disclaimerTitle: '非关联免责声明 (Non-Affiliation Disclaimer)',
      disclaimerBody:
        '本项目为独立的非商业开源教育工具，与 Aswath Damodaran 教授或纽约大学斯特恩商学院（NYU Stern）无任何隶属、赞助或官方背书关系。',
      btnSpreadsheets: '访问官方电子表格页',
      btnDatasets: '访问官方年度数据集页',
    },
  },
};
