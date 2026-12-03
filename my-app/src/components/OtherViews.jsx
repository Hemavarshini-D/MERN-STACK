import React from 'react';
import { 
  BarChart2, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Sliders, 
  Mail, 
  Bell, 
  CheckCircle,
  ExternalLink
} from 'lucide-react';

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analytics Overview</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Real-time performance indicators and audience insights</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
            Export CSV
          </button>
          <button className="px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm">
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Page Views</p>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">128,490</h4>
          <span className="inline-block mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 px-2 py-0.5 rounded-full">
            +18.2% vs last month
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Average Session Duration</p>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">4m 32s</h4>
          <span className="inline-block mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 px-2 py-0.5 rounded-full">
            +3.4% vs last month
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Bounce Rate</p>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">32.8%</h4>
          <span className="inline-block mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 px-2 py-0.5 rounded-full">
            -4.1% improvement
          </span>
        </div>
      </div>

      {/* Simulated Weekly Traffic Bars */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Weekly Visits Velocity</h4>
        <div className="h-44 flex items-end justify-between gap-2 pt-6">
          {[
            { day: 'Mon', h: '60%' },
            { day: 'Tue', h: '75%' },
            { day: 'Wed', h: '90%' },
            { day: 'Thu', h: '65%' },
            { day: 'Fri', h: '98%' },
            { day: 'Sat', h: '45%' },
            { day: 'Sun', h: '55%' },
          ].map((bar) => (
            <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
              <div 
                style={{ height: bar.h }}
                className="w-full max-w-[42px] bg-blue-500/80 group-hover:bg-blue-600 rounded-t-md transition-all duration-300 relative"
              />
              <span className="text-xs text-slate-400 dark:text-slate-500">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CustomersView() {
  const customers = [
    { name: 'Sarah Connor', role: 'CTO at Cyberdyne', spent: '$4,200', status: 'Active' },
    { name: 'Bruce Wayne', role: 'Director at Wayne Tech', spent: '$12,800', status: 'Active' },
    { name: 'Diana Prince', role: 'Lead Architect', spent: '$3,150', status: 'Active' },
    { name: 'Peter Parker', role: 'Freelance Engineer', spent: '$890', status: 'Inactive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Customer Directory</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Manage customer profiles and client relationships</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total Clients: 4</span>
          <button className="px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
            + Add Customer
          </button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {customers.map((c) => (
            <div key={c.name} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{c.name}</h4>
                  <p className="text-xs text-slate-400">{c.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.spent}</p>
                <span className={`inline-block text-[11px] px-2 py-0.5 rounded-full font-medium ${
                  c.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SettingsView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Workspace Settings</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Customize your dashboard preferences and system controls</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Profile Information</h3>
          <p className="text-xs text-slate-400 mt-0.5">Update your display name and email address</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Display Name</label>
              <input 
                type="text" 
                defaultValue="Alex Rivera"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Email Address</label>
              <input 
                type="email" 
                defaultValue="alex@company.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Security & API Keys</h3>
          <p className="text-xs text-slate-400 mt-0.5">Manage two-factor authentication and token access</p>
          <div className="mt-4 flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/60 rounded-lg border border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</p>
                <p className="text-[11px] text-slate-400">Secured via Authenticator App</p>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-md font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              Enabled
            </span>
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button className="px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
            Cancel
          </button>
          <button className="px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

