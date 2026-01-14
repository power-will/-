export enum SystemMode {
  NORMAL = 'NORMAL',
  CAUTION = 'CAUTION',
  CRITICAL = 'CRITICAL',
}

export interface FinancialInputs {
  revenue: number;
  baseRevenue: number;
  netProfit: number;
  unpaidDebt: number;
  consecutiveFail: boolean;
}

export interface DistributionSplit {
  shareholders: number; // S: 股東
  operations: number;   // O: 營運
  strategy: number;     // St: 策略/執行
}

export interface CalculationResult {
  distributable: number;
  debtReserve: number;
  mode: SystemMode;
  split: DistributionSplit;
  label: string;
  advice: string;
  revRatio: number;
  baselineAmt: number;
  incrementalAmt: number;
}