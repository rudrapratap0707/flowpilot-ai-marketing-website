import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';

const LOCATIONS = [
  {
    id: 'ny',
    city: 'New York',
    address: '530 Broadway, Soho District, New York, NY 10012',
    email: 'ny@flowpilot.ai',
    phone: '+1 (212) 555-0199',
    hours: '9:00 AM - 6:00 PM EST',
    lat: '40.7223',
    lng: '-73.9987',
    mapSvg: (
      <svg className="w-full h-full text-blue-500 bg-slate-900" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" fill="#0B132B" />
        <path d="M0 50h400M0 120h400M0 180h400M100 0v250M200 0v250M320 0v250" stroke="#1C2541" strokeWidth="2" />
        <path d="M0 80l400 80M0 220l400-60" stroke="#3A506B" strokeWidth="1" strokeDasharray="4 4" />
        {/* Office Marker */}
        <circle cx="200" cy="120" r="16" fill="#2563EB" fillOpacity="0.2" />
        <circle cx="200" cy="120" r="8" fill="#2563EB" fillOpacity="0.5" />
        <circle cx="200" cy="120" r="3" fill="#2563EB" />
        <text x="210" y="115" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Soho Office</text>
        <text x="210" y="128" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">40.7223° N, 73.9987° W</text>
      </svg>
    )
  },
  {
    id: 'lon',
    city: 'London',
    address: '30 St Mary Axe (The Gherkin), London EC3A 8BF, UK',
    email: 'lon@flowpilot.ai',
    phone: '+44 20 7555 0143',
    hours: '9:00 AM - 5:30 PM GMT',
    lat: '51.5144',
    lng: '-0.0803',
    mapSvg: (
      <svg className="w-full h-full text-blue-500 bg-slate-900" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" fill="#0B132B" />
        <path d="M0 70h400M0 160h400M150 0v250M270 0v250" stroke="#1C2541" strokeWidth="2" />
        {/* Thames River Path */}
        <path d="M0 200c80-10 160-50 200-20s80 60 200 40" stroke="#1E293B" strokeWidth="30" strokeLinecap="round" />
        {/* Office Marker */}
        <circle cx="270" cy="70" r="16" fill="#2563EB" fillOpacity="0.2" />
        <circle cx="270" cy="70" r="8" fill="#2563EB" fillOpacity="0.5" />
        <circle cx="270" cy="70" r="3" fill="#2563EB" />
        <text x="280" y="65" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif">City of London</text>
        <text x="280" y="78" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">51.5144° N, 0.0803° W</text>
      </svg>
    )
  },
  {
    id: 'sg',
    city: 'Singapore',
    address: '8 Marina View, Asia Square Tower 1, Singapore 018960',
    email: 'sg@flowpilot.ai',
    phone: '+65 6755 0111',
    hours: '9:00 AM - 6:00 PM SGT',
    lat: '1.2778',
    lng: '103.8525',
    mapSvg: (
      <svg className="w-full h-full text-blue-500 bg-slate-900" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" fill="#0B132B" />
        {/* Grid lines */}
        <path d="M0 100h400M0 150h400M0 200h400M120 0v250M240 0v250" stroke="#1C2541" strokeWidth="1.5" />
        {/* Marina bay curve */}
        <path d="M50 250c60-80 120-10 180-80s100-90 170-90" stroke="#0F172A" strokeWidth="40" strokeLinecap="round" />
        {/* Office Marker */}
        <circle cx="240" cy="150" r="16" fill="#2563EB" fillOpacity="0.2" />
        <circle cx="240" cy="150" r="8" fill="#2563EB" fillOpacity="0.5" />
        <circle cx="240" cy="150" r="3" fill="#2563EB" />
        <text x="250" y="145" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Marina Bay Office</text>
        <text x="250" y="158" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">1.2778° N, 103.8525° E</text>
      </svg>
    )
  }
];

export default function LocationCards() {
  const [activeTab, setActiveTab] = useState('ny');
  const activeLocation = LOCATIONS.find(loc => loc.id === activeTab);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Tabs / Addresses: 5 columns */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/50">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-heading">Global Headquarters</h3>
              <p className="text-xs text-slate-550 mt-1">Select an office location below to view details and coordinate grids.</p>
            </div>
            
            <div className="flex flex-col gap-3.5" role="tablist" aria-label="Office locations">
              {LOCATIONS.map((loc) => {
                const isActive = activeTab === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${loc.id}`}
                    id={`tab-${loc.id}`}
                    onClick={() => setActiveTab(loc.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      isActive
                        ? 'border-brand-primary bg-white text-slate-900 shadow-sm ring-1 ring-blue-500/5'
                        : 'border-slate-200 hover:border-slate-300 text-slate-550 hover:bg-slate-100/30'
                    }`}
                  >
                    <span className="text-sm font-bold block mb-1.5">{loc.city} Office</span>
                    <span className="text-xs font-medium text-slate-500 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Details & Interactive Map: 7 columns */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full bg-slate-950">
          {/* Active coordinates info panel */}
          <div
            id={`panel-${activeLocation.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeLocation.id}`}
            className="p-6 sm:p-8 text-left space-y-4"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h4 className="text-lg font-bold text-white tracking-tight font-heading">
                FlowPilot {activeLocation.city}
              </h4>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-mono">
                {activeLocation.lat}, {activeLocation.lng}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-brand-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Email</span>
                  <a href={`mailto:${activeLocation.email}`} className="text-slate-200 hover:underline">
                    {activeLocation.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-brand-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Call Support</span>
                  <a href={`tel:${activeLocation.phone}`} className="text-slate-200 hover:underline">
                    {activeLocation.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:col-span-2">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-brand-primary">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Business Hours</span>
                  <span className="text-slate-200 font-medium">{activeLocation.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Render Active SVG-based coordinate Map */}
          <div className="relative border-t border-slate-800 h-64 overflow-hidden flex items-center justify-center">
            {activeLocation.mapSvg}
            {/* HUD Overlay graphic */}
            <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800 px-2 py-1 rounded text-[10px] text-green-400 font-mono flex items-center gap-1 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              HUD STATUS: ACTIVE SENSOR
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
