import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  return (
    <a
      href="#home"
      id="brand-logo-link"
      className={`inline-flex items-center gap-2.5 group cursor-pointer select-none transition-transform hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading tracking-wider uppercase font-extrabold text-white group-hover:text-amber-400 transition-colors ${
            isLarge ? 'text-2xl sm:text-3xl' : isSmall ? 'text-lg' : 'text-xl sm:text-2xl'
          }`}
        >
          Kashif Ali
        </span>
        <div className="flex items-center gap-1.5 -mt-0.5">
          <span
            className={`font-display tracking-widest uppercase font-bold text-neutral-100 ${
              isLarge ? 'text-xl sm:text-2xl' : isSmall ? 'text-base' : 'text-lg sm:text-xl'
            }`}
          >
            Welding
          </span>
          {/* Stylized Welding Torch Graphic with Sparks */}
          <div className="relative inline-flex items-center text-amber-500 animate-pulse">
            <svg
              className={isLarge ? 'w-6 h-6' : isSmall ? 'w-4 h-4' : 'w-5 h-5'}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Torch Handle and Nozzle */}
              <path d="M14 6l3-3 4 4-3 3" />
              <path d="M12 8L4 16l4 4 8-8" fill="rgba(249, 115, 22, 0.2)" />
              <line x1="2" y1="22" x2="6" y2="18" />
              {/* Arc Spark Embers */}
              <path d="M19 11l2 1" className="text-orange-400 stroke-orange-400" />
              <path d="M17 14l3 3" className="text-yellow-400 stroke-yellow-400" />
              <circle cx="21" cy="7" r="1.5" className="fill-amber-400 stroke-none" />
              <circle cx="18" cy="3" r="1" className="fill-orange-400 stroke-none" />
            </svg>
          </div>
        </div>
      </div>
    </a>
  );
};
