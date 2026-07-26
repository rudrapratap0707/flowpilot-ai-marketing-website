import React from 'react';

export default function ComparisonMatrix({ matrix }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Detailed Feature Comparison
        </h3>
        <p className="text-sm text-slate-500 font-normal leading-relaxed mt-1">
          Review limits, security policies, and sync execution profiles across our tier structures.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="py-4.5 px-6 text-sm font-bold text-slate-950">Features</th>
              <th className="py-4.5 px-6 text-sm font-bold text-slate-950 w-1/4">Starter</th>
              <th className="py-4.5 px-6 text-sm font-bold text-slate-950 w-1/4">Growth</th>
              <th className="py-4.5 px-6 text-sm font-bold text-slate-950 w-1/4">Enterprise</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-100">
            {matrix.map((categoryGroup, catIdx) => (
              <React.Fragment key={catIdx}>
                {/* Category Header Row */}
                <tr className="bg-slate-100/50">
                  <td colSpan={4} className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-slate-550 font-heading">
                    {categoryGroup.category}
                  </td>
                </tr>

                {/* Category Feature Rows */}
                {categoryGroup.items.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-slate-50/40 transition-colors">
                    <td className="py-4.5 px-6 text-sm font-semibold text-slate-800">
                      {row.name}
                    </td>
                    <td className="py-4.5 px-6 text-sm text-slate-650 font-medium">
                      {row.starter}
                    </td>
                    <td className="py-4.5 px-6 text-sm text-slate-650 font-medium">
                      {row.growth}
                    </td>
                    <td className="py-4.5 px-6 text-sm text-slate-800 font-bold">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
