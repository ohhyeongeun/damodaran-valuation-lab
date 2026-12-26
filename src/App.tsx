import React, { useState } from 'react';
import {
  Building2,
  Calculator,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  Scale,
  Sigma,
  Table2,
  TrendingUp,
} from 'lucide-react';
import { FcffGinzuView } from './components/FcffGinzuView';
import { WaccView } from './components/WaccView';
import { RdConverterView } from './components/RdConverterView';
import { LeaseConverterView } from './components/LeaseConverterView';
import { OptionsView } from './components/OptionsView';
import { DdmFcfeView } from './components/DdmFcfeView';
import { OpenSpreadsheetsView } from './components/OpenSpreadsheetsView';
import { LicenseView } from './components/LicenseView';
import { FcffGinzuInput } from './engine/fcffGinzu';
import { useI18n } from './i18n/I18nContext';
import { Language } from './i18n/translations';

type TabId = 'fcff' | 'wacc' | 'rd' | 'lease' | 'options' | 'ddm' | 'sheets' | 'license';

const TAB_ICONS: Record<TabId, React.ReactNode> = {
  fcff: <TrendingUp className="h-4 w-4" />,
  wacc: <Calculator className="h-4 w-4" />,
  rd: <FlaskConical className="h-4 w-4" />,
  lease: <Building2 className="h-4 w-4" />,
  options: <Sigma className="h-4 w-4" />,
  ddm: <FileSpreadsheet className="h-4 w-4" />,
  sheets: <Table2 className="h-4 w-4" />,
  license: <Scale className="h-4 w-4" />,
};

const TAB_IDS: TabId[] = ['fcff', 'wacc', 'rd', 'lease', 'options', 'ddm', 'sheets', 'license'];

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: '한국어' },
  { code: 'zh', label: '中文' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('fcff');
  const [fcffImportedPatch, setFcffImportedPatch] = useState<Partial<FcffGinzuInput> | null>(null);
  const { lang, setLang, t } = useI18n();

  const sheetTabLabel = {
    en: { label: 'Open Spreadsheets', short: 'Sheets' },
    ko: { label: '오픈 스프레드시트', short: '시트' },
    zh: { label: '开放电子表格', short: '表格' },
  }[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white shadow-lg shadow-indigo-500/25">
              D
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">{t.app.title}</h1>
              <p className="text-[11px] text-slate-400">{t.app.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex flex-wrap items-center gap-1">
              {TAB_IDS.map((id) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    activeTab === id
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                  }`}
                >
                  {TAB_ICONS[id]}
                  <span className="hidden lg:inline">
                    {id === 'sheets' ? sheetTabLabel.label : t.app.tabs[id].label}
                  </span>
                  <span className="lg:hidden">
                    {id === 'sheets' ? sheetTabLabel.short : t.app.tabs[id].short}
                  </span>
                </button>
              ))}
            </nav>

            {/* Language Switcher */}
            <div
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-800 bg-slate-900/90 p-0.5"
              role="group"
              aria-label="Language Selector"
            >
              <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-400" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    lang === opt.code
                      ? 'bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-500/50'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'fcff' && <FcffGinzuView importedPatch={fcffImportedPatch} />}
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

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          {t.app.footerPrefix}
          <a
            href="https://pages.stern.nyu.edu/~adamodar/"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-400 hover:underline"
          >
            {t.app.footerAuthor}
          </a>
          {t.app.footerSuffix}
        </div>
      </footer>
    </div>
  );
}
