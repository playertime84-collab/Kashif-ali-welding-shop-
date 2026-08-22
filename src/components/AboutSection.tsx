import React from 'react';
import { Award, ShieldCheck, Hammer, Sparkles, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/weldingData';

export const AboutSection: React.FC = () => {
  const highlights = [
    '20+ Years in Custom Metal Fabrication',
    'Certified ARC, MIG & TIG Welder Technicians',
    'Heavy-Duty Rust-Proof Coating & Priming',
    'Custom On-Site Measurement & Installation in Lahore',
  ];

  return (
    <section id="about" className="py-20 bg-[#0e0e11] relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-orange-500 text-xs sm:text-sm font-semibold tracking-wider uppercase font-heading">
                Craftsmanship &amp; Reliability
              </span>
              <h2
                id="about-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight mt-1"
              >
                About Us
              </h2>
            </div>

            <p
              id="about-description"
              className="text-neutral-300 text-base sm:text-lg font-body leading-relaxed"
            >
              {BUSINESS_INFO.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-neutral-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Stat Counter Cards */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neutral-800/80">
              <div className="p-3 bg-[#15151a] border border-neutral-800 rounded-lg text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-orange-500 font-display">2005</div>
                <div className="text-[11px] sm:text-xs text-neutral-400 font-medium">Established</div>
              </div>
              <div className="p-3 bg-[#15151a] border border-neutral-800 rounded-lg text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-orange-500 font-display">1500+</div>
                <div className="text-[11px] sm:text-xs text-neutral-400 font-medium">Projects Built</div>
              </div>
              <div className="p-3 bg-[#15151a] border border-neutral-800 rounded-lg text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-orange-500 font-display">100%</div>
                <div className="text-[11px] sm:text-xs text-neutral-400 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Column: Workshop Image with tool wall */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 group">
              <img
                id="about-workshop-image"
                src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80"
                alt="Kashif Ali Welding Workshop in Bhangali Lahore"
                className="w-full h-72 sm:h-96 md:h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 bg-[#121216]/90 backdrop-blur-md p-3.5 rounded-xl border border-neutral-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Bhangali Rd Workshop</h4>
                  <p className="text-xs text-neutral-400">Equipped with heavy industrial shears, benders &amp; welders</p>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold text-orange-400 bg-orange-950/40 border border-orange-800/60 rounded">
                  Lahore, PK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
