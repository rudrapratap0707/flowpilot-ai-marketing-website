import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800" aria-label="Global footer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        {/* Column 1: Brand & Contact Info */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-brand-primary rounded-xl flex items-center justify-center text-white">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-lg font-black font-heading text-white tracking-tight">
              FlowPilot<span className="text-brand-primary">.ai</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed font-normal">
            Intelligent workflow generator and cross-app integration platform for modern high-output operational teams.
          </p>
          <div className="space-y-2 pt-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-primary" />
              <span>support@flowpilot.ai</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-primary" />
              <span>+1 (800) 555-FLOW</span>
            </div>
          </div>
        </div>

        {/* Column 2: Product */}
        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase mb-4 font-heading">Product</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/product" className="hover:text-white transition-colors">Workflow Builder</Link>
            </li>
            <li>
              <Link to="/product" className="hover:text-white transition-colors">Integrations</Link>
            </li>
            <li>
              <Link to="/product" className="hover:text-white transition-colors">Enterprise Security</Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-white transition-colors">Plans & Pricing</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Company */}
        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase mb-4 font-heading">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Careers</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Office Locations</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Contact Sales</Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Compliance */}
        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase mb-4 font-heading">Legal</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">GDPR & Compliance</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Security Overview</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Attribution Compliance Row */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} FlowPilot AI Inc. All rights reserved.</p>
        <p className="bg-slate-800 px-4 py-2 rounded-full border border-slate-700/60 text-slate-300">
          Built for Digital Heroes Training Task |{' '}
          <a 
            href="https://digitalheroesco.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[#2563EB] hover:underline font-semibold"
          >
            digitalheroesco.com
          </a>
        </p>
      </div>
    </footer>
  );
}
