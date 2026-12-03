import React from 'react';
import { Menu, Bell, Search, Sparkles } from 'lucide-react';

export default function Navbar({ onMenuClick, currentTab }) {
  const getTabTitle = (tab) => {
    switch (tab) {
      case 'projects':
        return 'Project Directory';
      case 'schedule':
        return 'My Schedule';
      case 'settings':
        return 'Preferences';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Left side: Hamburger toggle + breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-800">
            {getTabTitle(currentTab)}
          </span>
        </div>
      </div>

      {/* Right side: Search bar & Notification */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 gap-2 text-xs text-slate-400 w-52 focus-within:w-64 focus-within:border-purple-400 focus-within:bg-white transition-all">
          <Search className="w-3.5 h-3.5" />
          <input 
            type="text" 
            placeholder="Search items..." 
            className="bg-transparent border-none outline-none text-slate-700 w-full placeholder-slate-400"
          />
        </div>

        <button 
          className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-600" />
        </button>

        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-semibold text-xs flex items-center justify-center border border-purple-200">
          JD
        </div>
      </div>
    </header>
  );
}
