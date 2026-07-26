import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import Button from '../common/Button';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 10;

  const navLinks = [
    { name: 'Product', path: '/product' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-white border-b border-transparent'
      }`}
    >
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between" aria-label="Main navigation">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg group"
        >
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform duration-200">
            <Activity className="w-5.5 h-5.5 stroke-[2.5]" />
          </div>
          <span className="text-xl font-black font-heading tracking-tight text-slate-900">
            FlowPilot<span className="text-brand-primary">.ai</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-2 py-1 ${
                  isActive
                    ? 'text-brand-primary font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-2 py-1"
          >
            Log In
          </Link>
          <Button to="/contact" size="sm">
            Book Demo
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1.5"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay / Dropdown */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200/90 shadow-lg transition-all duration-300 ease-in-out origin-top ${
          isMobileMenuOpen
            ? 'opacity-100 scale-y-100 visible'
            : 'opacity-0 scale-y-95 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-6 bg-white">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `text-base font-semibold py-2 transition-colors border-b border-slate-50 ${
                  isActive ? 'text-brand-primary' : 'text-slate-600'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="flex flex-col gap-3 pt-4 mt-2">
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-center font-semibold py-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
            >
              Log In
            </Link>
            <Button to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
              Book Demo
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
