export interface LeaseConverterInput {
  preTaxCostOfDebt: number; // e.g., 0.055
  currentYearLeaseExpense: number; // ($M)
  commitmentsYr1To5: [number, number, number, number, number]; // ($M)
  commitmentsBeyondYr5: number; // Lump sum ($M)
  reportedOperatingIncome: number; // ($M)
  reportedBookDebt: number; // ($M)
}

export interface LeaseRow {
  period: string;
  commitment: number;
  pvFactor: number;
  pvCommitment: number;
}

export interface LeaseConverterOutput {
  rows: LeaseRow[];
  embeddedYearsBeyond5: number;
  totalLeaseLifeYears: number;
  debtValueOfLeases: number;
  imputedDepreciation: number;
  imputedInterestExpense: number;
  adjustedOperatingIncomeDepMethod: number;
  adjustedOperatingIncomeIntMethod: number;
  adjustedTotalDebt: number;
}

export const DEFAULT_LEASE_INPUT: LeaseConverterInput = {
  preTaxCostOfDebt: 0.055,
  currentYearLeaseExpense: 420,
  commitmentsYr1To5: [450, 430, 400, 370, 350],
  commitmentsBeyondYr5: 1600,
  reportedOperatingIncome: 1800,
  reportedBookDebt: 3500,
};

export function calculateLeaseConversion(input: LeaseConverterInput): LeaseConverterOutput {
  const kd = Math.max(0.0001, input.preTaxCostOfDebt);
  const rows: LeaseRow[] = [];
  let debtValueOfLeases = 0;

  for (let i = 0; i < 5; i++) {
    const yr = i + 1;
    const commitment = Math.max(0, input.commitmentsYr1To5[i] ?? 0);
    const pvFactor = 1 / Math.pow(1 + kd, yr);
    const pvCommitment = commitment * pvFactor;
    debtValueOfLeases += pvCommitment;
    rows.push({
      period: `Year ${yr}`,
      commitment,
      pvFactor,
      pvCommitment,
    });
  }

  const avgYr1To5 =
    input.commitmentsYr1To5.reduce((acc, v) => acc + Math.max(0, v), 0) / 5;

  let embeddedYearsBeyond5 = 0;
  if (input.commitmentsBeyondYr5 > 0) {
    embeddedYearsBeyond5 =
      avgYr1To5 > 0
        ? Math.max(1, Math.round(input.commitmentsBeyondYr5 / avgYr1To5))
        : 1;
    const annualBeyond = input.commitmentsBeyondYr5 / embeddedYearsBeyond5;
    // PV of annuity of `annualBeyond` for `embeddedYearsBeyond5` years, discounted back 5 years
    const annuityFactorAtYr5 =
      (1 - Math.pow(1 + kd, -embeddedYearsBeyond5)) / kd;
    const pvFactor = annuityFactorAtYr5 / Math.pow(1 + kd, 5);
    const pvBeyond = annualBeyond * pvFactor;
    debtValueOfLeases += pvBeyond;

    rows.push({
      period: `Years 6–${5 + embeddedYearsBeyond5} (${embeddedYearsBeyond5} yrs @ ${annualBeyond.toFixed(1)}/yr)`,
      commitment: input.commitmentsBeyondYr5,
      pvFactor: pvBeyond / input.commitmentsBeyondYr5,
      pvCommitment: pvBeyond,
    });
  }

  const totalLeaseLifeYears = 5 + embeddedYearsBeyond5;
  const imputedDepreciation = debtValueOfLeases / totalLeaseLifeYears;
  const imputedInterestExpense = debtValueOfLeases * kd;

  const adjustedOperatingIncomeDepMethod =
    input.reportedOperatingIncome + input.currentYearLeaseExpense - imputedDepreciation;
  const adjustedOperatingIncomeIntMethod =
    input.reportedOperatingIncome + imputedInterestExpense;
  const adjustedTotalDebt = input.reportedBookDebt + debtValueOfLeases;

  return {
    rows,
    embeddedYearsBeyond5,
    totalLeaseLifeYears,
    debtValueOfLeases,
    imputedDepreciation,
    imputedInterestExpense,
    adjustedOperatingIncomeDepMethod,
    adjustedOperatingIncomeIntMethod,
    adjustedTotalDebt,
  };
}
