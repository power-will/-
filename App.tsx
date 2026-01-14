import React, { useState, useMemo } from 'react';
import { FinancialInputs } from './types';
import { calculateDistribution } from './utils/financialLogic';
import { InputPanel } from './components/InputPanel';
import { DistributionView } from './components/DistributionView';
import { KPICards } from './components/KPICards';
import { ArrowRight, Info } from 'lucide-react';

const App = () => {
  // Initial State
  const [inputs, setInputs] = useState<FinancialInputs>({
    revenue: 13000000,
    baseRevenue: 10000000,
    netProfit: 2500000,
    unpaidDebt: 2000000,
    consecutiveFail: false,
  });

  // Calculation Memoization
  const result = useMemo(() => calculateDistribution(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-slate-800 pb-20 selection:bg-blue-100">
      
      {/* Header Decoration */}
      <div className="h-64 bg-slate-900 absolute top-0 w-full z-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-800 to-slate-900 opacity-90"></div>
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-600 rounded-full filter blur-[100px] opacity-20 animate-pulse"></div>
          <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-600 rounded-full filter blur-[80px] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-12">
        
        {/* Header Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md mb-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="text-[10px] font-black tracking-widest uppercase text-blue-100">Premium Edition v2.0</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2 leading-tight">
                    分錢藝術
                    <span className="block text-slate-400 text-xl md:text-2xl font-medium mt-1">
                        Bonus Allocation Decision System
                    </span>
                </h1>
            </div>
            <div className="text-right hidden md:block">
                <p className="text-slate-400 text-sm font-medium italic">
                    "Balancing Stakeholder Equity & Risk Boundaries"
                </p>
            </div>
        </div>

        {/* Dashboard Grid */}
        <KPICards result={result} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* Left Column: Inputs */}
            <div className="lg:col-span-4 h-full">
                <InputPanel 
                    inputs={inputs} 
                    onChange={setInputs} 
                    revRatio={result.revRatio}
                />
            </div>

            {/* Right Column: Visualization & Advice */}
            <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Chart Section */}
                <div className="h-[500px] lg:h-[400px]">
                    <DistributionView result={result} />
                </div>

                {/* Strategy/Advice Box */}
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-900"></div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl text-slate-600">
                           <Info className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-black text-lg text-slate-800 mb-2 flex items-center gap-2">
                                系統決策建議 
                                <span className="text-xs font-normal text-slate-400 px-2 py-0.5 border rounded-full">AI Logic</span>
                            </h3>
                            <p className="text-slate-600 leading-relaxed font-medium">
                                {result.advice}
                            </p>
                            
                            <div className="mt-6 flex flex-wrap gap-2">
                                <Badge label={result.label} />
                                {result.revRatio > 1 && <Badge label="超額利潤" active />}
                                {inputs.consecutiveFail && <Badge label="風險控管" warning />}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ label, active, warning }: { label: string; active?: boolean; warning?: boolean }) => {
    let classes = "bg-slate-100 text-slate-500 border-slate-200";
    if (active) classes = "bg-blue-50 text-blue-600 border-blue-100";
    if (warning) classes = "bg-red-50 text-red-600 border-red-100";

    return (
        <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${classes}`}>
            {label}
        </span>
    )
}

export default App;
