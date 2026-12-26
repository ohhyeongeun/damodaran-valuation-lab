import React from 'react';
import { SectionCard } from './FormControls';
import { CheckCircle2, ExternalLink, Scale, ShieldAlert } from 'lucide-react';

export const LicenseView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">
          License, Attribution &amp; Deployment Compliance
        </h2>
        <p className="text-xs text-slate-400">
          라이선스 검토 결과 및 원작자 출처 표기 —{' '}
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
        <SectionCard
          title="Prof. Aswath Damodaran's Official Site Policy"
          subtitle="Based on 'Guide to Site' on NYU Stern Damodaran Online"
        >
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-white">Free Educational &amp; Professional Use:</strong>{' '}
                개인 학습, 연구, 실무 분석 목적으로 자유롭게 모델을 참고하고 활용할 수 있습니다.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-white">Attribution Required (출처 표기):</strong> 모델과
                방법론의 출처(Prof. Aswath Damodaran, Stern School of Business, NYU)를 명시합니다.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong className="text-white">No Commercial Exploitation (상업적 재판매 금지):</strong>{' '}
                Damodaran 교수의 원본 엑셀 스프레드시트나 데이터셋을 상업적으로 재판매하거나
                유료 상품화하는 것은 금지됩니다.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                <strong className="text-white">Third-Party Data Restrictions (원시 데이터 제외):</strong>{' '}
                개별 기업 원시 데이터는 Bloomberg, S&amp;P Capital IQ 등 상업적 데이터 제공사의
                라이선스 제약이 있으므로 본 앱에 번들링하거나 재배포하지 않습니다.
              </span>
            </li>
          </ul>
        </SectionCard>

        <SectionCard
          title="Why This App Is Safe to Open-Source & Deploy"
          subtitle="MIT License (Original Code) + Strict Non-Redistribution Architecture"
        >
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-start gap-2.5">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <p>
                본 애플리케이션은 표준 기업재무·밸류에이션 수학 공식(FCFF DCF, CAPM/Hamada Beta,
                R&amp;D 자산화, 운용리스 부채화, Black-Scholes-Merton, DDM/FCFE)을{' '}
                <strong className="text-white">처음부터 TypeScript/React로 독립 구현</strong>한
                비상업적 오픈소스 도구입니다.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">Non-Affiliation Disclaimer</p>
              <p className="mt-1">
                This project is an independent open-source educational toolkit and is not
                affiliated with, endorsed by, or sponsored by Professor Aswath Damodaran or New
                York University Stern School of Business.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-900/50"
              >
                Official Spreadsheets <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
              >
                Official Annual Datasets <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};
