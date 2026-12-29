# Damodaran Valuation Lab

Open-source interactive corporate finance and valuation web toolkit implementing core methodologies inspired by [Professor Aswath Damodaran's NYU Stern website](https://pages.stern.nyu.edu/~adamodar/).

## Implemented Models

1. **FCFF Ginzu DCF (`fcffginzu`)** — 10-year dynamic growth, operating margin, tax rate, and WACC convergence + Terminal Value + 5×5 WACC/Growth Sensitivity Matrix.
2. **WACC, Bottom-Up Beta & Synthetic Rating (`wacccalc` / `ratings`)** — CAPM with Country Risk Premium, Hamada levered beta, Interest Coverage Synthetic Rating (Large/Small cap), and Market Value of Debt estimator.
3. **R&D Expense Capitalization Converter (`R&DConv`)** — Converts R&D from an operating expense to a capital asset with full amortization schedule, adjusted EBIT, and adjusted Book Equity.
4. **Operating Lease Converter (`oplease`)** — Discounts future operating lease commitments at pre-tax cost of debt to estimate Debt Value of Leases, Imputed Depreciation/Interest, and Adjusted EBIT.
5. **Black-Scholes-Merton & Real Options (`optval`)** — Employee Stock Options (with iterative warrant dilution adjustment), Patent / Option to Delay, and Equity as a Call Option in Distressed Firms + Greeks.
6. **DDM / FCFE & Fundamental Multiples (`divginzu` / `fcfeginzu`)** — 2-Stage and H-Model equity valuation plus Justified P/E, P/B, and P/S multiples.

## ScanValue · MRI 투자 분석

[Open ScanValue](https://ohhyeongeun.github.io/damodaran-valuation-lab/scanvalue/) · [한국어 설명과 검증 방법](public/scanvalue/README.md)

Compare MRI protocol changes, storage upgrades and preparation workflows using demand-limited capacity, incremental NPV and break-even volume. Includes local fio JSON and 6-DoF CSV import and CSV export. All defaults are synthetic.

## License & Attribution

- **Code License**: MIT License (original TypeScript/React implementation).
- **Attribution**: Valuation methodologies are inspired by Professor Aswath Damodaran (Stern School of Business, New York University, https://pages.stern.nyu.edu/~adamodar/).
- **Non-Redistribution & Non-Affiliation**: Per Prof. Damodaran's "Guide to Site" policy, this project is non-commercial, does **not** redistribute his original `.xls` spreadsheets or third-party commercial datasets (e.g., Bloomberg / S&P Capital IQ), and is not affiliated with or endorsed by Prof. Aswath Damodaran or NYU Stern.

## Local Development

```bash
npm install
npm test
npm run dev
npm run build
```
