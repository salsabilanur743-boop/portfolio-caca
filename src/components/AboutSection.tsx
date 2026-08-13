import React from 'react';
import { ABOUT_DATA } from '../data';

export const AboutSection: React.FC = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pt-8" id="about">
      <div className="md:col-span-12 mb-2">
        <h2 className="font-headline-lg text-[32px] md:text-[40px] text-[#061b0e]">
          {ABOUT_DATA.title}
        </h2>
      </div>

      {/* Main Narrative Card */}
      <div className="md:col-span-8 bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_20px_rgba(6,27,14,0.05)] hover:shadow-[0_8px_30px_rgba(6,27,14,0.08)] transition-all border border-[#e3e3de]/60 flex flex-col justify-center">
        <p className="font-body-lg text-base md:text-lg text-[#434843] leading-relaxed">
          {ABOUT_DATA.content}
        </p>

        {/* Quick Highlights / Values */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#e3e3de]/50">
          <div>
            <div className="font-headline-md text-xl md:text-2xl text-[#061b0e]">2+ Tahun</div>
            <div className="text-xs text-[#737973] mt-1 font-medium">Eksperimen Urban Ag</div>
          </div>
          <div>
            <div className="font-headline-md text-xl md:text-2xl text-[#396a00]">30+ kg</div>
            <div className="text-xs text-[#737973] mt-1 font-medium">Panen Organik/Bulan</div>
          </div>
          <div>
            <div className="font-headline-md text-xl md:text-2xl text-[#061b0e]">IoT & NFT</div>
            <div className="text-xs text-[#737973] mt-1 font-medium">Presisi & Hidroponik</div>
          </div>
        </div>
      </div>

      {/* Tactile Sprout Image Card */}
      <div className="md:col-span-4 relative overflow-hidden rounded-xl h-full min-h-[260px] md:min-h-[320px] shadow-[0_4px_20px_rgba(6,27,14,0.05)] border border-[#e3e3de]/50 group">
        <img
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={ABOUT_DATA.aboutImage}
          alt={ABOUT_DATA.aboutImageAlt}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061b0e]/60 via-transparent to-transparent opacity-60"></div>
        <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-label-md bg-[#061b0e]/70 backdrop-blur-sm p-3 rounded-lg border border-white/10">
          🌱 Menyemai benih inovasi pertanian berkelanjutan dari usia muda.
        </div>
      </div>
    </section>
  );
};
