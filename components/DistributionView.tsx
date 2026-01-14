import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CalculationResult, SystemMode } from '../types';
import { formatCurrency, formatPercent } from '../utils/financialLogic';
import { Users, Briefcase, Zap, AlertOctagon } from 'lucide-react';

interface DistributionViewProps {
  result: CalculationResult;
}

export const DistributionView: React.FC<DistributionViewProps> = ({ result }) => {
  const { split, distributable, mode } = result;

  const data = [
    { name: '股東 (Shareholders)', value: split.shareholders, color: '#3b82f6', icon: Users },
    { name: '營運 (Operations)', value: split.operations, color: '#10b981', icon: Briefcase },
    { name: '策略/執行 (Strategy)', value: split.strategy, color: '#8b5cf6', icon: Zap },
  ].filter(item => item.value > 0);

  const emptyData = [{ name: 'No Distribution', value: 1, color: '#e2e8f0' }];

  const totalValue = split.shareholders + split.operations + split.strategy;

  // If no distributable amount or total is 0 (rounding)
  const hasData = totalValue > 100; // minimal threshold

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const dataItem = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs">
          <p className="font-bold mb-1">{dataItem.name}</p>
          <p className="text-lg font-black">{formatCurrency(dataItem.value)}</p>
          <p className="opacity-70">{formatPercent(dataItem.value / (totalValue || 1))}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full flex flex-col">
       <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
         <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-100 rounded-lg text-indigo-600">
                <Zap className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">
            分配模型模擬
            </h2>
         </div>
         <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded-md text-slate-500">
            Total: {formatCurrency(totalValue)}
         </span>
      </div>

      <div className="flex-1 min-h-[300px] relative">
        {mode === SystemMode.CRITICAL && (
             <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                 <div className="bg-red-50/90 backdrop-blur border border-red-200 p-4 rounded-2xl text-center shadow-lg animate-pulse">
                    <AlertOctagon className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <p className="text-red-700 font-bold">Risk Compensation Active</p>
                 </div>
             </div>
        )}
        
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={hasData ? data : emptyData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              cornerRadius={8}
            >
              {(hasData ? data : emptyData).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <p className="text-xs font-bold text-slate-400 uppercase">Distributable</p>
            <p className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
                {formatCurrency(distributable)}
            </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3">
         {data.map((item, i) => (
             <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 group hover:border-blue-200 transition-colors">
                 <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm" style={{ backgroundColor: item.color }}>
                        <item.icon className="w-4 h-4" />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-500">{item.name}</span>
                        <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${(item.value / (totalValue || 1)) * 100}%`, backgroundColor: item.color }} />
                        </div>
                     </div>
                 </div>
                 <div className="text-right">
                     <span className="block font-black text-slate-700">{formatCurrency(item.value)}</span>
                     <span className="text-[10px] font-bold text-slate-400">{formatPercent(item.value / (totalValue || 1))}</span>
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};
