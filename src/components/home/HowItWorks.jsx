import React from 'react';
import { PlusCircle, UserPlus, Zap, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const STEPS = [
  {
    step: '01',
    icon: PlusCircle,
    title: 'Create Workspace',
    desc: 'Register your organization, connect your core developer or business platforms, and specify your security boundaries in under 3 minutes.'
  },
  {
    step: '02',
    icon: UserPlus,
    title: 'Invite Team Members',
    desc: 'Delegate admin controls, define custom operational scopes, and authorize SSO permissions for regional and functional rep cohorts.'
  },
  {
    step: '03',
    icon: Zap,
    title: 'Automate Workflows',
    desc: 'Author triggers, configure payloads, map bidirectional updates, and watch our failover engine resolve tasks automatically.'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-200/50" aria-labelledby="how-it-works-heading">
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="Simple Operational Pipeline"
          title="How FlowPilot AI Works"
          subtitle="Get your entire company connected and automating tasks in three simple phases."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mt-12">
          {/* Connecting line for desktop viewports */}
          <div className="hidden md:block absolute top-1/3 left-[15%] right-[15%] h-0.5 border-t border-dashed border-slate-300 -z-10" />

          {STEPS.map((s, index) => {
            const IconComponent = s.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow hover:border-slate-300 transition-all duration-300 relative flex flex-col items-center text-center group"
              >
                {/* Step badge */}
                <span className="absolute -top-4 bg-slate-900 border border-slate-800 text-white text-xs font-bold font-mono px-3.5 py-1 rounded-full shadow">
                  STEP {s.step}
                </span>

                {/* Circle Icon Container */}
                <div className="w-16 h-16 bg-blue-50/80 border border-blue-100 text-brand-primary rounded-full flex items-center justify-center mb-6 mt-2 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  <IconComponent className="w-7 h-7 stroke-[2]" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                
                <p className="text-slate-650 text-sm sm:text-base leading-relaxed font-normal">
                  {s.desc}
                </p>
                
                {/* Arrow visual for mobile viewports */}
                {index < 2 && (
                  <div className="md:hidden mt-6 text-slate-300 flex justify-center">
                    <ArrowRight className="w-6 h-6 rotate-90" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
