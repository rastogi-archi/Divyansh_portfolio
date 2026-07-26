import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/85 backdrop-blur-md border-b border-[#052659]/15">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          onClick={closeMenu}
          className="text-2xl font-serif font-bold tracking-tight text-[#052659]"
        >
          Divyansh<span className="text-[#052659]/45">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#052659]/70">
          <a
            href="#about"
            className="hover:text-[#052659] transition-colors font-medium"
          >
            About
          </a>

          <a
            href="#experience"
            className="hover:text-[#052659] transition-colors font-medium"
          >
            Experience
          </a>

          <a
            href="#projects"
            className="hover:text-[#052659] transition-colors font-medium"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-[#052659] transition-colors font-medium"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#052659]/25 text-sm font-medium text-[#052659] hover:bg-[#052659] hover:text-white transition-colors duration-300"
          >
            Let&apos;s talk
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="md:hidden p-2 text-[#052659] hover:bg-[#052659]/10 rounded-full transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-[#052659]/15 bg-white px-6 py-8 flex flex-col gap-6 text-base font-serif font-medium text-[#052659]/80 animate-fade-in shadow-sm">
          <a
            href="#about"
            onClick={closeMenu}
            className="hover:text-[#052659] transition-colors py-2 border-b border-[#052659]/10"
          >
            About
          </a>

          <a
            href="#experience"
            onClick={closeMenu}
            className="hover:text-[#052659] transition-colors py-2 border-b border-[#052659]/10"
          >
            Experience
          </a>

          <a
            href="#projects"
            onClick={closeMenu}
            className="hover:text-[#052659] transition-colors py-2 border-b border-[#052659]/10"
          >
            Projects
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="hover:text-[#052659] transition-colors py-2 border-b border-[#052659]/10"
          >
            Contact
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="flex sm:hidden items-center justify-between w-full px-5 py-3 rounded-full bg-[#052659] border border-[#052659] text-sm font-medium text-white hover:bg-[#052659]/90 transition-colors mt-4"
          >
            Let&apos;s talk
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}