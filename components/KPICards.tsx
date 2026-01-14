import React from 'react';
import { CalculationResult, SystemMode } from '../types';
import { formatCurrency } from '../utils/financialLogic';
import { ShieldAlert, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const KPICards: React.FC<{ result: CalculationResult }> = ({ result }) => {
  const { mode, debtReserve, distributable, incrementalAmt } = result;

  const modeConfig = {
    [SystemMode.NORMAL]: {
      label: '準予分潤 (Growth)',
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: CheckCircle2
    },
    [SystemMode.CAUTION]: {
      label: '獎金遞延 (Deferral)',
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      icon: AlertTriangle
    },
    [SystemMode.CRITICAL]: {
      label: '紅利重置 (Reset)',
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: ShieldAlert
    }
  };

  const currentConfig = modeConfig[mode];
  const Icon = currentConfig.icon;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Status Card */}
      <div className={`p-6 rounded-3xl border-2 shadow-sm flex items-center justify-between ${currentConfig.bg} ${currentConfig.border}`}>
        <div>
          <div className="text-[10px] font-black uppercase opacity-60 mb-1 tracking-widest text-slate-900">
            System Status
          </div>
          <div className={`text-2xl font-black tracking-tight ${currentConfig.color}`}>
            {currentConfig.label}
          </div>
        </div>
        <div className={`p-3 rounded-2xl bg-white/50 ${currentConfig.color}`}>
            <Icon className="w-8 h-8" />
        </div>
      </div>

      {/* Debt Reserve Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-center">
        <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                Risk Reserve (Debt 30%)
            </span>
            <ShieldAlert className="w-4 h-4 text-slate-300" />
        </div>
        <div className="text-2xl font-black text-slate-800 tracking-tight">
           {formatCurrency(debtReserve)}
        </div>
        <div className="w-full bg-slate-100 h-1.5 mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-slate-400 w-[30%]"></div>
        </div>
      </div>

      {/* Incremental Profit Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl shadow-lg text-white flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp className="w-24 h-24" />
        </div>
        <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black uppercase text-blue-200 tracking-widest">
                    Excess Growth Profit
                </span>
            </div>
            <div className="text-2xl font-black tracking-tight text-white">
            {formatCurrency(incrementalAmt)}
            </div>
            <div className="text-xs font-medium text-blue-200 mt-1">
                Allocated to Strategy Pool
            </div>
        </div>
      </div>
    </div>
  );
};
