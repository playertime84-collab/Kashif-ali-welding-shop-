import React, { useState, useEffect } from 'react';
import { Home, Wrench, Briefcase, Mail, Menu, X, Phone, Calculator } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO } from '../data/weldingData';

interface NavbarProps {
  onOpenQuoteModal: () => void;
  onOpenEstimatorModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal, onOpenEstimatorModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active section detection
      const sections = ['home', 'services', 'about', 'work', 'why-us', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home', icon: Home },
    { name: 'Services', href: '#services', id: 'services', icon: Wrench },
    { name: 'Work', href: '#work', id: 'work', icon: Briefcase },
    { name: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0e0e11]/95 backdrop-blur-md border-b border-neutral-800/80 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`flex flex-col items-center gap-1 text-xs sm:text-sm font-medium transition-colors group ${
                    isActive
                      ? 'text-orange-500'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                      isActive ? 'text-orange-500 stroke-[2.2]' : 'text-neutral-400 group-hover:text-orange-400'
                    }`}
                  />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="calc-nav-btn"
              onClick={onOpenEstimatorModal}
              title="Estimate metalwork cost"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/60 rounded-md transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-orange-400" />
              <span>Cost Calculator</span>
            </button>

            <button
              id="header-get-quote-btn"
              onClick={onOpenQuoteModal}
              className="px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#ea580c] hover:bg-[#f97316] active:bg-[#c2410c] shadow-lg shadow-orange-950/40 rounded-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer font-heading"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-quote-cta"
              onClick={onOpenQuoteModal}
              className="px-3 py-1.5 text-xs font-bold uppercase text-white bg-[#ea580c] rounded-md font-heading"
            >
              Quote
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white bg-neutral-900 border border-neutral-800 rounded-md"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-dropdown-menu"
            className="md:hidden mt-3 pt-3 pb-4 px-2 border-t border-neutral-800 bg-[#121216] rounded-xl shadow-2xl space-y-2 animate-in fade-in slide-in-from-top-3 duration-200"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-200 hover:bg-neutral-800/80 hover:text-orange-400 transition-colors"
                >
                  <Icon className="w-4 h-4 text-orange-500" />
                  <span>{link.name}</span>
                </a>
              );
            })}

            <div className="pt-2 border-t border-neutral-800/60 flex flex-col gap-2">
              <button
                id="mobile-estimator-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimatorModal();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-neutral-200 bg-neutral-800/90 hover:bg-neutral-700 transition-colors"
              >
                <Calculator className="w-4 h-4 text-orange-400" />
                <span>Estimate Project Cost</span>
              </button>

              <a
                id="mobile-call-link"
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-white bg-green-700/90 hover:bg-green-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
