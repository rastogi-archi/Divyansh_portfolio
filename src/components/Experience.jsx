import { Sparkles, Camera } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      date: "AUG 2026 – PRESENT",
      role: "Graphic and Motion Design Executive",
      company: "Fin Maverick",
      points: [
        "Designed impactful graphics, web layouts, social media creatives, and promotional assets aligned with brand identity and visual consistency.",
        "Created engaging motion graphics, animated reels, and video content using creative storytelling, transitions, and visual effects."
      ]
    },
    {
      date: "AUG 2026 – PRESENT",
      role: "Freelance Graphic Designer",
      company: "Kuberns, Four Atoms, Qosha, Selective Skin",
      points: [
        "Worked with multiple brands as a freelance Graphic Designer, creating website visuals, social media creatives, and promotional designs.",
        "Designed engaging Product Detail Pages (PDPs) and brand assets, ensuring visual consistency and alignment with brand identity."
      ]
    },
    {
      date: "JUN 2026 – AUG 2026",
      role: "Graphic Designer & Video Editor Intern",
      company: "Brick Brown",
      points: [
        "Designing graphics and visual assets for social media, marketing and brand campaigns.",
        "Editing short-form videos and promotional content while maintaining brand consistency."
      ]
    },
    {
      date: "NOV 2025 – APR 2026",
      role: "UI/UX Designer Intern",
      company: "Baloon",
      points: [
        "Designed wireframes, prototypes and high-fidelity UI for web and mobile.",
        "Ran user research and usability testing to surface and resolve pain points."
      ]
    },
    {
      date: "SEP 2025 – NOV 2025",
      role: "Designer",
      company: "Screw Bazaar",
      points: [
        "Designed the complete website experience, from layout and user flows to final interface design.",
        "Created reusable UI elements and visual components to maintain consistency across the website."
      ]
    },
    {
      date: "OCT 2025 – MAR 2026",
      role: "Freelance Video Editor",
      company: "Remote · 5+ Clients",
      points: [
        "Delivered reels, promos and ad creatives for Instagram, YouTube and brand campaigns.",
        "Shipped on tight deadlines with consistent visual coherence and narrative clarity."
      ]
    },
    {
      date: "MAR 2023 – MAY 2026",
      role: "College Coordinator",
      company: "Slum Swaraj Foundation",
      subtitle: "Previously HR",
      icon: Sparkles
    },
    {
      date: "AUG 2023 – MAY 2026",
      role: "Photographer",
      company: "VE Cell, AKGEC",
      subtitle: "Campus events & editorial coverage",
      icon: Camera
    }
  ];

  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-6 pt-24 w-full bg-white"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#052659]/60 uppercase mb-2">
          EXPLORE MY
        </p>

        <h2 className="text-5xl font-serif text-[#052659]">
          Experience
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {experiences.map((exp) => {
          const Icon = exp.icon;

          return (
            <div
              key={`${exp.company}-${exp.role}`}
              className="bg-white rounded-[2rem] p-8 md:p-10 border border-[#052659]/20 shadow-sm flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-[#052659] text-sm font-semibold tracking-wider mb-4 uppercase">
                {Icon && (
                  <Icon
                    size={14}
                    className="text-[#052659]/40"
                  />
                )}

                <span>{exp.date}</span>
              </div>

              <h3 className="text-3xl font-serif font-bold mb-2 text-[#052659]">
                {exp.role}
              </h3>

              <p className="text-[#052659]/80 font-semibold mb-8">
                {exp.company}
              </p>

              {exp.points && (
                <ul className="space-y-4 text-[#052659]/75 mt-auto">
                  {exp.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex gap-3"
                    >
                      <span className="text-[#052659]/40 mt-1.5 flex-shrink-0">
                        •
                      </span>

                      <span className="leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.subtitle && (
                <p className="text-[#052659]/70 mt-auto italic text-sm font-bold">
                  {exp.subtitle}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}