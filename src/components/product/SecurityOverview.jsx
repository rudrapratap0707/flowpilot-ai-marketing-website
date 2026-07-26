import React from 'react';
import { ShieldCheck, Lock, Key, EyeOff } from 'lucide-react';

const SECURITY_CARDS = [
  {
    icon: Lock,
    title: 'AES-256 Data Encryption',
    desc: 'All communications are secured via TLS 1.3 in transit and stored at rest using military-grade AES-256 cryptographic standards with automated key rotation.'
  },
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II Certified',
    desc: 'Our operational frameworks, infrastructure deployments, and code pipeline processes undergo rigorous independent auditing to ensure continuous policy compliance.'
  },
  {
    icon: Key,
    title: 'SAML / SSO Authenticated',
    desc: 'Integrate your existing directories (Okta, Azure Active Directory, Google Workspace) to enforce strict access rules, multi-factor logins, and session timeouts.'
  },
  {
    icon: EyeOff,
    title: 'GDPR & HIPAA Compliant',
    desc: 'Complete control over payload storage locations with physical tenant database isolation, data-deletion compliance policies, and signed BAAs.'
  }
];

export default function SecurityOverview() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 text-left relative overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 rounded-full mb-3 border border-blue-500/20">
            Enterprise Grade Security
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Designed for compliance. Built for trust.
          </h3>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            We understand that operations manage your business-critical records. FlowPilot AI secures data at every step with granular logs, isolated networks, and automatic error handling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECURITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950/50 border border-slate-800/80 p-6 rounded-2xl flex gap-4 transition-colors hover:border-slate-700/60"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-2">{card.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
