export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 pt-24 w-full bg-white"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#052659]/60 uppercase mb-2">
          GET TO KNOW MORE
        </p>

        <h2 className="text-5xl font-serif text-[#052659]">
          About <span className="text-[#052659]/50 italic">me</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Education Card */}
        <div className="bg-white rounded-[2rem] p-10 border border-[#052659]/20 flex flex-col justify-center shadow-sm">
          <p className="text-sm text-[#052659]/60 mb-2">
            Education
          </p>

          <h3 className="text-4xl font-serif mb-2 text-[#052659]">
            B.Tech.
          </h3>

          <p className="text-[#052659]/70">
            Computer Science · AKGEC ·{" "}
            <span className="text-[#052659] font-bold">
              2022–26
            </span>
          </p>
        </div>

        {/* Quote Card */}
        <div className="bg-[#052659] rounded-[2rem] p-10 flex items-center text-white shadow-lg">
          <p className="text-2xl md:text-3xl font-serif italic leading-tight">
            “Clarity, smooth flow and strong visual storytelling — every
            pixel and every frame.”
          </p>
        </div>
      </div>

      <div className="max-w-3xl">
        <p className="text-xl md:text-2xl text-[#052659]/80 leading-relaxed">
          I&apos;m a UI/UX designer and video editor creating clean,
          intuitive digital interfaces and visually engaging video content.
          Skilled in{" "}
          <span className="font-semibold text-[#052659]">
            Figma, Framer, Spline, CapCut
          </span>{" "}
          and Premiere Pro, I focus on clarity, smooth user flow and
          storytelling that matches brand goals and lifts engagement.
        </p>
      </div>
    </section>
  );
}