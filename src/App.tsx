import React, { useState } from 'react';
import {
  Building2,
  Calculator,
  FileSpreadsheet,
  FlaskConical,
  Scale,
  Sigma,
  TrendingUp,
} from 'lucide-react';
import { FcffGinzuView } from './components/FcffGinzuView';
import { WaccView } from './components/WaccView';
import { RdConverterView } from './components/RdConverterView';
import { LeaseConverterView } from './components/LeaseConverterView';
import { OptionsView } from './components/OptionsView';
import { DdmFcfeView } from './components/DdmFcfeView';
import { LicenseView } from './components/LicenseView';

type TabId = 'fcff' | 'wacc' | 'rd' | 'lease' | 'options' | 'ddm' | 'license';

const TABS: { id: TabId; label: string; short: string; icon: React.ReactNode }[] = [
  { id: 'fcff', label: 'FCFF Ginzu DCF', short: 'FCFF DCF', icon: <TrendingUp className="h-4 w-4" /> },
  { id: 'wacc', label: 'WACC & Rating', short: 'WACC', icon: <Calculator className="h-4 w-4" /> },
  { id: 'rd', label: 'R&D Converter', short: 'R&D', icon: <FlaskConical className="h-4 w-4" /> },
  { id: 'lease', label: 'Lease Converter', short: 'Leases', icon: <Building2 className="h-4 w-4" /> },
  { id: 'options', label: 'Options / Real Opt.', short: 'Options', icon: <Sigma className="h-4 w-4" /> },
  { id: 'ddm', label: 'DDM / FCFE & Mult.', short: 'DDM/FCFE', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { id: 'license', label: 'License & Source', short: 'License', icon: <Scale className="h-4 w-4" /> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('fcff');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white shadow-lg shadow-indigo-500/25">
              D
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                Damodaran Valuation Lab
              </h1>
              <p className="text-[11px] text-slate-400">
                Open-Source Corporate Finance &amp; Valuation Toolkit
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  activeTab === t.id
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                }`}
              >
                {t.icon}
                <span className="hidden md:inline">{t.label}</span>
                <span className="md:hidden">{t.short}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'fcff' && <FcffGinzuView />}
        {activeTab === 'wacc' && <WaccView />}
        {activeTab === 'rd' && <RdConverterView />}
        {activeTab === 'lease' && <LeaseConverterView />}
        {activeTab === 'options' && <OptionsView />}
        {activeTab === 'ddm' && <DdmFcfeView />}
        {activeTab === 'license' && <LicenseView />}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          Methodologies inspired by{' '}
          <a
            href="https://pages.stern.nyu.edu/~adamodar/"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-400 hover:underline"
          >
            Prof. Aswath Damodaran (NYU Stern)
          </a>
          . Independent non-commercial open-source implementation (MIT License). No proprietary
          spreadsheets or third-party datasets redistributed.
        </div>
      </footer>
    </div>
  );
}
