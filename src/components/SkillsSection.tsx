import React, { useState } from 'react';
import { SKILLS_DATA } from '../data';
import { Skill } from '../types';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  return (
    <section className="flex flex-col gap-8 pt-8" id="skills">
      <div>
        <h2 className="font-headline-lg text-[32px] md:text-[40px] text-[#061b0e]">
          Keahlian
        </h2>
        <p className="text-[#434843] text-sm md:text-base mt-1 max-w-2xl">
          Kompetensi utama yang dikembangkan melalui studi mandiri, eksperimen lab sederhana, dan praktek lapangan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS_DATA.map((skill) => (
          <div
            key={skill.id}
            onClick={() => setSelectedSkill(skill)}
            className="bg-white p-6 rounded-xl border border-[#e3e3de]/60 hover:border-[#396a00]/30 hover:shadow-[0_8px_30px_rgba(6,27,14,0.1)] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Icon Circle */}
              <div className="w-12 h-12 rounded-full bg-[#b5f47c]/30 flex items-center justify-center mb-4 group-hover:bg-[#b5f47c]/60 transition-colors">
                <span className="material-symbols-outlined text-[#3b6f00]" data-icon={skill.iconName}>
                  {skill.iconName}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-headline-md text-primary mb-2 text-[20px] font-semibold text-[#061b0e]">
                {skill.title}
              </h3>

              {/* Description */}
              <p className="font-body-md text-sm text-[#434843] leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* Click hint */}
            <div className="mt-4 pt-3 border-t border-[#e3e3de]/40 flex items-center justify-between text-xs font-label-md text-[#396a00] group-hover:translate-x-1 transition-transform">
              <span>Pelajari Detail</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Skill Detail Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 bg-[#061b0e]/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-[#e3e3de] relative animate-scaleUp">
            {/* Close Button */}
            <button
              onClick={() => setSelectedSkill(null)}
              className="absolute top-4 right-4 text-[#737973] hover:text-[#061b0e] p-1.5 rounded-full hover:bg-[#f5f4ef] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#b5f47c]/40 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#3b6f00] text-[28px]">
                  {selectedSkill.iconName}
                </span>
              </div>
              <div>
                <span className="text-xs font-label-md text-[#396a00] uppercase tracking-wider">Keahlian Utama</span>
                <h3 className="font-headline-md text-2xl text-[#061b0e]">{selectedSkill.title}</h3>
              </div>
            </div>

            {/* Body */}
            <p className="text-[#434843] text-sm md:text-base leading-relaxed mb-6">
              {selectedSkill.extendedDetails}
            </p>

            {/* Tools Used */}
            <div className="mb-6">
              <h4 className="text-xs font-label-md text-[#061b0e] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#396a00]" /> Alat & Metode Digunakan:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedSkill.toolsUsed.map((tool, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 bg-[#f5f4ef] text-[#061b0e] px-3 py-1.5 rounded-full text-xs font-medium border border-[#e3e3de]"
                  >
                    <CheckCircle2 size={12} className="text-[#396a00]" />
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer action */}
            <div className="pt-4 border-t border-[#e3e3de] flex justify-end">
              <button
                onClick={() => setSelectedSkill(null)}
                className="bg-[#061b0e] text-white px-5 py-2 rounded-full font-label-md text-xs hover:opacity-90 transition-opacity cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
