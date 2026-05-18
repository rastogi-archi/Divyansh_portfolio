import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#EEE8DF]/80 backdrop-blur-md border-b border-[#C4BCB0]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-bold tracking-tight text-primary">
          Divyansh<span className="text-[#C4BCB0]">.</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8 text-sm text-primary/70">
          <a href="#about" className="hover:text-primary transition-colors font-medium">About</a>
          <a href="#experience" className="hover:text-primary transition-colors font-medium">Experience</a>
          <a href="#projects" className="hover:text-primary transition-colors font-medium">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors font-medium">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C4BCB0] text-sm font-medium text-primary hover:bg-[#C4BCB0]/20 transition-colors">
            Let's talk <ArrowUpRight size={16} />
          </a>

          {/* Hamburger Menu Icon */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2 text-primary hover:bg-[#C4BCB0]/20 rounded-full transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-[#C4BCB0] bg-[#EEE8DF] px-6 py-8 flex flex-col gap-6 text-base font-serif font-medium text-primary/80 animate-fade-in shadow-inner">
          <a 
            href="#about" 
            onClick={() => setIsOpen(false)} 
            className="hover:text-primary transition-colors py-2 border-b border-[#C4BCB0]/30"
          >
            About
          </a>
          <a 
            href="#experience" 
            onClick={() => setIsOpen(false)} 
            className="hover:text-primary transition-colors py-2 border-b border-[#C4BCB0]/30"
          >
            Experience
          </a>
          <a 
            href="#projects" 
            onClick={() => setIsOpen(false)} 
            className="hover:text-primary transition-colors py-2 border-b border-[#C4BCB0]/30"
          >
            Projects
          </a>
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)} 
            className="hover:text-primary transition-colors py-2 border-b border-[#C4BCB0]/30"
          >
            Contact
          </a>
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)} 
            className="flex sm:hidden items-center justify-between w-full px-5 py-3 rounded-full border border-[#C4BCB0] text-sm font-medium text-primary hover:bg-[#C4BCB0]/20 transition-colors mt-4"
          >
            Let's talk <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}
