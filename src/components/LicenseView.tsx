import React from 'react';
import { SectionCard } from './FormControls';
import { useI18n } from '../i18n/I18nContext';
import { CheckCircle2, ExternalLink, Scale, ShieldAlert } from 'lucide-react';

export const LicenseView: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">{t.license.title}</h2>
        <p className="text-xs text-slate-400">
          {t.license.subtitle}{' '}
          <a
            href="https://pages.stern.nyu.edu/~adamodar/"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-400 underline hover:text-indigo-300"
          >
            pages.stern.nyu.edu/~adamodar/
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title={t.license.policyTitle} subtitle={t.license.policySub}>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-white">{t.license.p1Title}</strong> {t.license.p1Desc}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-white">{t.license.p2Title}</strong> {t.license.p2Desc}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong className="text-white">{t.license.p3Title}</strong> {t.license.p3Desc}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                <strong className="text-white">{t.license.p4Title}</strong> {t.license.p4Desc}
              </span>
            </li>
          </ul>
        </SectionCard>

        <SectionCard title={t.license.safeTitle} subtitle={t.license.safeSub}>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-start gap-2.5">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <p>
                {t.license.safeBody1}
                <strong className="text-white">{t.license.safeBodyStrong}</strong>
                {t.license.safeBody2}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">{t.license.disclaimerTitle}</p>
              <p className="mt-1">{t.license.disclaimerBody}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-900/50"
              >
                {t.license.btnSpreadsheets} <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
              >
                {t.license.btnDatasets} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};
