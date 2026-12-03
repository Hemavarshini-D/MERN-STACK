import React from 'react';
import { 
  ArrowUpRight, 
  Globe, 
  Smartphone, 
  Laptop, 
  Layers 
} from 'lucide-react';

export default function AnalyticsPreview() {
  const trafficSources = [
    { name: 'Direct Traffic', percentage: 48, visitors: '14,290', icon: Globe, color: 'bg-blue-500' },
    { name: 'Organic Search', percentage: 28, visitors: '8,410', icon: Laptop, color: 'bg-emerald-500' },
    { name: 'Social Media', percentage: 16, visitors: '4,800', icon: Smartphone, color: 'bg-violet-500' },
    { name: 'Referral & Other', percentage: 8, visitors: '2,390', icon: Layers, color: 'bg-amber-500' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Traffic Breakdown</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Top acquisition channels this month</p>
          </div>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Multi-segment Bar */}
        <div className="mt-5">
          <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800 gap-0.5">
            <div style={{ width: '48%' }} className="bg-blue-500 transition-all duration-500" title="Direct: 48%" />
            <div style={{ width: '28%' }} className="bg-emerald-500 transition-all duration-500" title="Organic: 28%" />
            <div style={{ width: '16%' }} className="bg-violet-500 transition-all duration-500" title="Social: 16%" />
            <div style={{ width: '8%' }} className="bg-amber-500 transition-all duration-500" title="Referral: 8%" />
          </div>
        </div>

        {/* Source List */}
        <div className="mt-5 space-y-3.5">
          {trafficSources.map((source) => {
            const Icon = source.icon;
            return (
              <div key={source.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${source.color}`} />
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {source.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400 dark:text-slate-500">{source.visitors}</span>
                  <span className="font-semibold text-slate-900 dark:text-white w-8 text-right">
                    {source.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Target Progress Card */}
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">Monthly Target Goal</span>
          <span className="font-bold text-blue-600 dark:text-blue-400">78% achieved</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full w-[78%]" />
        </div>
        <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500 text-right">
          $39,000 / $50,000 goal
        </p>
      </div>
    </div>
  );
}

