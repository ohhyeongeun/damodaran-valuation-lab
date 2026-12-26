import React, { useState } from 'react';
import {
  Building2,
  Calculator,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  Landmark,
  Moon,
  PieChart,
  Scale,
  Sigma,
  Sun,
  Table2,
  TrendingUp,
} from 'lucide-react';
import { FcffGinzuView } from './components/FcffGinzuView';
import { WaccView } from './components/WaccView';
import { RdConverterView } from './components/RdConverterView';
import { LeaseConverterView } from './components/LeaseConverterView';
import { OptionsView } from './components/OptionsView';
import { DdmFcfeView } from './components/DdmFcfeView';
import { KoreaLabView } from './components/KoreaLabView';
import { PortfolioView } from './components/PortfolioView';
import { OpenSpreadsheetsView } from './components/OpenSpreadsheetsView';
import { LicenseView } from './components/LicenseView';
import { FcffGinzuInput } from './engine/fcffGinzu';
import { useI18n } from './i18n/I18nContext';
import { useTheme } from './theme/ThemeContext';
import { Language } from './i18n/translations';

type TabId =
  | 'fcff'
  | 'korea'
  | 'portfolio'
  | 'wacc'
  | 'rd'
  | 'lease'
  | 'options'
  | 'ddm'
  | 'sheets'
  | 'license';

const TAB_ICONS: Record<TabId, React.ReactNode> = {
  fcff: <TrendingUp className="h-4 w-4" />,
  korea: <Landmark className="h-4 w-4" />,
  portfolio: <PieChart className="h-4 w-4" />,
  wacc: <Calculator className="h-4 w-4" />,
  rd: <FlaskConical className="h-4 w-4" />,
  lease: <Building2 className="h-4 w-4" />,
  options: <Sigma className="h-4 w-4" />,
  ddm: <FileSpreadsheet className="h-4 w-4" />,
  sheets: <Table2 className="h-4 w-4" />,
  license: <Scale className="h-4 w-4" />,
};

const TAB_IDS: TabId[] = [
  'fcff',
  'korea',
  'portfolio',
  'wacc',
  'rd',
  'lease',
  'options',
  'ddm',
  'sheets',
  'license',
];

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: '한국어' },
  { code: 'zh', label: '中文' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('fcff');
  const [fcffImportedPatch, setFcffImportedPatch] = useState<Partial<FcffGinzuInput> | null>(null);
  const { lang, setLang, t } = useI18n();
  const { theme, setTheme } = useTheme();

  const sheetTabLabel = {
    en: { label: 'Sheets & Data', short: 'Data' },
    ko: { label: '시트 · 데이터셋', short: '데이터' },
    zh: { label: '表格与数据集', short: '数据' },
  }[lang];

  const koreaTabLabel = {
    en: { label: 'Korea & KRX', short: 'Korea' },
    ko: { label: '한국 시장 · 옵션', short: '한국' },
    zh: { label: '韩国市场与期权', short: '韩国' },
  }[lang];

  const portfolioTabLabel = {
    en: { label: 'Portfolio & VaR', short: 'Portfolio' },
    ko: { label: '포트폴리오', short: '포트폴리오' },
    zh: { label: '投资组合', short: '组合' },
  }[lang];

  const themeLabels = {
    en: { light: 'Light', dark: 'Dark' },
    ko: { light: '라이트', dark: '다크' },
    zh: { light: '浅色', dark: '深色' },
  }[lang];

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] transition-colors duration-200 dark:bg-[#101012] dark:text-[#F2F4F6]">
      {/* Toss-Style Clean Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E8EB]/90 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#17171C]/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#3182F6] text-[15px] font-extrabold text-white shadow-sm shadow-[#3182F6]/30">
              D
            </div>
            <div>
              <h1 className="text-[16px] font-extrabold tracking-tight text-[#191F28] dark:text-white">
                {t.app.title}
              </h1>
              <p className="text-[11px] font-medium text-[#8B95A1]">{t.app.subtitle}</p>
            </div>
          </div>

          {/* Right Controls: Language Pill + Theme Toggle */}
          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center gap-0.5 rounded-xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]"
              role="group"
              aria-label="Language Selector"
            >
              <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#8B95A1] sm:block" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    lang === opt.code
                      ? 'bg-white text-[#191F28] shadow-sm dark:bg-[#3182F6] dark:text-white'
                      : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Explicit Toss Light / Dark Mode Segmented Switcher */}
            <div
              className="inline-flex items-center gap-0.5 rounded-xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]"
              role="group"
              aria-label="Theme Mode Selector"
            >
              <button
                onClick={() => setTheme('light')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  theme === 'light'
                    ? 'bg-white text-[#191F28] shadow-sm'
                    : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2] dark:hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="hidden sm:inline">{themeLabels.light}</span>
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  theme === 'dark'
                    ? 'bg-[#3182F6] text-white shadow-sm'
                    : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2] dark:hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{themeLabels.dark}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Toss Segmented Navigation Strip */}
        <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-6">
          <nav className="flex items-center gap-1 overflow-x-auto rounded-2xl bg-[#F2F4F6] p-1.5 dark:bg-[#1F2127]">
            {TAB_IDS.map((id) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all active:scale-[0.98] ${
                    isActive
                      ? 'bg-white text-[#3182F6] shadow-sm dark:bg-[#3182F6] dark:text-white'
                      : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2] dark:hover:text-white'
                  }`}
                >
                  {TAB_ICONS[id]}
                  <span className="hidden md:inline">
                    {id === 'sheets'
                      ? sheetTabLabel.label
                      : id === 'korea'
                      ? koreaTabLabel.label
                      : id === 'portfolio'
                      ? portfolioTabLabel.label
                      : t.app.tabs[id].label}
                  </span>
                  <span className="md:hidden">
                    {id === 'sheets'
                      ? sheetTabLabel.short
                      : id === 'korea'
                      ? koreaTabLabel.short
                      : id === 'portfolio'
                      ? portfolioTabLabel.short
                      : t.app.tabs[id].short}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
        {activeTab === 'fcff' && <FcffGinzuView importedPatch={fcffImportedPatch} />}
        {activeTab === 'korea' && <KoreaLabView />}
        {activeTab === 'portfolio' && <PortfolioView />}
        {activeTab === 'wacc' && <WaccView />}
        {activeTab === 'rd' && <RdConverterView />}
        {activeTab === 'lease' && <LeaseConverterView />}
        {activeTab === 'options' && <OptionsView />}
        {activeTab === 'ddm' && <DdmFcfeView />}
        {activeTab === 'sheets' && (
          <OpenSpreadsheetsView
            onNavigateTab={(tab) => setActiveTab(tab)}
            onApplyFcffPatch={(patch) => setFcffImportedPatch(patch)}
          />
        )}
        {activeTab === 'license' && <LicenseView />}
      </main>

      {/* Clean Toss Footer */}
      <footer className="mt-14 border-t border-[#E5E8EB] bg-white/60 py-8 text-center text-[12px] text-[#8B95A1] dark:border-white/10 dark:bg-[#17171C]/60">
        <div className="mx-auto max-w-6xl px-4 leading-relaxed">
          {t.app.footerPrefix}
          <a
            href="https://pages.stern.nyu.edu/~adamodar/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#3182F6] hover:underline"
          >
            {t.app.footerAuthor}
          </a>
          {t.app.footerSuffix}
        </div>
      </footer>
    </div>
  );
}
