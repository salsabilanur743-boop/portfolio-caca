import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-[#faf9f4]/80 backdrop-blur-md fixed top-0 w-full z-50 border-b border-[#e3e3de]/40">
      <div className="flex justify-between items-center w-full px-5 md:px-16 py-4 max-w-[1280px] mx-auto">
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="material-symbols-outlined text-[#061b0e] group-hover:rotate-12 transition-transform duration-300">
            potted_plant
          </span>
          <span className="font-headline-md text-[24px] md:text-[28px] font-semibold text-[#061b0e]">
            Zalifa
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <button
            onClick={() => scrollToSection('about')}
            className="text-[#434843] font-label-md hover:text-[#396a00] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="text-[#434843] font-label-md hover:text-[#396a00] transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="text-[#434843] font-label-md hover:text-[#396a00] transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('tools')}
            className="text-[#434843] font-label-md hover:text-[#396a00] transition-colors cursor-pointer"
          >
            Simulasi Agritech
          </button>
          <button
            onClick={onOpenContact}
            className="text-[#396a00] font-label-md hover:text-[#061b0e] hover:bg-[#b5f47c]/30 px-4 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#061b0e] p-2 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf9f4] border-b border-[#e3e3de] px-6 py-6 flex flex-col gap-4 shadow-lg animate-fadeIn">
          <button
            onClick={() => scrollToSection('about')}
            className="text-left text-[#1b1c19] font-label-md py-2 border-b border-[#e3e3de]/50"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="text-left text-[#1b1c19] font-label-md py-2 border-b border-[#e3e3de]/50"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="text-left text-[#1b1c19] font-label-md py-2 border-b border-[#e3e3de]/50"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('tools')}
            className="text-left text-[#1b1c19] font-label-md py-2 border-b border-[#e3e3de]/50"
          >
            Simulasi Agritech
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            className="bg-[#061b0e] text-white font-label-md py-2.5 rounded-full text-center mt-2"
          >
            Hubungi Saya
          </button>
        </div>
      )}
    </header>
  );
};
