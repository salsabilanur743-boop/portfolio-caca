import React from 'react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section className="flex flex-col gap-8 pt-8" id="projects">
      <div>
        <h2 className="font-headline-lg text-[32px] md:text-[40px] text-[#061b0e]">
          Proyek Saya
        </h2>
        <p className="text-[#434843] text-sm md:text-base mt-1 max-w-2xl">
          Dokumentasi inisiatif pertanian lokal, eksperimen laboratorium mandiri, dan publikasi edukasi digital.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {PROJECTS_DATA.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(6,27,14,0.05)] hover:shadow-[0_12px_36px_rgba(6,27,14,0.12)] transition-all duration-300 border border-[#e3e3de]/60 flex flex-col group"
          >
            {/* Project Image */}
            <div className="h-52 relative overflow-hidden bg-[#e9e8e3]">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 bg-[#061b0e]/80 text-white text-[11px] font-label-md px-2.5 py-1 rounded-full backdrop-blur-sm">
                {project.date}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
              <div>
                {/* Tag Pills */}
                <div className="flex gap-2 mb-4 flex-wrap">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-[#b5f47c]/30 text-[#3b6f00] px-3 py-1 rounded-full font-label-md text-[12px] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Title */}
                <h3 className="font-headline-md text-primary mb-3 text-[22px] font-semibold text-[#061b0e]">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="font-body-md text-sm text-[#434843] leading-relaxed mb-6">
                  {project.shortDescription}
                </p>
              </div>

              {/* Action Button Link */}
              <button
                onClick={() => onSelectProject(project)}
                className="text-[#396a00] font-label-md text-sm flex items-center gap-1.5 hover:text-[#061b0e] transition-colors cursor-pointer group/link pt-2 border-t border-[#e3e3de]/50 w-full text-left"
              >
                <span>{project.actionText}</span>
                <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
