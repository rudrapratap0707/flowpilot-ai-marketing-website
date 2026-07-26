import React from 'react';
import { MessageSquare, Video, CheckSquare, Sparkles, Database, Layers, Code, Palette, Mail, ShoppingBag, Terminal, Calendar, Globe, Play, ShieldAlert, GitBranch, Cloud, FileText, Send, HelpCircle } from 'lucide-react';

const INTEGRATIONS = [
  { name: 'Slack', icon: MessageSquare, color: 'text-[#4A154B] bg-[#4A154B]/5 border-[#4A154B]/10 hover:border-[#4A154B]/30' },
  { name: 'Zoom', icon: Video, color: 'text-[#2D8CFF] bg-[#2D8CFF]/5 border-[#2D8CFF]/10 hover:border-[#2D8CFF]/30' },
  { name: 'Jira', icon: CheckSquare, color: 'text-[#0052CC] bg-[#0052CC]/5 border-[#0052CC]/10 hover:border-[#0052CC]/30' },
  { name: 'HubSpot', icon: Sparkles, color: 'text-[#FF7A59] bg-[#FF7A59]/5 border-[#FF7A59]/10 hover:border-[#FF7A59]/30' },
  { name: 'Salesforce', icon: Cloud, color: 'text-[#00A1E0] bg-[#00A1E0]/5 border-[#00A1E0]/10 hover:border-[#00A1E0]/30' },
  
  { name: 'Notion', icon: Database, color: 'text-[#000000] bg-[#000000]/5 border-[#000000]/10 hover:border-[#000000]/30' },
  { name: 'Gmail', icon: Mail, color: 'text-[#EA4335] bg-[#EA4335]/5 border-[#EA4335]/10 hover:border-[#EA4335]/30' },
  { name: 'GitHub', icon: Code, color: 'text-[#24292E] bg-[#24292E]/5 border-[#24292E]/10 hover:border-[#24292E]/30' },
  { name: 'Zapier', icon: Layers, color: 'text-[#FF4A00] bg-[#FF4A00]/5 border-[#FF4A00]/10 hover:border-[#FF4A00]/30' },
  { name: 'Figma', icon: Palette, color: 'text-[#F24E1E] bg-[#F24E1E]/5 border-[#F24E1E]/10 hover:border-[#F24E1E]/30' },

  { name: 'Stripe', icon: Terminal, color: 'text-[#635BFF] bg-[#635BFF]/5 border-[#635BFF]/10 hover:border-[#635BFF]/30' },
  { name: 'Shopify', icon: ShoppingBag, color: 'text-[#96BF48] bg-[#96BF48]/5 border-[#96BF48]/10 hover:border-[#96BF48]/30' },
  { name: 'Asana', icon: Calendar, color: 'text-[#F06A6A] bg-[#F06A6A]/5 border-[#F06A6A]/10 hover:border-[#F06A6A]/30' },
  { name: 'Discord', icon: Send, color: 'text-[#5865F2] bg-[#5865F2]/5 border-[#5865F2]/10 hover:border-[#5865F2]/30' },
  { name: 'Chrome', icon: Globe, color: 'text-[#4285F4] bg-[#4285F4]/5 border-[#4285F4]/10 hover:border-[#4285F4]/30' },

  { name: 'Monday.com', icon: Play, color: 'text-[#00C875] bg-[#00C875]/5 border-[#00C875]/10 hover:border-[#00C875]/30' },
  { name: 'Google Drive', icon: FileText, color: 'text-[#34A853] bg-[#34A853]/5 border-[#34A853]/10 hover:border-[#34A853]/30' },
  { name: 'GitLab', icon: GitBranch, color: 'text-[#FC6D26] bg-[#FC6D26]/5 border-[#FC6D26]/10 hover:border-[#FC6D26]/30' },
  { name: 'Mailchimp', icon: ShieldAlert, color: 'text-[#FFE01B] bg-[#FFE01B]/5 border-[#FFE01B]/10 hover:border-[#FFE01B]/30' },
  { name: 'Webhooks API', icon: HelpCircle, color: 'text-slate-650 bg-slate-100 border-slate-200 hover:border-slate-400' }
];

export default function IntegrationGrid() {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
      <div className="max-w-2xl mb-8">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
          Connect Your Entire Modern Stack
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          FlowPilot AI offers native secure connections for databases, chat platforms, webhooks, development repositories, and CRMs. Sync in real-time with single-click OAuth integrations.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
        {INTEGRATIONS.map((app, index) => {
          const IconComponent = app.icon;
          return (
            <div
              key={index}
              className={`flex items-center gap-3 p-4 rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:shadow hover:-translate-y-0.5 cursor-pointer ${app.color}`}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-slate-100/50 bg-white">
                <IconComponent className="w-5.5 h-5.5 stroke-[2]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
                {app.name}
              </span>
            </div>
          );
        })}
      </div>
      
      <p className="text-center text-xs text-slate-450 mt-8 font-medium">
        Looking for a custom tool? Connect using our <a href="/product" className="text-brand-primary font-semibold hover:underline">Custom Webhook Builder</a>.
      </p>
    </div>
  );
}
