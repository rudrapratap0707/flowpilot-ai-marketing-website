import React from 'react';
import { Check } from 'lucide-react';
import Button from '../common/Button';

export default function PricingCard({ tier, isAnnual }) {
  const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;
  const billingText = price === 'Custom' ? '' : isAnnual ? '/mo, billed annually' : '/mo, billed monthly';

  return (
    <div
      className={`flex flex-col relative bg-white rounded-3xl p-8 transition-all duration-300 h-full border ${
        tier.popular
          ? 'border-brand-primary ring-2 ring-blue-600/10 shadow-xl md:-translate-y-2'
          : 'border-slate-200 hover:border-slate-350 shadow-sm'
      }`}
    >
      {/* Popular Badge */}
      {tier.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold bg-brand-primary text-white tracking-wider uppercase shadow-md shadow-blue-500/10">
          Most Popular
        </span>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">{tier.name}</h3>
        <p className="text-sm text-slate-500 font-normal leading-relaxed h-12">
          {tier.description}
        </p>
      </div>

      {/* Pricing display */}
      <div className="flex items-baseline gap-1 mb-8 pt-4 border-t border-slate-100">
        <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
          {price}
        </span>
        <span className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide">
          {billingText}
        </span>
      </div>

      {/* Action Button */}
      <div className="mb-8">
        <Button
          to="/contact"
          variant={tier.popular ? 'primary' : 'outline'}
          className="w-full font-bold shadow-sm"
          size="md"
        >
          {tier.ctaText}
        </Button>
      </div>

      {/* Features Checklist */}
      <div className="flex-1 mt-2">
        <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
          What's Included:
        </h4>
        <ul className="space-y-3" aria-label={`Features included in the ${tier.name} plan`}>
          {tier.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-slate-600">
              <div className="w-5 h-5 bg-blue-50 text-brand-primary rounded-full flex items-center justify-center shrink-0 mt-0.5 border border-blue-100">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span className="leading-tight font-medium">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
