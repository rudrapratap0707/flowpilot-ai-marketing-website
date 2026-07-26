import React from 'react';
import SEO from '../components/common/SEO';
import SectionHeading from '../components/common/SectionHeading';
import ContactForm from '../components/contact/ContactForm';
import LocationCards from '../components/contact/LocationCards';

export default function Contact() {
  return (
    <main id="main-content">
      {/* SEO Injection */}
      <SEO
        title="Contact Our Solutions Team — FlowPilot AI"
        description="Get in touch with FlowPilot AI. Submit a request to evaluate custom enterprise pipelines or contact regional offices."
      />

      {/* Hero Header Section */}
      <section className="py-16 md:py-24 bg-white" aria-labelledby="contact-hero-heading">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-blue-50 text-brand-primary border border-blue-100 uppercase mb-4 animate-pulse">
            GET IN TOUCH
          </span>
          <h1
            id="contact-hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto font-heading mb-6"
          >
            Connect with Our <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-primary to-blue-600 bg-clip-text text-transparent">
              Automation Experts
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-650 max-w-2xl mx-auto leading-relaxed font-normal">
            Whether you want a custom SLA contract, support connecting legacy systems, or need help scaling your pipelines—we are here to help.
          </p>
        </div>
      </section>

      {/* Form Submission Section */}
      <section className="pb-20 md:pb-28 bg-white" aria-label="Lead generation request form">
        <div className="max-w-7xl mx-auto px-6">
          <ContactForm />
        </div>
      </section>

      {/* Office locations maps */}
      <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200/50" aria-label="Regional global offices">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Global Presence"
            title="Our Regional Offices"
            subtitle="Stop by or contact our regional representatives directly for custom deployment guidance."
          />
          <LocationCards />
        </div>
      </section>
    </main>
  );
}
