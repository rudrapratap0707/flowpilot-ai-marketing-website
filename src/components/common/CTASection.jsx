import React from 'react';
import Button from './Button';

export default function CTASection({
  title = "Ready to automate your business workflows?",
  subtitle = "Join thousands of fast-growing teams who use FlowPilot AI to eliminate double data entry and streamline their operations.",
  primaryCtaText = "Get Started Free",
  secondaryCtaText = "Book a Live Demo",
  primaryCtaTo = "/contact",
  secondaryCtaTo = "/contact"
}) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden px-8 py-16 md:p-20 text-center shadow-xl border border-slate-800">
          {/* Background Decorative Gradients */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 translate-y-1/3 w-[300px] h-[300px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase mb-6">
              Start Free Today
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h2>
            
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to={primaryCtaTo} variant="primary" size="lg" className="w-full sm:w-auto">
                {primaryCtaText}
              </Button>
              <Button to={secondaryCtaTo} variant="outline" size="lg" className="w-full sm:w-auto text-white border-slate-700 hover:bg-slate-800">
                {secondaryCtaText}
              </Button>
            </div>
            
            <p className="mt-6 text-xs text-slate-400">
              No credit card required. 14-day free trial on Growth features.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
