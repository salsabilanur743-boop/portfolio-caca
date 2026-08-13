import React from 'react';
import { Project } from '../types';
import { X, Calendar, CheckCircle2, TrendingUp, MessageSquare } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-[#061b0e]/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl border border-[#e3e3de] overflow-hidden relative animate-scaleUp">
        {/* Header Image */}
        <div className="h-64 sm:h-72 relative w-full bg-[#e9e8e3]">
          <img
            className="w-full h-full object-cover"
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061b0e]/80 via-transparent to-transparent"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 hover:bg-white text-[#061b0e] p-2 rounded-full transition-colors cursor-pointer shadow-md backdrop-blur-sm"
            aria-label="Tutup"
          >
            <X size={20} />
          </button>

          {/* Title on Image */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-[#b5f47c] text-[#0b2013] px-3 py-1 rounded-full font-label-md text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
              {project.date && (
                <span className="inline-flex items-center gap-1 bg-white/20 text-white backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                  <Calendar size={12} /> {project.date}
                </span>
              )}
            </div>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-semibold text-white drop-shadow-sm">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Detailed Narrative */}
          <div>
            <h3 className="text-xs font-label-md text-[#396a00] uppercase tracking-wider mb-2">
              Latar Belakang & Deskripsi
            </h3>
            <p className="font-body-md text-sm sm:text-base text-[#434843] leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Key Stats */}
          {project.stats && (
            <div className="bg-[#faf9f4] p-4 rounded-xl border border-[#e3e3de]">
              <h3 className="text-xs font-label-md text-[#061b0e] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-[#396a00]" /> Pencapaian Utama:
              </h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-[#e3e3de] shadow-2xs">
                    <div className="text-lg sm:text-xl font-bold font-headline-md text-[#061b0e]">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#737973] font-medium mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Highlights Checklist */}
          {project.highlights && (
            <div>
              <h3 className="text-xs font-label-md text-[#061b0e] uppercase tracking-wider mb-3">
                Sorotan Kegiatan & Hasil:
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#434843]">
                    <CheckCircle2 size={16} className="text-[#396a00] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-[#e3e3de] flex flex-wrap gap-3 justify-between items-center">
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="inline-flex items-center gap-2 bg-[#396a00] hover:bg-[#061b0e] text-white px-5 py-2.5 rounded-full text-xs font-label-md transition-colors cursor-pointer"
            >
              <MessageSquare size={14} />
              Tanya Zalifa Tentang Proyek Ini
            </button>

            <button
              onClick={onClose}
              className="bg-[#f5f4ef] text-[#061b0e] hover:bg-[#e3e3de] px-5 py-2.5 rounded-full text-xs font-label-md transition-colors cursor-pointer border border-[#e3e3de]"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
