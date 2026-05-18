export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-8 w-full border-t border-[#C4BCB0] mt-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary/60">
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        
        <div>
          © 2026 Divyansh Verma. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
