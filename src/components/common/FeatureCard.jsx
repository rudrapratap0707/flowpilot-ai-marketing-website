import React from 'react';
import * as Icons from 'lucide-react';

export default function FeatureCard({ icon, title, shortDesc, fullDesc, index }) {
  // Dynamically resolve lucide icons
  const IconComponent = Icons[icon] || Icons.HelpCircle;

  // Format index as step number (e.g., 01, 02)
  const stepNumber = String(index + 1).padStart(2, '0');

  return (
    <div className="group relative bg-white border border-slate-200/80 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden">
      {/* Decorative hover glow backdrop */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 bg-blue-50/80 rounded-xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 border border-blue-100/50 shadow-sm">
            <IconComponent className="w-6 h-6 stroke-[2]" aria-hidden="true" />
          </div>
          <span className="text-sm font-bold font-heading text-slate-300 group-hover:text-brand-primary/40 transition-colors duration-300">
            {stepNumber}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-950">
          {title}
        </h3>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
          {shortDesc}
        </p>
      </div>

      <div className="border-t border-slate-100/60 pt-4 mt-2">
        <p className="text-xs text-slate-400 group-hover:text-slate-500 leading-normal">
          {fullDesc}
        </p>
      </div>
    </div>
  );
}
