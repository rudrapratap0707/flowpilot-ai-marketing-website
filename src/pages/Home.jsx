import React from 'react';
import SEO from '../components/common/SEO';
import Hero from '../components/home/Hero';
import TrustedBy from '../components/home/TrustedBy';
import HowItWorks from '../components/home/HowItWorks';
import FeatureCard from '../components/common/FeatureCard';
import TestimonialCard from '../components/common/TestimonialCard';
import FAQAccordion from '../components/common/FAQAccordion';
import CTASection from '../components/common/CTASection';
import SectionHeading from '../components/common/SectionHeading';
import { featuresData } from '../data/featuresData';
import { faqData } from '../data/faqData';
import { testimonialsData } from '../data/testimonialsData';

export default function Home() {
  return (
    <main id="main-content">
      {/* SEO Injection */}
      <SEO
        title="FlowPilot AI — B2B SaaS Workflow Automation Platform"
        description="Stop managing work. Start automating it. FlowPilot AI connects Slack, HubSpot, Jira, Notion, and Stripe to trigger intelligent workflows with zero code."
        schemaType="FAQPage"
        schemaData={faqData}
      />

      {/* Hero Section */}
      <Hero />

      {/* Social Proof Strip */}
      <TrustedBy />

      {/* Features Grid Section */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            id="features-heading"
            eyebrow="Powerhouse Automation Features"
            title="Intelligent Features Built for"
            gradientTitle="High-Output Teams"
            subtitle="Sync your databases, assign task statuses, send team updates, and log insights without manual scripting."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
            {featuresData.map((feature, index) => (
              <div key={feature.id}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  shortDesc={feature.shortDesc}
                  fullDesc={feature.fullDesc}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline How It Works */}
      <HowItWorks />

      {/* Customer Testimonials Section */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Proven operational results"
            title="Trusted by Modern Operations Leaders"
            subtitle="Read reviews from startup founders and operations professionals who scaled workflows with FlowPilot AI."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {testimonialsData.map((t) => (
              <div key={t.id}>
                <TestimonialCard
                  quote={t.quote}
                  author={t.author}
                  role={t.role}
                  company={t.company}
                  avatar={t.avatar}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200/50" aria-labelledby="faq-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            id="faq-heading"
            eyebrow="Clearing up doubts"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our trial periods, security compliance, failovers, and webhook connections."
          />

          <div className="mt-12">
            <FAQAccordion items={faqData} />
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <CTASection />
    </main>
  );
}
