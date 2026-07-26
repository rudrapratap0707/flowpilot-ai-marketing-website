import React from 'react';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import DashboardPreview from './DashboardPreview';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 bg-white" aria-labelledby="hero-heading">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-100 shadow-sm mb-6 select-none animate-pulse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>FlowPilot Engine v2.4 Live</span>
        </div>

        {/* Headline */}
        <h1
          id="hero-heading"
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto font-heading"
        >
          Stop Managing Work. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-brand-primary via-blue-500 to-blue-600 bg-clip-text text-transparent">
            Start Automating It.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
          One platform to manage projects, trigger intelligent workflows, and connect your entire stack in real time. Eliminate manual tasks with simple prompts.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/contact" size="lg" className="w-full sm:w-auto font-bold shadow-md">
            Get Started Free
            <ArrowRight className="w-4.5 h-4.5 ml-1.5" />
          </Button>
          <Button to="/contact" variant="outline" size="lg" className="w-full sm:w-auto font-semibold">
            <Play className="w-4.5 h-4.5 mr-1.5 fill-current text-slate-550" />
            Book Live Demo
          </Button>
        </div>

        <p className="mt-4 text-xs text-slate-450 font-medium">
          Free 14-day trial &bull; No credit card required &bull; SOC2 Certified
        </p>

        {/* Live Interactive Dashboard Preview Component */}
        <div className="mt-16 md:mt-20">
          <DashboardPreview />
        </div>

      </div>
    </section>
  );
}
