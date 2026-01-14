import React from 'react';
import { FinancialInputs } from '../types';
import { formatCurrency } from '../utils/financialLogic';
import { Target, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface InputPanelProps {
  inputs: FinancialInputs;
  onChange: (newInputs: FinancialInputs) => void;
  revRatio: number;
}

export const InputPanel: React.FC<InputPanelProps> = ({ inputs, onChange, revRatio }) => {
  
  const update = (key: keyof FinancialInputs, value: number | boolean) => {
    onChange({ ...inputs, [key]: value });
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full">
      <div className="flex items-center gap-2 mb-8 border-b border-slate-100 pb-4">
        <Target className="w-5 h-5 text-blue-600" />
        <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">
          決策參數設定
        </h2>
      </div>

      <div className="space-y-8">
        {/* Revenue Slider Block */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
               <TrendingUp className="w-4 h-4" /> 當季實際營收
            </label>
            <span className="text-2xl font-black text-blue-600 tracking-tight">
              {formatCurrency(inputs.revenue)}
            </span>
          </div>
          <div className="relative pt-1">
            <input
              type="range"
              min="0"
              max="30000000"
              step="100000"
              value={inputs.revenue}
              onChange={(e) => update('revenue', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-500 transition-all"
            />
            <div className="mt-2 flex justify-between text-[10px] font-bold uppercase text-slate-400">
               <span>0</span>
               <span className={`${revRatio >= 1 ? 'text-green-500' : 'text-amber-500'}`}>
                 達成率: {(revRatio * 100).toFixed(1)}%
               </span>
               <span>30M+</span>
            </div>
          </div>
        </div>

        {/* Numeric Inputs Grid */}
        <div className="grid grid-cols-1 gap-6">
            <NumberInput 
                label="存量營收門檻 (Target)" 
                value={inputs.baseRevenue}
                onChange={(v) => update('baseRevenue', v)}
                icon={<Target className="w-3 h-3" />}
            />
             <NumberInput 
                label="當季稅後淨利 (Net Profit)" 
                value={inputs.netProfit}
                onChange={(v) => update('netProfit', v)}
                color="text-green-600"
                icon={<DollarSign className="w-3 h-3" />}
            />
             <NumberInput 
                label="未支付債務總額 (Unpaid Debt)" 
                value={inputs.unpaidDebt}
                onChange={(v) => update('unpaidDebt', v)}
                color="text-slate-600"
                icon={<AlertTriangle className="w-3 h-3" />}
            />
        </div>

        {/* Consecutive Fail Toggle */}
        <div className={`p-5 rounded-2xl border transition-colors duration-300 flex items-center justify-between cursor-pointer ${
            inputs.consecutiveFail 
            ? 'bg-red-50 border-red-200' 
            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
        }`}
        onClick={() => update('consecutiveFail', !inputs.consecutiveFail)}
        >
            <div className="flex flex-col">
                <span className={`text-xs font-black uppercase tracking-wider mb-1 ${inputs.consecutiveFail ? 'text-red-600' : 'text-slate-500'}`}>
                    風險標記
                </span>
                <span className={`text-sm font-bold ${inputs.consecutiveFail ? 'text-red-800' : 'text-slate-700'}`}>
                    連續兩季營運未達標？
                </span>
            </div>
            
            <div className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ${inputs.consecutiveFail ? 'bg-red-500' : 'bg-slate-300'}`}>
                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${inputs.consecutiveFail ? 'translate-x-5' : 'translate-x-0'}`} />
            </div>
        </div>
      </div>
    </div>
  );
};

interface NumberInputProps {
    label: string;
    value: number;
    onChange: (val: number) => void;
    color?: string;
    icon?: React.ReactNode;
}

const NumberInput: React.FC<NumberInputProps> = ({ label, value, onChange, color = "text-slate-800", icon }) => (
    <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
        <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-1">
            {icon} {label}
        </label>
        <input 
            type="number" 
            className={`w-full bg-transparent font-black outline-none text-xl ${color} placeholder-slate-300`} 
            value={value} 
            onChange={(e) => onChange(Number(e.target.value))}
            step={10000}
        />
    </div>
);
