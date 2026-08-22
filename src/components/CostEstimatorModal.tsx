import React, { useState } from 'react';
import { X, Calculator, MessageSquare, ArrowRight, Info } from 'lucide-react';
import { ESTIMATOR_PRESETS, BUSINESS_INFO } from '../data/weldingData';

interface CostEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CostEstimatorModal: React.FC<CostEstimatorModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [selectedPresetId, setSelectedPresetId] = useState(ESTIMATOR_PRESETS[0].id);
  const [size, setSize] = useState(ESTIMATOR_PRESETS[0].defaultSize);
  const [gauge, setGauge] = useState<'16' | '14' | '12'>('14');
  const [includePaint, setIncludePaint] = useState(true);

  const preset = ESTIMATOR_PRESETS.find((p) => p.id === selectedPresetId) || ESTIMATOR_PRESETS[0];

  // Multiplier for steel thickness
  const gaugeMultiplier = gauge === '12' ? 1.25 : gauge === '14' ? 1.1 : 1.0;
  const paintAddonPerUnit = includePaint ? 60 : 0;

  const baseCost = (preset.avgRatePkr + paintAddonPerUnit) * size * gaugeMultiplier;
  const minEst = Math.round(baseCost * 0.95);
  const maxEst = Math.round(baseCost * 1.1);

  const handleSendEstimateWhatsApp = () => {
    const message = `*Welding Cost Estimate from Website*
---------------------------------------
*Service:* ${preset.name}
*Size / Units:* ${size} ${preset.unit}
*Steel Gauge:* ${gauge}-Gauge (${gauge === '12' ? 'Heavy Duty' : gauge === '14' ? 'Standard Heavy' : 'Light Standard'})
*Primer & Finish:* ${includePaint ? 'Yes (Anti-Rust Primer included)' : 'Raw Steel Only'}
*Estimated Budget Range:* PKR ${minEst.toLocaleString()} - ${maxEst.toLocaleString()}
---------------------------------------
Please verify this estimate and let me know when you can visit for final measurement in Lahore.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encoded}`, '_blank');
  };

  return (
    <div
      id="estimator-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="estimator-modal-content"
        className="bg-[#15151a] border border-neutral-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-estimator-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
          aria-label="Close estimator"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-orange-950/60 border border-orange-600/40 flex items-center justify-center text-orange-500">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-white">
              Instant Metalwork Estimator
            </h2>
            <p className="text-xs text-neutral-400">
              Calculate approximate Lahore fabrication costs in PKR.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Select Category / Preset */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2 font-heading">
              Select Job Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ESTIMATOR_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPresetId(p.id);
                    setSize(p.defaultSize);
                  }}
                  className={`p-2.5 rounded-lg text-left text-xs font-medium border transition-all ${
                    selectedPresetId === p.id
                      ? 'bg-orange-950/40 border-orange-500 text-white'
                      : 'bg-[#0e0e11] border-neutral-800 text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <div className="font-bold text-white text-xs truncate">{p.name}</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">Approx. PKR {p.avgRatePkr}/{p.unit}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Size / Units Slider */}
          <div className="p-4 bg-[#0e0e11] border border-neutral-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-300">
                Quantity / Size ({preset.unit}):
              </span>
              <span className="text-base font-bold text-orange-400 font-mono">
                {size} {preset.unit}
              </span>
            </div>

            <input
              type="range"
              min={preset.minSize}
              max={preset.defaultSize * 4}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer h-2 bg-neutral-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-neutral-500">
              <span>Min: {preset.minSize} {preset.unit}</span>
              <span>Max: {preset.defaultSize * 4} {preset.unit}</span>
            </div>
          </div>

          {/* Steel Gauge selection */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { g: '16', label: '16-Gauge', desc: 'Standard Light' },
              { g: '14', label: '14-Gauge', desc: 'Heavy (Popular)' },
              { g: '12', label: '12-Gauge', desc: 'Extra Heavy Duty' },
            ].map((item) => (
              <button
                key={item.g}
                type="button"
                onClick={() => setGauge(item.g as any)}
                className={`p-2.5 rounded-lg border text-center transition-colors ${
                  gauge === item.g
                    ? 'bg-orange-950/40 border-orange-500 text-white'
                    : 'bg-[#0e0e11] border-neutral-800 text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <div className="font-bold text-xs">{item.label}</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">{item.desc}</div>
              </button>
            ))}
          </div>

          {/* Anti Rust Primer checkbox */}
          <label className="flex items-center gap-3 p-3 bg-[#0e0e11] border border-neutral-800 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={includePaint}
              onChange={(e) => setIncludePaint(e.target.checked)}
              className="w-4 h-4 accent-orange-500 rounded cursor-pointer"
            />
            <span className="text-xs text-neutral-300">
              Include Red Oxide Anti-Rust Primer &amp; Paint Coating (+ PKR 60/{preset.unit})
            </span>
          </label>

          {/* Result Banner */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-neutral-900 to-[#18181f] border border-orange-500/30 text-center space-y-1">
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold font-heading">
              Estimated Total Cost (Lahore Workshop)
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-orange-400 font-mono tracking-tight">
              PKR {minEst.toLocaleString()} - {maxEst.toLocaleString()}
            </div>
            <p className="text-[11px] text-neutral-400">
              *Excludes on-site crane or special transport outside Lahore. Free site measurement in Bhangali &amp; nearby areas.
            </p>
          </div>

          {/* Send Estimate via WhatsApp */}
          <button
            type="button"
            onClick={handleSendEstimateWhatsApp}
            className="w-full py-3.5 bg-[#ea580c] hover:bg-[#f97316] text-white font-heading font-bold uppercase tracking-wider text-sm rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-950/50 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Send Estimate via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
