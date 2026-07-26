import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import SectionHeading from '../components/common/SectionHeading';
import PricingCard from '../components/pricing/PricingCard';
import ComparisonMatrix from '../components/pricing/ComparisonMatrix';
import FAQAccordion from '../components/common/FAQAccordion';
import CTASection from '../components/common/CTASection';
import { pricingData } from '../data/pricingData';
import { faqData } from '../data/faqData';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <main id="main-content">
      {/* SEO Injection */}
      <SEO
        title="Predictable Pricing Tiers — FlowPilot AI"
        description="Choose the pricing plan that fits your team's workflow execution volume, from startups to large enterprise operations."
      />

      {/* Pricing Hero Header */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="pricing-hero-heading">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-blue-50 text-brand-primary border border-blue-100 uppercase mb-4">
            PRICING OPTIONS
          </span>
          <h1
            id="pricing-hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto font-heading mb-6"
          >
            Predictable Pricing for <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-primary to-blue-600 bg-clip-text text-transparent">
              High-Output Teams
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
            Pick a tier that scales with your execution volume. Upgrade, downgrade, or cancel anytime with zero hidden fees.
          </p>

          {/* Billing Cycle Switch/Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-semibold transition-colors ${!isAnnual ? 'text-slate-950 font-bold' : 'text-slate-500'}`}>
              Billed Monthly
            </span>
            
            <button
              type="button"
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 transition-colors duration-200 ease-in-out"
              aria-checked={isAnnual}
              role="switch"
              aria-label="Toggle annual pricing"
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isAnnual ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>

            <span className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${isAnnual ? 'text-slate-950 font-bold' : 'text-slate-500'}`}>
              Billed Annually
              <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-green-100 text-green-700 border border-green-200">
                20% OFF
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="pb-20 md:pb-28 bg-white" aria-label="Subscription packages">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {pricingData.tiers.map((tier) => (
              <div key={tier.id}>
                <PricingCard tier={tier} isAnnual={isAnnual} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Comparison Table Matrix */}
      <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-200/50" aria-label="Plan details comparison matrix">
        <div className="max-w-7xl mx-auto px-6">
          <ComparisonMatrix matrix={pricingData.matrix} />
        </div>
      </section>

      {/* Pricing FAQs Accordion */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="pricing-faq-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            id="pricing-faq-heading"
            eyebrow="Billing Queries"
            title="Subscription & Billing FAQs"
            subtitle="Common questions regarding free trials, cancellations, data limits, and support models."
          />
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <CTASection />
    </main>
  );
}
