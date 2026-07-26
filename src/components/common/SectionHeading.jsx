import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  gradientTitle,
  subtitle,
  align = 'center',
  className = ''
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const mxClass = align === 'left' ? '' : 'mx-auto';

  return (
    <div className={`max-w-3xl ${alignClass} ${mxClass} mb-12 md:mb-16 ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider text-brand-primary uppercase bg-blue-50 rounded-full mb-3 border border-blue-100">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
        {title}
        {gradientTitle && (
          <span className="block sm:inline bg-gradient-to-r from-brand-primary to-blue-500 bg-clip-text text-transparent ml-0 sm:ml-2">
            {gradientTitle}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
