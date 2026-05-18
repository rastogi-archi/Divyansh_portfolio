export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 pt-24 w-full">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-primary/60 uppercase mb-2">GET TO KNOW MORE</p>
        <h2 className="text-5xl font-serif text-primary">
          About <span className="text-[#C4BCB0] italic">me</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Education Card */}
        <div className="bg-[#EEE8DF] rounded-[2rem] p-10 border border-[#C4BCB0] flex flex-col justify-center">
          <p className="text-sm text-primary/60 mb-2">Education</p>
          <h3 className="text-4xl font-serif mb-2 text-primary">B.Tech.</h3>
          <p className="text-primary/70">
            Computer Science · AKGEC · <span className="text-primary font-bold">2022-26</span>
          </p>
        </div>

        {/* Quote Card */}
        <div className="bg-gradient-to-br from-primary to-[#4a5a92] rounded-[2rem] p-10 flex items-center text-[#EEE8DF] shadow-lg">
          <p className="text-2xl md:text-3xl font-serif italic leading-tight">
            "Clarity, smooth flow and strong visual storytelling — every pixel and every frame."
          </p>
        </div>
      </div>

      <div className="max-w-3xl">
        <p className="text-xl md:text-2xl text-primary/80 leading-relaxed">
          I'm a UI/UX designer and video editor creating clean, intuitive digital interfaces and visually engaging video content. Skilled in <span className="font-semibold text-primary">Figma, Framer, Spline, CapCut</span> and Premiere Pro, I focus on clarity, smooth user flow and storytelling that matches brand goals and lifts engagement.
        </p>
      </div>
    </section>
  );
}
