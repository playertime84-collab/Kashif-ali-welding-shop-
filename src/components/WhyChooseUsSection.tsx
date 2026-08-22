import React from 'react';
import { Wrench, ShieldCheck, BadgePercent, Clock, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/weldingData';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return (
          <div className="relative">
            <Wrench className="w-8 h-8 text-orange-500 transform -rotate-45" />
            <Sparkles className="w-3.5 h-3.5 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
        );
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-orange-500" />;
      case 'BadgePercent':
        return <BadgePercent className="w-8 h-8 text-orange-500" />;
      case 'Clock':
        return <Clock className="w-8 h-8 text-orange-500" />;
      default:
        return <Wrench className="w-8 h-8 text-orange-500" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-[#0e0e11] border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            id="why-choose-us-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight"
          >
            Why Choose Us
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 font-body">
            Built on integrity, heavy-gauge steel, and 20+ years of welding excellence in Lahore.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              id={`why-us-card-${index + 1}`}
              className="group text-center flex flex-col items-center p-6 bg-[#131317]/60 hover:bg-[#18181f] border border-neutral-800/80 hover:border-orange-500/40 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-orange-950/20"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-5 group-hover:border-orange-500/40 group-hover:bg-orange-950/20 transition-all duration-300">
                {getIcon(item.iconName)}
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-white text-lg sm:text-xl group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-400 mt-2.5 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
