import React from 'react';
import { Phone, MapPin, Mail, ArrowUp } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO } from '../data/weldingData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08080a] border-t border-neutral-900 text-neutral-400 text-xs sm:text-sm font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <Logo size="md" />
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Family-owned welding and metal fabrication workshop located in Bhangali, Lahore.
              Delivering high-tensile structural integrity, custom gates, staircases, and vehicle repairs since 2005.
            </p>
            <div className="flex items-center gap-4 text-xs text-neutral-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Workshop Open Mon - Sat
              </span>
              <span>•</span>
              <span className="font-mono text-orange-400">{BUSINESS_INFO.phone}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase text-xs tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" className="hover:text-orange-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">
                  Services &amp; Capabilities
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-400 transition-colors">
                  About Workshop
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-orange-400 transition-colors">
                  Recent Work &amp; Portfolio
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-orange-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-400 transition-colors">
                  Contact &amp; Free Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase text-xs tracking-wider mb-3">
              Services in Lahore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>Gate &amp; Grill Fabrication</li>
              <li>Structural &amp; Staircase Welding</li>
              <li>Vehicle Body &amp; Chassis Repair</li>
              <li>Laser Cut Metal Screens</li>
              <li>Industrial Roof Trusses &amp; Sheds</li>
              <li>On-Site Emergency Welding</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar matching screenshot footer */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs text-neutral-500">
            Copyright © 2026 - Kashif Ali Welding - All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-[11px] text-neutral-400 hover:text-orange-400 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
