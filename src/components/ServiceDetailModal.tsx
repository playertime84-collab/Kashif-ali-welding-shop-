import React from 'react';
import { X, CheckCircle2, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { ServiceItem } from '../types';
import { BUSINESS_INFO } from '../data/weldingData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectForQuote,
}) => {
  if (!service) return null;

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Hello Kashif Ali Welding, I am inquiring about *${service.title}* services in Lahore. Please share rate per sq ft or quote details.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${text}`, '_blank');
  };

  return (
    <div
      id="service-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="service-detail-modal-content"
        className="bg-[#15151a] border border-neutral-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-service-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero image preview */}
        <div className="relative aspect-[16/8] w-full bg-neutral-900 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15151a] via-black/40 to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {service.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-body">
            {service.fullDesc}
          </p>

          {/* Key Capabilities */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-orange-500 font-semibold font-heading mb-3">
              Included Standards &amp; Capabilities
            </h4>
            <div className="space-y-2.5">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                  <span className="text-sm text-neutral-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
            <button
              id="service-inquire-whatsapp-btn"
              onClick={handleWhatsAppInquiry}
              className="px-5 py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-colors font-heading flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Inquire via WhatsApp</span>
            </button>

            <button
              id="service-fill-quote-btn"
              onClick={() => {
                onClose();
                onSelectForQuote(service.title);
              }}
              className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs sm:text-sm font-semibold rounded-lg transition-colors"
            >
              Fill Quote Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
