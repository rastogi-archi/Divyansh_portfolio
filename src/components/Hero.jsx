import { Mail, Download, Sparkles } from 'lucide-react';
import profileImg from '../assets/divyansh.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 md:py-32 overflow-hidden">
      {/* Background Grid & Gradient */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#EEE8DF] via-[#EEE8DF] to-[#C4BCB0]/30 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div className="flex flex-col items-start gap-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary/60 uppercase">
            <Sparkles size={14} className="text-primary" />
            <span>PORTFOLIO · <span className="font-bold text-primary">2026</span></span>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl text-primary/70 font-serif italic">Hello, I'm</h2>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] xl:text-[8rem] leading-[0.9] font-serif font-medium tracking-tight">
              Divyansh<br />
              <span className="text-[#C4BCB0] italic">Verma</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-primary/70 max-w-md mt-4">
            UI/UX Designer & Video Editor crafting <span className="text-primary font-semibold">clean interfaces</span> and engaging visual stories.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full sm:w-auto">
            <a href="#contact" className="flex items-center justify-center gap-2 bg-primary text-[#EEE8DF] px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors whitespace-nowrap text-center">
              <Mail size={18} />
              Contact Info
            </a>
            <a href="https://drive.google.com/uc?export=download&id=1jcMDQK1wPtFXnLBTjLKP7fSIAE44Dk4f" download className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#C4BCB0] font-medium hover:bg-[#C4BCB0]/30 transition-colors whitespace-nowrap text-center">
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          {/* Glow Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 md:w-[300px] md:h-[300px] lg:w-[420px] lg:h-[420px] xl:w-[450px] xl:h-[450px] bg-[#C4BCB0]/40 blur-[80px] sm:blur-[90px] md:blur-[100px] lg:blur-[120px] rounded-full"></div>

          {/* Profile Image Container */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-[300px] md:h-[300px] lg:w-[380px] lg:h-[380px] xl:w-[400px] xl:h-[400px] rounded-full overflow-hidden border border-[#C4BCB0] z-10">
            <img
              src={profileImg}
              alt="Divyansh Verma"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
