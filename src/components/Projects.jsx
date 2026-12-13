import { ArrowUpRight, Clapperboard, Palette } from "lucide-react";
import imgMedlife from "../assets/med.png";
import imgPayment from "../assets/payment.png";
import imgGreenPista from "../assets/Home.png";
import imgFreelance from "../assets/freelance.jpg";
import imgGraphic from "../assets/A1_4_5.png";
import imgMotion from "../assets//Motion Graphic Designs on Mountain Road.png";
import imgFreelanceGraphic from "../assets/Graphic Designs in a Dreamy Grid Sky.png";

export default function Projects() {
  const projects = [
    {
      id: "01",
      title: "MedAI",
      category: "AI HEALTHCARE · WEB",
      description:
        "AI-driven disease detection with geolocation-based doctor recommendations for quick, personalized healthcare.",
      image: imgMedlife,
      buttonText: "View Project",
      link: "https://www.figma.com/design/92htliiABVSkxJQSrLW3Jj"
    },
    {
      id: "02",
      title: "Payment Gateway",
      category: "FINTECH · FIGMA",
      description:
        "High-fidelity homepage with a clean layout, modern UI elements and a responsive, component-driven structure.",
      image: imgPayment,
      buttonText: "View Project",
      link: "https://www.figma.com/design/r6H7RzfnhhQXNzsz4w8zWT/Payment-Gateway"
    },
    {
      id: "03",
      title: "Green Pista App",
      category: "MOBILE · COLLECTIBLE COMMERCE",
      description:
        "Designed and analyzed a working collectible-commerce mobile app experience with a focus on user retention, trust-based UX, onboarding optimization and scalable design patterns.",
      image: imgGreenPista,
      buttonText: "View Project",
      link: "https://www.figma.com/design/vzmgkrL79hQP6jzWh3ptBU/Green-Pista-Replica"
    },
    {
      id: "04",
      title: "Freelance Works",
      category: "DESIGN · VIDEO",
      description:
        "Reels, promos and UI concepts crafted for small brands and individual clients across varied styles.",
      image: imgFreelance,
      buttonText: "Google Drive",
      link: "https://drive.google.com/drive/folders/1X--rfSN43BnQzi6UeK3PpBfZPW7M_nfT?usp=drive_link"
    },
    {
      id: "05",
      title: "Graphic Designs",
      category: "DESIGN · GRAPHIC",
      description:
        "A collection of creative graphic designs focused on modern visuals, engaging compositions, and impactful brand communication.",
      image: imgGraphic,
      buttonText: "View Project",
      link: "https://drive.google.com/drive/folders/19rxeokTIUhJD-BLiLIo744UGlFazGwYm?usp=sharing"
    },
    {
      id: "06",
      title: "Motion Graphics",
      category: "DESIGN · MOTION",
      description:
        "A collection of motion graphics and animated visuals focused on dynamic storytelling, smooth transitions, engaging movement, and impactful visual communication.",
      image: imgMotion,
      buttonText: "View Project",
      link: "https://drive.google.com/drive/folders/1uA2ScAxYO4VDt4dosyzKH4E_JZjymyHT?usp=sharing"
    },
    {
      id: "07",
      title: "Freelance Graphic Designs",
      category: "DESIGN · FREELANCE",
      description:
        "A collection of freelance graphic design projects focused on creative visuals, brand identity, engaging compositions, and impactful digital communication.",
      image: imgFreelanceGraphic,
      buttonText: "View Project",
      link: "https://drive.google.com/drive/folders/10SGFqi8WK9J9e9xn7Z-8FgphhPye2SYW?usp=sharing"
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 pt-24 w-full bg-white"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#052659]/60 uppercase mb-2">
          RECENT WORK
        </p>

        <h2 className="text-5xl font-serif text-[#052659]">
          Projects
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative rounded-[2.5rem] overflow-hidden bg-white border border-[#052659]/20 flex flex-col min-h-[550px] md:min-h-[650px] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image Section */}
            <div className="w-full h-64 md:h-72 shrink-0 overflow-hidden relative bg-white">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#052659] to-[#527ca9] text-white">
                  <project.icon size={72} strokeWidth={1.25} aria-hidden="true" />
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent z-10" />

              <div className="absolute top-5 left-5 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[#052659]/15 text-xs font-bold text-[#052659]">
                {project.id}
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col p-8 md:p-10 justify-between bg-white z-20">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#052659]/60 uppercase mb-2">
                  {project.category}
                </p>

                <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#052659]">
                  {project.title}
                </h3>

                <p className="text-sm text-[#052659]/75 leading-relaxed max-w-[95%]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#052659]/25 text-sm font-medium text-[#052659] bg-white hover:bg-[#052659] hover:text-white transition-colors duration-300"
                >
                  {project.buttonText}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}