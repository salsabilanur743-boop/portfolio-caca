import React from 'react';
import { HERO_DATA } from '../data';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center min-h-[580px] pt-8 md:pt-12">
      {/* Left Column: Text & CTAs */}
      <div className="md:col-span-6 flex flex-col gap-4 z-10">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 bg-[#b5f47c]/30 text-[#3b6f00] px-4 py-2 rounded-full font-label-md text-sm w-max border border-[#b5f47c]/50">
          <span className="material-symbols-outlined text-[18px]">eco</span>
          {HERO_DATA.badge}
        </span>

        {/* Display Title */}
        <h1 className="font-display-lg text-[38px] sm:text-[46px] md:text-[56px] text-[#061b0e] leading-[1.1] font-bold tracking-tight">
          {HERO_DATA.title}
        </h1>

        {/* Subtitle */}
        <p className="font-body-lg text-lg text-[#434843] max-w-lg mt-2 leading-relaxed">
          {HERO_DATA.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <button
            onClick={scrollToProjects}
            className="bg-[#061b0e] text-white px-8 py-3.5 rounded-full font-label-md text-sm hover:opacity-90 transition-all cursor-pointer shadow-sm hover:shadow-md active:scale-95"
          >
            Lihat Proyek
          </button>
          <button
            onClick={onOpenContact}
            className="border border-[#396a00] text-[#396a00] px-8 py-3.5 rounded-full font-label-md text-sm hover:bg-[#396a00]/10 transition-colors cursor-pointer active:scale-95"
          >
            Hubungi Saya
          </button>
        </div>
      </div>

      {/* Right Column: Hero Image with Tilted Background Card */}
      <div className="md:col-span-6 relative h-[380px] sm:h-[450px] md:h-[500px] w-full mt-6 md:mt-0">
        <div className="absolute inset-0 bg-[#b5f47c]/20 rounded-xl transform rotate-3 transition-transform duration-500 hover:rotate-1"></div>
        <img
          className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-[0_4px_20px_rgba(6,27,14,0.15)] transition-transform duration-500 hover:scale-[1.01]"
          src={HERO_DATA.heroImage}
          alt={HERO_DATA.heroImageAlt}
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};
