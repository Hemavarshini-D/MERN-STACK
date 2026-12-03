import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export default function SimpleCard({ title, description, tag, status, buttonText = "View Details", onClick }) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-2 mb-3">
        {tag && (
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-purple-50 text-purple-700">
            {tag}
          </span>
        )}
        {status && (
          <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-purple-500" />
            {status}
          </span>
        )}
      </div>

      {/* Styled large purple title like in the screenshot */}
      <h3 className="text-xl sm:text-2xl font-bold text-purple-700 tracking-tight">
        {title}
      </h3>

      {/* Simple subtitle/description */}
      <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-2xl">
        {description}
      </p>

      {/* Purple action button like in the screenshot */}
      <div className="mt-5">
        <button
          onClick={onClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium text-xs sm:text-sm shadow-sm shadow-purple-600/20 active:scale-98 transition-all"
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

