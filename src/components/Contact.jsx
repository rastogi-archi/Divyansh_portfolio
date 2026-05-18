import { Mail, Phone, Link, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 pt-24 pb-12 w-full">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-primary/60 uppercase mb-2">GET IN TOUCH</p>
        <h2 className="text-5xl font-serif text-primary">
          Contact <span className="text-[#C4BCB0] italic">me</span>
        </h2>
      </div>

      <div className="bg-gradient-to-r from-[#C4BCB0]/40 to-transparent rounded-[2rem] p-6 sm:p-10 md:p-16 border border-[#C4BCB0]">
        <h3 className="text-3xl md:text-5xl font-serif leading-tight max-w-2xl mb-12 text-primary">
          Have a project in mind, or just want to say hi? I'd love to hear from you.
        </h3>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <a href="mailto:divyansh81155@gmail.com" className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#C4BCB0] bg-white/40 hover:bg-white/80 transition-colors text-sm font-medium text-primary w-full sm:w-auto text-center whitespace-nowrap">
            <Mail className="text-[#C4BCB0]" size={16} />
            divyansh81155@gmail.com
          </a>
          
          <a href="tel:+916394731247" className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#C4BCB0] bg-white/40 hover:bg-white/80 transition-colors text-sm font-medium text-primary w-full sm:w-auto text-center whitespace-nowrap">
            <Phone className="text-[#C4BCB0]" size={16} />
            +91 6394731247
          </a>
          
          <a href="https://www.linkedin.com/in/me-divyanxh/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#C4BCB0] bg-white/40 hover:bg-white/80 transition-colors text-sm font-medium text-primary w-full sm:w-auto text-center whitespace-nowrap">
            <Link className="text-[#C4BCB0]" size={16} />
            LinkedIn
          </a>
          
          <a href="https://www.behance.net/divyanshverma46" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#C4BCB0] bg-white/40 hover:bg-white/80 transition-colors text-sm font-medium text-primary w-full sm:w-auto text-center whitespace-nowrap">
            <ArrowUpRight className="text-[#C4BCB0]" size={16} />
            Behance
          </a>
        </div>
      </div>
    </section>
  );
}
