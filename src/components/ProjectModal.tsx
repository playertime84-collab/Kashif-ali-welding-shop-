import React from 'react';
import { X, MapPin, Clock, ShieldCheck, Layers, Send, Check } from 'lucide-react';
import { Project } from '../types';
import { BUSINESS_INFO } from '../data/weldingData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestQuote: (project: Project) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onRequestQuote }) => {
  if (!project) return null;

  return (
    <div
      id="project-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="project-detail-modal-content"
        className="bg-[#15151a] border border-neutral-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Large Main Hero Image */}
        <div className="relative aspect-[16/9] w-full bg-neutral-900 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15151a] via-transparent to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-orange-600 rounded-md font-heading inline-block mb-2">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-wider text-orange-500 font-semibold font-heading">
              Project Overview
            </h4>
            <p className="text-neutral-300 text-sm sm:text-base mt-2 leading-relaxed font-body">
              {project.description}
            </p>
          </div>

          {/* Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 bg-[#0e0e11] border border-neutral-800 rounded-xl flex items-start gap-3">
              <Layers className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-neutral-400 font-medium">Material Used</div>
                <div className="text-sm font-semibold text-white mt-0.5">{project.material}</div>
              </div>
            </div>

            <div className="p-3.5 bg-[#0e0e11] border border-neutral-800 rounded-xl flex items-start gap-3">
              <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-neutral-400 font-medium">Turnaround Time</div>
                <div className="text-sm font-semibold text-white mt-0.5">{project.completionTime}</div>
              </div>
            </div>

            <div className="p-3.5 bg-[#0e0e11] border border-neutral-800 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-neutral-400 font-medium">Warranty</div>
                <div className="text-sm font-semibold text-white mt-0.5">{project.warranty}</div>
              </div>
            </div>

            <div className="p-3.5 bg-[#0e0e11] border border-neutral-800 rounded-xl flex items-start gap-3">
              <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-neutral-400 font-medium">Project Site</div>
                <div className="text-sm font-semibold text-white mt-0.5">{project.location}</div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-neutral-400">
              Need a similar design fabricated for your property?
            </div>

            <div className="flex items-center gap-3">
              <button
                id="modal-request-similar-btn"
                onClick={() => {
                  onClose();
                  onRequestQuote(project);
                }}
                className="px-5 py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-colors font-heading flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Similar Project</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
