import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Filter } from 'lucide-react';
import { PROJECTS_DATA } from '../data/weldingData';
import { Project } from '../types';

interface RecentWorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export const RecentWorkSection: React.FC<RecentWorkSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'all' | 'gate' | 'staircase' | 'vehicle' | 'structural'>('all');

  const filteredProjects = filter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === filter);

  // We highlight the top 3 matching the screenshot by default, but let user filter all
  return (
    <section id="work" className="py-20 bg-[#0a0a0d] border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2
            id="recent-work-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight"
          >
            Our Recent Work
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 font-body">
            Precision metal fabrication and heavy-duty structural welding delivered across Lahore.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              id="filter-all"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'all'
                  ? 'bg-[#ea580c] text-white shadow-md shadow-orange-950'
                  : 'bg-[#15151a] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              All Projects
            </button>
            <button
              id="filter-gate"
              onClick={() => setFilter('gate')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'gate'
                  ? 'bg-[#ea580c] text-white shadow-md shadow-orange-950'
                  : 'bg-[#15151a] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              Gates &amp; Grills
            </button>
            <button
              id="filter-staircase"
              onClick={() => setFilter('staircase')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'staircase'
                  ? 'bg-[#ea580c] text-white shadow-md shadow-orange-950'
                  : 'bg-[#15151a] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              Staircases
            </button>
            <button
              id="filter-vehicle"
              onClick={() => setFilter('vehicle')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'vehicle'
                  ? 'bg-[#ea580c] text-white shadow-md shadow-orange-950'
                  : 'bg-[#15151a] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              Vehicle Body Repair
            </button>
            <button
              id="filter-structural"
              onClick={() => setFilter('structural')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'structural'
                  ? 'bg-[#ea580c] text-white shadow-md shadow-orange-950'
                  : 'bg-[#15151a] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              Structural Steel
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => onSelectProject(project)}
              className="group bg-[#15151a] border border-neutral-800/90 hover:border-orange-500/50 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-orange-950/20 cursor-pointer flex flex-col justify-between"
            >
              {/* Project Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15151a] via-transparent to-transparent opacity-40"></div>
                
                {/* Category Pill */}
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white bg-black/70 backdrop-blur-md rounded-md border border-neutral-700/60 font-heading">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-heading font-bold text-white text-lg sm:text-xl group-hover:text-orange-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800/70 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#ea580c] group-hover:text-orange-400 transition-colors flex items-center gap-1 font-heading">
                    View Project
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    {project.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
