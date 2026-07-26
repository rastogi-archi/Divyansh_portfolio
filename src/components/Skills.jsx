import { PenTool, Sparkles, Video } from "lucide-react";

export default function Skills() {
  const designStack = [
    { name: "Figma", level: "EXPERIENCED" },
    { name: "Framer", level: "EXPERIENCED" },
    { name: "Spline", level: "INTERMEDIATE" },
    { name: "Photoshop", level: "INTERMEDIATE" },
    { name: "Illustrator", level: "INTERMEDIATE" },
    { name: "Canva", level: "EXPERIENCED" }
  ];

  const skills = [
    { name: "Wireframing", level: "EXPERIENCED" },
    { name: "Prototyping", level: "EXPERIENCED" },
    { name: "Microinteractions", level: "INTERMEDIATE" },
    { name: "Photo Manipulation", level: "EXPERIENCED" }
  ];

  const videoStack = [
    { name: "CapCut", level: "EXPERIENCED" },
    { name: "Premiere Pro", level: "INTERMEDIATE" }
  ];

  const SkillList = ({ items }) => (
    <ul className="space-y-6 mt-8">
      {items.map((item) => (
        <li
          key={item.name}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#052659]/35 group-hover:bg-[#052659] transition-colors shrink-0" />

            <span className="text-[#052659] font-medium leading-tight">
              {item.name}
            </span>
          </div>

          <span className="text-xs tracking-wider text-[#052659]/50 uppercase ml-4 sm:ml-0 shrink-0">
            {item.level}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 pt-24 w-full bg-white"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#052659]/60 uppercase mb-2">
          WHAT I USE
        </p>

        <h2 className="text-5xl font-serif text-[#052659]">
          Tools and skills
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Design Stack Card */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-10 border border-[#052659]/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3 text-2xl font-serif text-[#052659]">
            <PenTool className="text-[#052659]/45" size={24} />
            <h3 className="italic">Design Stack</h3>
          </div>

          <SkillList items={designStack} />
        </div>

        {/* Skills Card */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-10 border border-[#052659]/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3 text-2xl font-serif text-[#052659]">
            <Sparkles className="text-[#052659]/45" size={24} />
            <h3 className="italic">Skills</h3>
          </div>

          <SkillList items={skills} />
        </div>

        {/* Video Stack Card */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-10 border border-[#052659]/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 text-2xl font-serif text-[#052659]">
            <Video className="text-[#052659]/45" size={24} />
            <h3 className="italic">Video Stack</h3>
          </div>

          <SkillList items={videoStack} />
        </div>
      </div>
    </section>
  );
}