import { CircleDot, Sparkles, Camera } from 'lucide-react';

export default function Experience() {
  const experiences = [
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
      date: "OCT '25 – MAR '26",
      role: "Freelance Video Editor",
      company: "Remote - 5+ Clients",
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
    <section id="experience" className="max-w-7xl mx-auto px-6 pt-24 w-full">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-primary/60 uppercase mb-2">EXPLORE MY</p>
        <h2 className="text-5xl font-serif text-primary">Experience</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {experiences.map((exp, index) => {
          const Icon = exp.icon;
          return (
            <div key={index} className="bg-[#EEE8DF] rounded-[2rem] p-8 md:p-10 border border-[#C4BCB0] flex flex-col">
              <div className="flex items-center gap-2 text-primary text-sm font-semibold tracking-wider mb-4 uppercase">
                {Icon && (
                  <Icon size={14} className="text-[#C4BCB0]" />
                )}
                <span>{exp.date}</span>
              </div>
              
              <h3 className="text-3xl font-serif font-bold mb-2 text-primary">{exp.role}</h3>
              <p className="text-primary font-semibold mb-8">{exp.company}</p>
              
              {exp.points && (
                <ul className="space-y-4 text-primary/80 mt-auto">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-[#C4BCB0] mt-1.5 flex-shrink-0">•</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              {exp.subtitle && (
                <p className="text-primary/80 mt-auto italic text-sm font-bold">{exp.subtitle}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
