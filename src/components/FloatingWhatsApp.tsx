import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/weldingData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    const text = encodeURIComponent(
      'Hello Kashif Ali Welding Works, I would like to inquire about welding services in Lahore.'
    );
    window.open(`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {showTooltip && (
        <div className="bg-[#15151a] border border-orange-500/40 rounded-xl px-3.5 py-2 text-xs text-white shadow-2xl flex items-center gap-2 max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span>Need quick quote? Chat with Kashif Ali on WhatsApp!</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-neutral-400 hover:text-white p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <button
        id="floating-whatsapp-btn"
        onClick={handleClick}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white flex items-center justify-center shadow-2xl shadow-green-950/60 border-2 border-white/20 transition-all transform hover:scale-110 cursor-pointer group"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-white text-[#25D366] group-hover:animate-bounce" />
      </button>
    </div>
  );
};
