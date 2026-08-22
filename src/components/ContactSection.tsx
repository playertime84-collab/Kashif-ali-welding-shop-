import React, { useState } from 'react';
import { Phone, MapPin, Send, MessageSquare, CheckCircle, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/weldingData';

interface ContactSectionProps {
  initialService?: string;
  onOpenEstimatorModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = 'Gate & Grill Fabrication',
  onOpenEstimatorModal,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: initialService,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = `*New Welding Inquiry - Kashif Ali Welding*
----------------------------------
*Name:* ${formData.name || 'Not provided'}
*Phone:* ${formData.phone || 'Not provided'}
*Service:* ${formData.service}
*Message:* ${formData.message || 'I would like to get a quote for welding / fabrication work in Lahore.'}
----------------------------------
_Sent from Website Quote Request_`;

    const encodedText = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodedText}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section id="contact" className="py-20 bg-[#0a0a0c] border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Information, Map Preview & Welder Image */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-orange-500 text-xs sm:text-sm font-semibold tracking-wider uppercase font-heading">
                Get In Touch
              </span>
              <h2
                id="contact-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight mt-1"
              >
                Contact Us
              </h2>
            </div>

            {/* Contact Details with Icons */}
            <div className="space-y-4 pt-1">
              {/* Phone */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500/50 group-hover:bg-orange-950/20 transition-all shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Phone</div>
                  <a
                    id="contact-phone-link"
                    href={`tel:${BUSINESS_INFO.rawPhone}`}
                    className="text-base sm:text-lg font-bold text-white hover:text-orange-400 transition-colors font-mono"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500/50 group-hover:bg-orange-950/20 transition-all shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Address</div>
                  <a
                    id="contact-address-link"
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm sm:text-base font-semibold text-white hover:text-orange-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>{BUSINESS_INFO.address}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500/50 group-hover:bg-orange-950/20 transition-all shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Hours</div>
                  <div className="text-sm font-semibold text-neutral-200">{BUSINESS_INFO.hours}</div>
                </div>
              </div>
            </div>

            {/* Map Preview Card & Welder Thumbnail */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Interactive Mini Map Card */}
              <a
                id="mini-map-preview-card"
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="relative h-44 rounded-xl overflow-hidden border border-neutral-800 hover:border-orange-500/50 transition-all group block shadow-md"
              >
                {/* Stylized Google Map Visual */}
                <div className="absolute inset-0 bg-[#16212b]">
                  {/* Subtle map road grid SVGs */}
                  <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#2a3b4c" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#mapGrid)" />
                    {/* Simulated Major Roads */}
                    <path d="M-20 60 Q 90 40 220 120" stroke="#4a5f78" strokeWidth="4" fill="none" />
                    <path d="M40 0 L 120 180" stroke="#f59e0b" strokeWidth="2.5" fill="none" strokeDasharray="4 2" />
                    <path d="M0 130 L 250 80" stroke="#334155" strokeWidth="3" fill="none" />
                  </svg>
                </div>

                {/* Centered Map Pin */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-red-600 border-2 border-white shadow-xl flex items-center justify-center animate-bounce">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-4 h-1.5 bg-black/40 rounded-full blur-[2px] mx-auto -mt-0.5"></div>
                  </div>
                  <span className="mt-1 px-2.5 py-0.5 text-[10px] font-bold text-white bg-black/80 rounded backdrop-blur-sm border border-neutral-700">
                    Bhangali Rd, Lahore
                  </span>
                </div>

                <div className="absolute bottom-2 right-2 px-2 py-1 bg-[#0e0e11]/90 rounded text-[10px] font-medium text-neutral-300 group-hover:text-orange-400 flex items-center gap-1 border border-neutral-700/60">
                  <span>Open Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </a>

              {/* Welder Photo */}
              <div className="h-44 rounded-xl overflow-hidden border border-neutral-800 shadow-md relative group">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Welding at Kashif Ali Workshop"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-2 left-2 right-2 text-xs font-semibold text-neutral-200">
                  On-Demand Site Welding Available
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: REQUEST A FREE QUOTE Form Card */}
          <div className="lg:col-span-6">
            <div
              id="quote-form-card"
              className="bg-[#15151a] border border-neutral-800/90 rounded-2xl p-6 sm:p-8 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-6">
                <h3
                  id="quote-card-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight"
                >
                  Request a Free Quote
                </h3>

                <button
                  type="button"
                  onClick={onOpenEstimatorModal}
                  className="text-xs font-semibold text-orange-400 hover:text-orange-300 underline underline-offset-4"
                >
                  Instant Calculator
                </button>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-orange-950/40 border border-orange-600/40 text-neutral-200 text-sm flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">WhatsApp Opened!</strong>
                    Your quote request is formatted. Hit send in WhatsApp or call{' '}
                    <span className="font-mono text-orange-400">{BUSINESS_INFO.phone}</span> directly.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="quote-name" className="sr-only">
                    Name
                  </label>
                  <input
                    type="text"
                    id="quote-name"
                    required
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0d0d10] border border-neutral-700/80 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors text-sm"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="quote-phone" className="sr-only">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="quote-phone"
                    required
                    placeholder="Mobile Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0d0d10] border border-neutral-700/80 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors text-sm font-mono"
                  />
                </div>

                {/* Service Selection */}
                <div>
                  <label htmlFor="quote-service" className="sr-only">
                    Select Service
                  </label>
                  <select
                    id="quote-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0d0d10] border border-neutral-700/80 rounded-lg text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors text-sm"
                  >
                    <option value="Gate & Grill Fabrication">Gate &amp; Grill Fabrication</option>
                    <option value="Structural & Staircase Welding">Structural &amp; Staircase Welding</option>
                    <option value="Vehicle Body & Chassis Repair">Vehicle Body &amp; Chassis Repair</option>
                    <option value="Industrial Roof Shed / Truss">Industrial Roof Shed / Truss</option>
                    <option value="Custom Stainless Steel Tank / Job">Custom Stainless Steel / Metal Job</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="quote-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    placeholder="Message (e.g. dimensions, gate size, location in Lahore)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0d0d10] border border-neutral-700/80 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                {/* WhatsApp Button */}
                <button
                  type="submit"
                  id="send-whatsapp-btn"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg text-white font-heading font-bold uppercase tracking-wider text-sm sm:text-base bg-[#ea580c] hover:bg-[#f97316] active:bg-[#c2410c] shadow-lg shadow-orange-950/60 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>{isSubmitting ? 'Opening WhatsApp...' : 'Send Via WhatsApp'}</span>
                </button>
              </form>

              <div className="mt-4 text-center">
                <p className="text-[11px] text-neutral-400">
                  Or call directly for urgent on-site welding:{' '}
                  <a
                    href={`tel:${BUSINESS_INFO.rawPhone}`}
                    className="text-orange-400 hover:text-orange-300 font-mono font-semibold"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
