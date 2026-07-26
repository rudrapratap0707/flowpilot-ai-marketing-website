import React from 'react';

export default function TrustedBy() {
  return (
    <section className="py-8 bg-slate-50 border-y border-slate-200/60" aria-label="Trusted by partners">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 font-heading">
          Trusted by high-growth engineering & product organizations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16 opacity-55 hover:opacity-85 transition-opacity duration-300">
          {/* Microsoft */}
          <div className="flex items-center gap-1.5 font-sans font-bold text-slate-500 text-lg">
            <svg className="w-5 h-5" viewBox="0 0 23 23" fill="currentColor">
              <rect x="0" y="0" width="10.5" height="10.5" fill="#F25022" />
              <rect x="11.5" y="0" width="10.5" height="10.5" fill="#7FBA00" />
              <rect x="0" y="11.5" width="10.5" height="10.5" fill="#00A4EF" />
              <rect x="11.5" y="11.5" width="10.5" height="10.5" fill="#FFB900" />
            </svg>
            <span>Microsoft</span>
          </div>

          {/* Stripe */}
          <div className="font-serif font-black text-slate-500 text-xl tracking-tight">
            Stripe
          </div>

          {/* Spotify */}
          <div className="flex items-center gap-1.5 font-sans font-bold text-slate-500 text-lg tracking-tight">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.893-.98-.336.075-.668-.135-.745-.47-.077-.337.135-.668.47-.745 3.856-.88 7.15-.51 9.82 1.13.297.18.388.563.208.858zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.078-1.182-.413.125-.847-.107-.972-.52-.125-.413.108-.847.52-.972 3.67-1.114 8.243-.57 11.344 1.34.367.227.487.708.26 1.074zm.106-2.834C14.398 8.8 8.784 8.614 5.546 9.596c-.538.163-1.1-.146-1.264-.683-.164-.537.147-1.1.684-1.263 3.73-1.13 9.912-.916 14.953 2.076.484.287.643.905.356 1.39-.287.485-.905.644-1.39.356z"/>
            </svg>
            <span>Spotify</span>
          </div>

          {/* Slack */}
          <div className="flex items-center gap-1.5 font-sans font-black text-slate-500 text-lg tracking-tight">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.824a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.824 5.043a2.528 2.528 0 0 1 2.52-2.52 2.528 2.528 0 0 1 2.522 2.52v2.52h-2.522a2.528 2.528 0 0 1-2.52-2.52zm0 1.261a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.782a2.528 2.528 0 0 1-2.52-2.522V8.824a2.528 2.528 0 0 1 2.52-2.52h5.042zm10.134 3.782a2.528 2.528 0 0 1 2.52-2.52 2.528 2.528 0 0 1 2.522 2.52 2.528 2.528 0 0 1-2.522 2.52h-2.52v-2.52zm-1.262 0a2.528 2.528 0 0 1-2.52 2.52h-5.043a2.528 2.528 0 0 1-2.522-2.52V3.782a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043zm-3.781 10.132a2.528 2.528 0 0 1-2.52 2.52 2.528 2.528 0 0 1-2.522-2.52v-2.52h2.522a2.528 2.528 0 0 1 2.52 2.52zm0-1.262a2.528 2.528 0 0 1-2.52-2.52v-5.043a2.528 2.528 0 0 1 2.52-2.522h5.043a2.528 2.528 0 0 1 2.52 2.522v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z"/>
            </svg>
            <span>Slack</span>
          </div>

          {/* Dropbox */}
          <div className="flex items-center gap-1.5 font-sans font-bold text-slate-500 text-lg tracking-tight">
            <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.3 3L1.5 6.1l4.8 3.1 4.8-3.1L6.3 3zm11.4 0L12.9 6.1l4.8 3.1 4.8-3.1L17.7 3zM1.5 12.3l4.8 3.1 4.8-3.1-4.8-3.1-4.8 3.1zm16.2-3.1l-4.8 3.1 4.8 3.1 4.8-3.1-4.8-3.1zM6.3 16.3l4.8 3.1 1.8-1.2v-1.9l-6.6-4v4zm11.4 0l-1.8-1.2v1.9l6.6 4v-4l-4.8-6.7z"/>
            </svg>
            <span>Dropbox</span>
          </div>
        </div>
      </div>
    </section>
  );
}
