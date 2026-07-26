import React from 'react';
import SEO from '../components/common/SEO';
import SectionHeading from '../components/common/SectionHeading';
import WorkflowBuilderDemo from '../components/product/WorkflowBuilderDemo';
import IntegrationGrid from '../components/product/IntegrationGrid';
import SecurityOverview from '../components/product/SecurityOverview';
import CTASection from '../components/common/CTASection';
import { BarChart3, Settings, Shield } from 'lucide-react';

const DEEP_DIVE_FEATURES = [
  {
    icon: BarChart3,
    title: 'Real-Time Telemetry & Reports',
    desc: 'Audit execution speeds, monitor error rate percentages, and calculate corporate hours saved per team with executive dashboards and auto-generated weekly spreadsheet exports.'
  },
  {
    icon: Settings,
    title: 'Automated Retry & Failover Core',
    desc: 'If a downstream third-party API returns a temporary 503 or limit error, FlowPilot caches the payload, retries with exponential backoffs, and notifies Slack if manual correction is needed.'
  },
  {
    icon: Shield,
    title: 'Multi-Branch Conditional Flow',
    desc: 'Support intricate routing criteria. Send notifications to slack if deals are over $50k, log billing data in Stripe if customer resides in EU, and assign custom priorities automatically.'
  }
];

export default function Product() {
  return (
    <main id="main-content">
      {/* SEO Injection */}
      <SEO
        title="Product Features & Capabilities — FlowPilot AI"
        description="Learn about FlowPilot AI's natural language workflows, deep integrations, database sync frequencies, and enterprise security."
      />

      {/* Product Hero */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="product-hero-heading">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-blue-50 text-brand-primary border border-blue-100 uppercase mb-4">
            FLOWPILOT SUITE
          </span>
          <h1
            id="product-hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto font-heading mb-6"
          >
            What is <span className="bg-gradient-to-r from-brand-primary to-blue-600 bg-clip-text text-transparent">FlowPilot AI</span>?
          </h1>
          <p className="text-lg sm:text-xl text-slate-605 max-w-2xl mx-auto leading-relaxed font-normal">
            FlowPilot AI is a cognitive workflow orchestration platform that helps scaling operations teams build, secure, and monitor cross-app automated triggers in minutes.
          </p>
        </div>
      </section>

      {/* Interactive Workflow Builder Demo */}
      <section className="pb-20 md:pb-28 bg-white" aria-label="Interactive workflow builder demonstration">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Interactive Editor Demo"
            title="Design robust triggers with"
            gradientTitle="No Code Needed"
            subtitle="Configure a deal or issue trigger, append action payloads, and click run to preview flow analytics."
          />
          <WorkflowBuilderDemo />
        </div>
      </section>

      {/* Deep-dive Feature Grid */}
      <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-200/65" aria-labelledby="deep-dive-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            id="deep-dive-heading"
            eyebrow="Architected for reliability"
            title="Under the Hood of FlowPilot Core"
            subtitle="Engineered to satisfy demanding security rules, eliminate rate-limit errors, and process high transaction volumes."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {DEEP_DIVE_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm text-left hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 bg-blue-50 text-brand-primary rounded-xl flex items-center justify-center mb-6 border border-blue-100 shadow-sm">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration Showcase Grid */}
      <section className="py-20 md:py-28 bg-white" aria-label="Supported SaaS connections">
        <div className="max-w-7xl mx-auto px-6">
          <IntegrationGrid />
        </div>
      </section>

      {/* Security Compliance Section */}
      <section className="pb-20 md:pb-28 bg-white" aria-label="Security and credentials compliance">
        <div className="max-w-7xl mx-auto px-6">
          <SecurityOverview />
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <CTASection />
    </main>
  );
}
