import React, { useState, useEffect } from 'react';
import { Activity, Terminal, Shield, RefreshCw, BarChart2, Radio, CheckCircle, Zap } from 'lucide-react';

const LOG_TEMPLATES = [
  "Webhook received from Stripe (event: invoice.paid)",
  "Triggering action: Create Slack channel #customer-billing-alert",
  "Resolving mapping template for Notion integrations...",
  "Syncing Monday.com item status: 'Completed'",
  "Dispatching operational logs to Amazon S3 bucket",
  "Jira issue ticket JIR-204 created and assigned",
  "HubSpot lead updated: Score incremented by 15",
  "Cleared memory caches for workflow executor core"
];

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('runs');
  const [liveLogs, setLiveLogs] = useState([
    "FlowPilot Engine v2.4 initialized.",
    "Database connection status: SECURE.",
    "Ready to execute workflow streams."
  ]);
  const [metricRuns, setMetricRuns] = useState(12805);

  // Background activity logs emulator
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLog = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      setLiveLogs(prev => {
        const copy = [...prev, `[${new Date().toLocaleTimeString()}] ${randomLog}`];
        if (copy.length > 5) copy.shift();
        return copy;
      });
      setMetricRuns(prev => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-left font-sans select-none relative group">
      
      {/* HUD Header */}
      <div className="bg-slate-950 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-slate-400 font-mono text-xs font-semibold tracking-wider border-l border-slate-800 pl-3">
            FLOWPILOT COMMAND CENTER
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-mono font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
            SYSTEMS NOMINAL
          </div>
        </div>
      </div>

      {/* Grid workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        
        {/* Left Side: Performance Metrics & Controls (8 columns) */}
        <div className="lg:col-span-8 p-6 space-y-6 bg-slate-900/40">
          {/* Key Analytics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950/40 border border-slate-850 p-4.5 rounded-2xl">
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Total Executions</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-extrabold text-white tracking-tight font-heading">
                  {metricRuns.toLocaleString()}
                </span>
                <Zap className="w-4 h-4 text-amber-400 fill-amber-400/20" />
              </div>
            </div>
            <div className="bg-slate-950/40 border border-slate-850 p-4.5 rounded-2xl">
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Total Time Saved</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-extrabold text-white tracking-tight font-heading">384.5 hrs</span>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
            <div className="bg-slate-950/40 border border-slate-850 p-4.5 rounded-2xl">
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Success Ratio</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-extrabold text-white tracking-tight font-heading">99.98%</span>
                <Shield className="w-4 h-4 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Metric View Tabs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">Real-Time Telemetry</h4>
              <div className="flex items-center bg-slate-950/60 p-1 border border-slate-850 rounded-xl gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('runs')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'runs' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Weekly Runs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('load')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'load' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  System Load
                </button>
              </div>
            </div>

            {/* Render Custom Dynamic Chart based on selected tab */}
            <div className="bg-slate-950/65 rounded-2xl border border-slate-850 p-6 h-56 flex items-end justify-between relative overflow-hidden">
              <div className="absolute top-3 left-4 bg-slate-900/60 border border-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono flex items-center gap-1 select-none">
                <BarChart2 className="w-3.5 h-3.5" />
                {activeTab === 'runs' ? 'RUNS FREQUENCY: 1HR STEPS' : 'CORE EXECUTOR HEAP LOAD'}
              </div>

              {activeTab === 'runs' ? (
                /* Interactive Bar Chart for Runs */
                <div className="w-full flex items-end justify-between h-40 pt-6">
                  {[45, 62, 55, 78, 90, 85, 95, 110, 105, 120, 135, 148].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 group/bar w-6 sm:w-8">
                      <div
                        style={{ height: `${h}%` }}
                        className="bg-brand-primary/80 group-hover/bar:bg-brand-primary w-full rounded-t-md transition-all duration-300 relative"
                      >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-850 text-[9px] text-white px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none">
                          {h * 2}
                        </span>
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono">{i + 1}h</span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Dynamic Wave Curve for system CPU load */
                <svg className="w-full h-36 pt-6" viewBox="0 0 500 120" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="500" y2="30" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="90" x2="500" y2="90" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
                  
                  {/* Wave Area */}
                  <path
                    d="M0,80 Q50,20 100,70 T200,90 T300,50 T400,30 T500,60 L500,120 L0,120 Z"
                    fill="url(#wave-gradient)"
                    opacity="0.15"
                  />
                  {/* Wave Stroke */}
                  <path
                    d="M0,80 Q50,20 100,70 T200,90 T300,50 T400,30 T500,60"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  
                  {/* Gradient definitions */}
                  <defs>
                    <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#22C55E" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Hotspot indicator */}
                  <circle cx="400" cy="30" r="6" fill="#22C55E" fillOpacity="0.3" />
                  <circle cx="400" cy="30" r="3" fill="#22C55E" />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Live Logs Terminal Console (4 columns) */}
        <div className="lg:col-span-4 p-6 flex flex-col h-full bg-slate-950/20 font-mono text-[11px]">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4 shrink-0">
            <Terminal className="w-4 h-4 text-brand-primary" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Telemetry Stream
            </h4>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto max-h-[300px] lg:max-h-[340px] text-left text-slate-400">
            {liveLogs.map((log, index) => (
              <div key={index} className="leading-relaxed transition-all duration-300 break-words">
                <span className="text-slate-600">&gt; </span>
                {log}
              </div>
            ))}
          </div>
          
          <div className="border-t border-slate-850 pt-3 mt-4 text-[10px] text-slate-500 flex justify-between shrink-0">
            <span>Buffer: 5 Streams</span>
            <span>Freq: 3000ms</span>
          </div>
        </div>

      </div>

    </div>
  );
}
