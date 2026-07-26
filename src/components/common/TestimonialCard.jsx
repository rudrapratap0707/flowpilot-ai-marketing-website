import React from 'react';

export default function TestimonialCard({ quote, author, role, company, avatar }) {
  return (
    <div className="flex flex-col bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 relative h-full">
      {/* Decorative quotes */}
      <span className="absolute top-6 left-6 text-slate-100 font-serif text-8xl leading-none pointer-events-none select-none select-none">
        &ldquo;
      </span>
      
      {/* Stars rating */}
      <div className="flex items-center gap-1 mb-6 relative z-10">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 text-amber-400 fill-amber-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <blockquote className="flex-grow text-slate-700 text-base leading-relaxed relative z-10 font-normal mb-8">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div className="flex items-center gap-4 border-t border-slate-100 pt-6 relative z-10 mt-auto">
        <img
          src={avatar}
          alt={author}
          className="w-12 h-12 rounded-full object-cover border border-slate-100 bg-slate-50"
          loading="lazy"
        />
        <div>
          <cite className="not-italic font-bold text-slate-900 block text-sm sm:text-base">
            {author}
          </cite>
          <span className="text-xs text-slate-500 font-medium block mt-0.5">
            {role} &bull; <span className="text-slate-600 font-semibold">{company}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
