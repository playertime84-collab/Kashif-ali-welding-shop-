import React from 'react';
import { Fence, Building2, Truck, Sparkles, ArrowRight } from 'lucide-react';
import { HERO_SERVICES } from '../data/weldingData';
import { ServiceItem } from '../types';
import heroWelderImg from '../assets/images/welder_testimonial_1787336726712.jpg';

interface HeroSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenQuoteModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectService, onOpenQuoteModal }) => {
  // Mapping icons to service cards
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Fence':
        return <Fence className="w-7 h-7 text-orange-500" />;
      case 'Building2':
        return <Building2 className="w-7 h-7 text-orange-500" />;
      case 'Truck':
        return <Truck className="w-7 h-7 text-orange-500" />;
      default:
        return <Sparkles className="w-7 h-7 text-orange-500" />;
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-radial from-[#18181f] via-[#0f0f13] to-[#0a0a0c]"
    >
      {/* Background Spark Elements & Atmospheric Lighting */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none animate-spark"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Decorative Flying Spark particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-20 right-[25%] w-1.5 h-1.5 bg-amber-400 rounded-full shadow-[0_0_8px_#f59e0b] animate-spark"></div>
        <div className="absolute top-48 right-[15%] w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_#ea580c] animate-pulse"></div>
        <div className="absolute top-80 right-[35%] w-1 h-1 bg-yellow-300 rounded-full shadow-[0_0_6px_#fde047]"></div>
        <div className="absolute bottom-40 left-[10%] w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_8px_#fb923c] animate-spark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headlines and CTA */}
          <div className="lg:col-span-7 space-y-6 pt-4 lg:pt-0">
            <div className="space-y-1">
              <h1
                id="hero-main-title"
                className="font-display tracking-tight text-white uppercase text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[0.95]"
              >
                STRONG WELDS.
                <br />
                <span className="text-white">BUILT TO LAST.</span>
              </h1>
            </div>

            <p
              id="hero-subtitle"
              className="text-neutral-300 text-lg sm:text-xl md:text-2xl font-body max-w-xl font-normal leading-relaxed"
            >
              Custom Fabrication &amp; Welding Services in Lahore
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                id="hero-learn-more-btn"
                href="#about"
                className="px-7 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wider text-white bg-[#ea580c] hover:bg-[#f97316] active:bg-[#c2410c] shadow-lg shadow-orange-950/60 rounded-md transition-all duration-200 transform hover:-translate-y-0.5 inline-flex items-center gap-2 font-heading cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-quote-secondary-btn"
                onClick={onOpenQuoteModal}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/80 rounded-md transition-colors inline-flex items-center gap-2"
              >
                <span>Request Free Quote</span>
              </button>
            </div>
          </div>

          {/* Right Column: Welder Image with dramatic lighting */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-neutral-800/80 group">
              {/* Image Glow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-orange-500/10 pointer-events-none z-10"></div>
              
              <img
                id="hero-welder-image"
                src={heroWelderImg}
                alt="Professional Welder at Work with Sparks in Lahore"
                className="w-full h-80 sm:h-96 md:h-[420px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Live Badge */}
              <div className="absolute bottom-4 left-4 z-20 bg-[#0e0e11]/90 backdrop-blur-md border border-neutral-700/60 rounded-lg px-3 py-2 flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
                </span>
                <span className="text-xs font-medium text-neutral-200">
                  Active Workshop • Lahore Since 2005
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Bottom Service Cards */}
        <div id="services" className="pt-14 sm:pt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {HERO_SERVICES.map((service, index) => (
              <div
                key={service.id}
                id={`hero-service-card-${index + 1}`}
                onClick={() => onSelectService(service)}
                className="group relative bg-[#15151a]/95 hover:bg-[#1b1b22] border border-neutral-800/90 hover:border-orange-500/50 rounded-xl p-5 sm:p-6 transition-all duration-300 shadow-lg shadow-black/40 hover:shadow-orange-950/20 cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-neutral-900/90 border border-neutral-800 rounded-lg group-hover:border-orange-500/40 group-hover:bg-orange-950/20 transition-colors shrink-0">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-white text-base sm:text-lg group-hover:text-orange-400 transition-colors leading-snug">
                      {service.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800/60 flex items-center justify-between text-xs font-semibold text-neutral-400 group-hover:text-orange-400 transition-colors">
                  <span>View Details &amp; Options</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
