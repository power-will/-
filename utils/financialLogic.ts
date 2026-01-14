import { FinancialInputs, CalculationResult, SystemMode } from '../types';

export const calculateDistribution = (inputs: FinancialInputs): CalculationResult => {
  const { revenue, baseRevenue, netProfit, unpaidDebt, consecutiveFail } = inputs;

  // 1. Debt Reserve Calculation (30% of unpaid debt)
  const debtReserve = unpaidDebt * 0.3;

  // 2. Distributable Profit Pool
  const distributable = Math.max(0, netProfit - debtReserve);

  // 3. Status Determination
  const isMet = revenue >= baseRevenue;
  let mode = SystemMode.NORMAL;
  if (!isMet) {
    mode = consecutiveFail ? SystemMode.CRITICAL : SystemMode.CAUTION;
  }

  // 4. Baseline vs Incremental Logic
  // avoid division by zero
  const safeBaseRevenue = baseRevenue || 1;
  const revRatio = revenue / safeBaseRevenue;

  // If revenue < base, all distributable is considered 'baseline' conceptually, 
  // but scaled down naturally since netProfit likely dropped.
  // If revenue > base, we split the pool.
  // Baseline Amount represents the portion of profit attributable to the "Base" revenue.
  // Ratio >= 1 means we met target. The baseline portion is (1 / ratio) of the total.
  const baselineAmt = distributable * (revRatio >= 1 ? (1 / revRatio) : 1);
  const incrementalAmt = Math.max(0, distributable - baselineAmt);

  // 5. Distribution Strategy
  let split = { shareholders: 0, operations: 0, strategy: 0 };
  let label = "";
  let advice = "";

  if (mode === SystemMode.CRITICAL) {
    // Risk Compensation Mode
    split = {
      shareholders: distributable,
      operations: 0,
      strategy: 0,
    };
    label = "風險補償模式：全額歸屬股東";
    advice = "警告：連續營運未達標，啟動防禦機制。獎金全數轉移以補償股東風險損失，請立即檢討核心商業模式。";
  } else if (mode === SystemMode.CAUTION) {
    // Deferral Mode
    split = {
      shareholders: distributable * 0.6,
      operations: distributable * 0.1,
      strategy: distributable * 0.3, // Often deferred
    };
    label = "遞延模式：預覽存量分配中";
    advice = "觀測：營收未達標，進入黃燈區。獎金採保守分配並部分遞延。請注意避免連續兩季不達標觸發熔斷機制。";
  } else {
    // Normal / Growth Mode
    // Baseline Split: 50% S, 10% O, 40% St
    const baseS = baselineAmt * 0.5;
    const baseO = baselineAmt * 0.1;
    const baseSt = baselineAmt * 0.4;

    // Incremental Split: 10% S, 20% O, 70% St (High incentive for growth)
    const incS = incrementalAmt * 0.1;
    const incO = incrementalAmt * 0.2;
    const incSt = incrementalAmt * 0.7;

    split = {
      shareholders: baseS + incS,
      operations: baseO + incO,
      strategy: baseSt + incSt,
    };
    label = "超額成長模式：高斜率激勵中";
    
    if (revRatio > 1.2) {
      advice = "優異：增量利潤顯著，分配機制已自動切換為高斜率激勵，當前資源高度向執行團隊傾斜以維持動能。";
    } else {
      advice = "穩健：符合存量預期，正逐步累積增量動能。建議加大營運槓桿以突破成長門檻。";
    }
  }

  return {
    distributable,
    debtReserve,
    mode,
    split,
    label,
    advice,
    revRatio,
    baselineAmt,
    incrementalAmt,
  };
};

export const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('zh-TW', { 
    style: 'currency', 
    currency: 'TWD', 
    maximumFractionDigits: 0 
  }).format(val);
};

export const formatPercent = (val: number) => {
    return new Intl.NumberFormat('zh-TW', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(val);
};
