import React from 'react';
import { SectionCard } from './FormControls';
import { useI18n } from '../i18n/I18nContext';
import { CheckCircle2, ExternalLink, Scale, ShieldAlert } from 'lucide-react';

export const LicenseView: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
          {t.license.title}
        </h2>
        <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
          {t.license.subtitle}{' '}
          <a
            href="https://pages.stern.nyu.edu/~adamodar/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#3182F6] underline hover:text-[#1B64DA]"
          >
            pages.stern.nyu.edu/~adamodar/
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title={t.license.policyTitle} subtitle={t.license.policySub}>
          <ul className="space-y-3.5 text-[14px] leading-relaxed text-[#4E5968] dark:text-[#D1D6DB]">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00B87C]" />
              <span>
                <strong className="text-[#191F28] dark:text-white">{t.license.p1Title}</strong>{' '}
                {t.license.p1Desc}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00B87C]" />
              <span>
                <strong className="text-[#191F28] dark:text-white">{t.license.p2Title}</strong>{' '}
                {t.license.p2Desc}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
              <span>
                <strong className="text-[#191F28] dark:text-white">{t.license.p3Title}</strong>{' '}
                {t.license.p3Desc}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#F04452]" />
              <span>
                <strong className="text-[#191F28] dark:text-white">{t.license.p4Title}</strong>{' '}
                {t.license.p4Desc}
              </span>
            </li>
          </ul>
        </SectionCard>

        <SectionCard title={t.license.safeTitle} subtitle={t.license.safeSub}>
          <div className="space-y-4 text-[14px] leading-relaxed text-[#4E5968] dark:text-[#D1D6DB]">
            <div className="flex items-start gap-3">
              <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#3182F6]" />
              <p>
                {t.license.safeBody1}
                <strong className="text-[#191F28] dark:text-white">
                  {t.license.safeBodyStrong}
                </strong>
                {t.license.safeBody2}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F2F4F6] p-4 text-[12px] text-[#6B7684] dark:bg-[#25272C] dark:text-[#9EA6B2]">
              <p className="font-bold text-[#191F28] dark:text-white">
                {t.license.disclaimerTitle}
              </p>
              <p className="mt-1 leading-relaxed">{t.license.disclaimerBody}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition active:scale-[0.98] hover:bg-[#1B64DA]"
              >
                {t.license.btnSpreadsheets} <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2F4F6] px-4 py-2 text-[12px] font-bold text-[#4E5968] transition active:scale-[0.98] hover:bg-[#E5E8EB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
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
