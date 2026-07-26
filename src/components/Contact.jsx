import { Mail, Phone, Link, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 pt-24 pb-12 w-full bg-white"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#052659]/60 uppercase mb-2">
          GET IN TOUCH
        </p>

        <h2 className="text-5xl font-serif text-[#052659]">
          Contact <span className="text-[#052659]/50 italic">me</span>
        </h2>
      </div>

      <div className="bg-white rounded-[2rem] p-6 sm:p-10 md:p-16 border border-[#052659]/20 shadow-sm">
        <h3 className="text-3xl md:text-5xl font-serif leading-tight max-w-2xl mb-12 text-[#052659]">
          Have a project in mind, or just want to say hi? I&apos;d love to hear
          from you.
        </h3>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <a
            href="mailto:divyansh81155@gmail.com"
            className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#052659]/20 bg-white hover:bg-[#052659] hover:text-white transition-colors duration-300 text-sm font-medium text-[#052659] w-full sm:w-auto text-center whitespace-nowrap group"
          >
            <Mail
              className="text-[#052659] group-hover:text-white transition-colors"
              size={16}
            />
            divyansh81155@gmail.com
          </a>

          <a
            href="tel:+916394731247"
            className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#052659]/20 bg-white hover:bg-[#052659] hover:text-white transition-colors duration-300 text-sm font-medium text-[#052659] w-full sm:w-auto text-center whitespace-nowrap group"
          >
            <Phone
              className="text-[#052659] group-hover:text-white transition-colors"
              size={16}
            />
            +91 6394731247
          </a>

          <a
            href="https://www.linkedin.com/in/me-divyanxh/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#052659]/20 bg-white hover:bg-[#052659] hover:text-white transition-colors duration-300 text-sm font-medium text-[#052659] w-full sm:w-auto text-center whitespace-nowrap group"
          >
            <Link
              className="text-[#052659] group-hover:text-white transition-colors"
              size={16}
            />
            LinkedIn
          </a>

          <a
            href="https://www.behance.net/divyanshverma46"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center sm:justify-start gap-2 px-5 py-3 rounded-full border border-[#052659]/20 bg-white hover:bg-[#052659] hover:text-white transition-colors duration-300 text-sm font-medium text-[#052659] w-full sm:w-auto text-center whitespace-nowrap group"
          >
            <ArrowUpRight
              className="text-[#052659] group-hover:text-white transition-colors"
              size={16}
            />
            Behance
          </a>
        </div>
      </div>
    </section>
  );
}