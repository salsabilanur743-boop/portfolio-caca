import React from 'react';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#f5f4ef] w-full py-12 border-t border-[#e3e3de]/60 mt-16" id="contact">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-5 md:px-16 max-w-[1280px] mx-auto">
        {/* Left Brand info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-headline-md text-2xl text-[#061b0e] font-semibold">
            Zalifa
          </span>
          <p className="font-body-md text-sm text-[#434843]">
            © 2024 Zalifa. Cultivating the Future.
          </p>
        </div>

        {/* Right Nav Links */}
        <nav className="flex flex-wrap justify-center gap-6">
          <button
            onClick={() => scrollToSection('about')}
            className="text-[#434843] font-label-md text-sm hover:text-[#061b0e] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="text-[#434843] font-label-md text-sm hover:text-[#061b0e] transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="text-[#434843] font-label-md text-sm hover:text-[#061b0e] transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('tools')}
            className="text-[#434843] font-label-md text-sm hover:text-[#061b0e] transition-colors cursor-pointer"
          >
            Simulasi
          </button>
          <button
            onClick={onOpenContact}
            className="text-[#396a00] font-label-md text-sm hover:text-[#061b0e] font-semibold transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
};
