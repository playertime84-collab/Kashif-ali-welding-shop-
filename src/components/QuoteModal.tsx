import React, { useState } from 'react';
import { X, MessageSquare, CheckCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/weldingData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultProjectTitle?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Gate & Grill Fabrication',
  defaultProjectTitle,
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultService,
    message: defaultProjectTitle ? `Inquiring regarding ${defaultProjectTitle}` : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*New Quote Request - Kashif Ali Welding*
----------------------------------
*Name:* ${formData.name || 'Not provided'}
*Phone:* ${formData.phone || 'Not provided'}
*Service:* ${formData.service}
*Details:* ${formData.message || 'Please provide rates and estimation.'}
----------------------------------`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encoded}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div
      id="quick-quote-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="quick-quote-modal-content"
        className="bg-[#15151a] border border-neutral-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-quote-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-xs uppercase tracking-wider text-orange-500 font-semibold font-heading">
            Free Estimate &amp; Consultation
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mt-1">
            Get a Custom Quote
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Direct response from Kashif Ali Welding workshop in Lahore.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-xl bg-orange-950/40 border border-orange-600/40 text-center space-y-3">
            <CheckCircle className="w-10 h-10 text-orange-400 mx-auto" />
            <h4 className="text-lg font-bold text-white font-heading">WhatsApp Opened</h4>
            <p className="text-xs text-neutral-300">
              Click send in WhatsApp or call us directly at {BUSINESS_INFO.phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0d0d10] border border-neutral-700 rounded-lg text-white text-sm focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">Mobile / WhatsApp Number</label>
              <input
                type="tel"
                required
                placeholder="e.g. 0321 4095786"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0d0d10] border border-neutral-700 rounded-lg text-white text-sm font-mono focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">Fabrication Type</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0d0d10] border border-neutral-700 rounded-lg text-white text-sm focus:border-orange-500 focus:outline-none"
              >
                <option value="Gate & Grill Fabrication">Gate &amp; Grill Fabrication</option>
                <option value="Structural & Staircase Welding">Structural &amp; Staircase Welding</option>
                <option value="Vehicle Body & Chassis Repair">Vehicle Body &amp; Chassis Repair</option>
                <option value="Industrial Shed / Roof Trusses">Industrial Shed / Roof Trusses</option>
                <option value="Custom Stainless Steel Job">Custom Stainless Steel Job</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-neutral-300 font-medium mb-1">Project Details</label>
              <textarea
                rows={3}
                placeholder="Dimensions, site location in Lahore, specific gauge requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0d0d10] border border-neutral-700 rounded-lg text-white text-sm focus:border-orange-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              id="submit-quote-modal-btn"
              className="w-full py-3 bg-[#ea580c] hover:bg-[#f97316] text-white font-heading font-bold uppercase tracking-wider text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-950/50"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Send via WhatsApp</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
