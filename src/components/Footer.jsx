export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-8 w-full bg-white border-t border-[#052659]/20 mt-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#052659]/60">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#about"
            className="hover:text-[#052659] transition-colors"
          >
            About
          </a>

          <a
            href="#experience"
            className="hover:text-[#052659] transition-colors"
          >
            Experience
          </a>

          <a
            href="#projects"
            className="hover:text-[#052659] transition-colors"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-[#052659] transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="text-center md:text-right">
          © {new Date().getFullYear()} Divyansh Verma. All rights reserved.
        </div>
      </div>
    </footer>
  );
}